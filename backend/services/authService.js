import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import oracledb from 'oracledb';
import db from '../config/database.js';
import { ROLES, ROLE_LABELS_VI, mapPositionToRole } from '../utils/roles.js';
import { hashPassword, verifyPassword, signToken } from '../utils/authToken.js';
import { isValidEmail, isValidPhone } from '../utils/validators.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '..', 'data');
const CREDENTIALS_FILE = path.join(DATA_DIR, 'credentials.json');

const DEFAULT_DEMO_PASSWORD = process.env.DEFAULT_ACCOUNT_PASSWORD || '123456';

function readCredentials() {
  try {
    if (!fs.existsSync(CREDENTIALS_FILE)) {
      return {};
    }
    const raw = fs.readFileSync(CREDENTIALS_FILE, 'utf8');
    return JSON.parse(raw || '{}');
  } catch (err) {
    console.warn('Không thể đọc credentials.json, dùng mặc định:', err.message);
    return {};
  }
}

function writeCredentials(map) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(CREDENTIALS_FILE, JSON.stringify(map, null, 2), 'utf8');
}

function getCredentialKey(userType, id) {
  return `${userType}:${id}`;
}

function checkPasswordForAccount(userType, id, plainPassword) {
  const credentials = readCredentials();
  const key = getCredentialKey(userType, id);
  if (credentials[key]) {
    return verifyPassword(plainPassword, credentials[key]);
  }
  // Tài khoản có sẵn trong Oracle DB nhưng chưa đổi mật khẩu dùng mật khẩu mặc định
  return String(plainPassword) === String(DEFAULT_DEMO_PASSWORD);
}

function setPasswordForAccount(userType, id, plainPassword) {
  const credentials = readCredentials();
  const key = getCredentialKey(userType, id);
  credentials[key] = hashPassword(plainPassword);
  writeCredentials(credentials);
}

function formatEmployeeUser(emp) {
  const role = mapPositionToRole(emp.position);
  return {
    user_type: 'EMPLOYEE',
    id: emp.employee_id,
    name: emp.employee_name,
    email: emp.email,
    phone: emp.phone,
    position: ROLE_LABELS_VI[role] || emp.position,
    raw_position: emp.position,
    status: emp.status,
    role,
  };
}

function formatCustomerUser(cust) {
  return {
    user_type: 'CUSTOMER',
    id: cust.customer_id,
    name: cust.customer_name,
    email: cust.email,
    phone: cust.phone,
    address: cust.address,
    position: 'Khách hàng',
    status: cust.status,
    role: ROLES.CUSTOMER,
  };
}

/**
 * Đăng nhập: kiểm tra trực tiếp từ bảng EMPLOYEE hoặc CUSTOMER trong Oracle
 */
export async function login({ identifier, password, login_type }) {
  if (!identifier || !String(identifier).trim()) {
    const err = new Error('Vui lòng nhập Email hoặc Số điện thoại.');
    err.statusCode = 400;
    throw err;
  }
  if (!password || !String(password)) {
    const err = new Error('Vui lòng nhập mật khẩu.');
    err.statusCode = 400;
    throw err;
  }

  const normalizedId = String(identifier).trim();
  const cleanedPhone = normalizedId.replace(/[\s.-]/g, '');

  let matchedUser = null;

  // 1. Tìm trong bảng EMPLOYEE nếu login_type không ép CUSTOMER
  if (login_type !== 'CUSTOMER') {
    const empRes = await db.execute(
      `SELECT employee_id, employee_name, phone, email, position, status
       FROM EMPLOYEE
       WHERE LOWER(email) = LOWER(:email) OR REPLACE(REPLACE(phone, ' ', ''), '-', '') = :phone`,
      { email: normalizedId, phone: cleanedPhone }
    );

    if (empRes.rows.length > 0) {
      const emp = empRes.rows[0];
      if (emp.status && emp.status.toUpperCase() !== 'ACTIVE') {
        const err = new Error('Tài khoản nhân viên đã ngừng hoạt động (INACTIVE).');
        err.statusCode = 403;
        throw err;
      }
      if (!checkPasswordForAccount('EMPLOYEE', emp.employee_id, password)) {
        const err = new Error('Email/Số điện thoại hoặc mật khẩu không chính xác.');
        err.statusCode = 401;
        throw err;
      }
      matchedUser = formatEmployeeUser(emp);
    }
  }

  // 2. Nếu chưa thấy ở EMPLOYEE (hoặc login_type === 'CUSTOMER'), tìm trong bảng CUSTOMER
  if (!matchedUser && login_type !== 'EMPLOYEE') {
    const custRes = await db.execute(
      `SELECT customer_id, customer_name, phone, email, address, status
       FROM CUSTOMER
       WHERE LOWER(email) = LOWER(:email) OR REPLACE(REPLACE(phone, ' ', ''), '-', '') = :phone`,
      { email: normalizedId, phone: cleanedPhone }
    );

    if (custRes.rows.length > 0) {
      const cust = custRes.rows[0];
      if (cust.status && cust.status.toUpperCase() !== 'ACTIVE') {
        const err = new Error('Tài khoản khách hàng đã bị khóa (INACTIVE).');
        err.statusCode = 403;
        throw err;
      }
      if (!checkPasswordForAccount('CUSTOMER', cust.customer_id, password)) {
        const err = new Error('Email/Số điện thoại hoặc mật khẩu không chính xác.');
        err.statusCode = 401;
        throw err;
      }
      matchedUser = formatCustomerUser(cust);
    }
  }

  if (!matchedUser) {
    const err = new Error('Email/Số điện thoại hoặc mật khẩu không chính xác.');
    err.statusCode = 401;
    throw err;
  }

  const token = signToken({
    id: matchedUser.id,
    user_type: matchedUser.user_type,
    role: matchedUser.role,
    name: matchedUser.name,
  });

  return { token, user: matchedUser };
}

/**
 * Đăng ký tài khoản Khách hàng mới (INSERT trực tiếp vào bảng CUSTOMER trong Oracle)
 */
export async function registerCustomer({ customer_name, phone, email, address, password }) {
  if (!customer_name || !customer_name.trim()) {
    const err = new Error('Họ tên không được để trống.');
    err.statusCode = 400;
    throw err;
  }
  if (!phone && !email) {
    const err = new Error('Vui lòng nhập ít nhất Số điện thoại hoặc Email.');
    err.statusCode = 400;
    throw err;
  }
  if (phone && !isValidPhone(phone)) {
    const err = new Error('Số điện thoại không hợp lệ (VD: 0901234567).');
    err.statusCode = 400;
    throw err;
  }
  if (email && !isValidEmail(email)) {
    const err = new Error('Định dạng email không hợp lệ.');
    err.statusCode = 400;
    throw err;
  }
  if (!password || String(password).length < 6) {
    const err = new Error('Mật khẩu phải có ít nhất 6 ký tự.');
    err.statusCode = 400;
    throw err;
  }

  const cleanEmail = email ? email.trim() : null;
  const cleanPhone = phone ? phone.trim() : null;

  if (cleanEmail) {
    const dupEmail = await db.execute(
      `SELECT customer_id FROM CUSTOMER WHERE LOWER(email) = LOWER(:email)`,
      { email: cleanEmail }
    );
    if (dupEmail.rows.length > 0) {
      const err = new Error('Email này đã được đăng ký trước đó.');
      err.statusCode = 400;
      throw err;
    }
  }
  if (cleanPhone) {
    const dupPhone = await db.execute(
      `SELECT customer_id FROM CUSTOMER WHERE phone = :phone`,
      { phone: cleanPhone }
    );
    if (dupPhone.rows.length > 0) {
      const err = new Error('Số điện thoại này đã được đăng ký trước đó.');
      err.statusCode = 400;
      throw err;
    }
  }

  let conn;
  try {
    conn = await db.getConnection();
    const hasIdentity = await db.isIdentityColumn(conn, 'CUSTOMER', 'CUSTOMER_ID');
    let newId;

    if (hasIdentity) {
      const res = await conn.execute(
        `INSERT INTO CUSTOMER (customer_name, phone, email, address, status)
         VALUES (:customer_name, :phone, :email, :address, 'ACTIVE')
         RETURNING customer_id INTO :new_id`,
        {
          customer_name: customer_name.trim(),
          phone: cleanPhone,
          email: cleanEmail,
          address: address ? address.trim() : null,
          new_id: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
        },
        { autoCommit: true }
      );
      newId = res.outBinds.new_id[0];
    } else {
      newId = await db.getNextId(conn, 'CUSTOMER', 'customer_id');
      await conn.execute(
        `INSERT INTO CUSTOMER (customer_id, customer_name, phone, email, address, status)
         VALUES (:customer_id, :customer_name, :phone, :email, :address, 'ACTIVE')`,
        {
          customer_id: newId,
          customer_name: customer_name.trim(),
          phone: cleanPhone,
          email: cleanEmail,
          address: address ? address.trim() : null,
        },
        { autoCommit: true }
      );
    }

    setPasswordForAccount('CUSTOMER', newId, password);

    const user = formatCustomerUser({
      customer_id: newId,
      customer_name: customer_name.trim(),
      phone: cleanPhone,
      email: cleanEmail,
      address: address ? address.trim() : null,
      status: 'ACTIVE',
    });

    const token = signToken({
      id: user.id,
      user_type: user.user_type,
      role: user.role,
      name: user.name,
    });

    return { token, user };
  } finally {
    if (conn) {
      try { await conn.close(); } catch (e) {}
    }
  }
}

/**
 * Lấy thông tin user mới nhất từ Oracle theo token payload
 */
export async function getCurrentUser(tokenUser) {
  if (tokenUser.user_type === 'EMPLOYEE') {
    const res = await db.execute(
      `SELECT employee_id, employee_name, phone, email, position, status
       FROM EMPLOYEE WHERE employee_id = :id`,
      { id: Number(tokenUser.id) }
    );
    if (res.rows.length === 0 || res.rows[0].status !== 'ACTIVE') {
      const err = new Error('Tài khoản không tồn tại hoặc đã ngừng hoạt động.');
      err.statusCode = 401;
      throw err;
    }
    return formatEmployeeUser(res.rows[0]);
  }

  const res = await db.execute(
    `SELECT customer_id, customer_name, phone, email, address, status
     FROM CUSTOMER WHERE customer_id = :id`,
    { id: Number(tokenUser.id) }
  );
  if (res.rows.length === 0 || res.rows[0].status !== 'ACTIVE') {
    const err = new Error('Tài khoản khách hàng không tồn tại hoặc đã bị khóa.');
    err.statusCode = 401;
    throw err;
  }
  return formatCustomerUser(res.rows[0]);
}

/**
 * Đổi mật khẩu tài khoản hiện tại
 */
export async function changePassword(tokenUser, { current_password, new_password }) {
  if (!current_password || !new_password) {
    const err = new Error('Vui lòng nhập đầy đủ mật khẩu hiện tại và mật khẩu mới.');
    err.statusCode = 400;
    throw err;
  }
  if (String(new_password).length < 6) {
    const err = new Error('Mật khẩu mới phải có ít nhất 6 ký tự.');
    err.statusCode = 400;
    throw err;
  }

  const isMatch = checkPasswordForAccount(tokenUser.user_type, tokenUser.id, current_password);
  if (!isMatch) {
    const err = new Error('Mật khẩu hiện tại không đúng.');
    err.statusCode = 400;
    throw err;
  }

  setPasswordForAccount(tokenUser.user_type, tokenUser.id, new_password);
  return { message: 'Đổi mật khẩu thành công.' };
}

/**
 * Lấy danh sách tài khoản mẫu đại diện cho từng quyền trực tiếp từ Oracle DB
 */
export async function getDemoAccounts() {
  const empRes = await db.execute(
    `SELECT employee_id, employee_name, phone, email, position
     FROM EMPLOYEE
     WHERE status = 'ACTIVE'
     ORDER BY employee_id ASC`
  );

  const custRes = await db.execute(
    `SELECT customer_id, customer_name, phone, email
     FROM CUSTOMER
     WHERE status = 'ACTIVE'
     ORDER BY customer_id ASC
     FETCH FIRST 1 ROWS ONLY`
  );

  const byRole = {};
  for (const emp of empRes.rows) {
    const role = mapPositionToRole(emp.position);
    if (!byRole[role] && (emp.email || emp.phone)) {
      byRole[role] = {
        role,
        label: ROLE_LABELS_VI[role] || emp.position,
        name: emp.employee_name,
        identifier: emp.email || emp.phone,
      };
    }
  }

  const accounts = [
    byRole[ROLES.MANAGER],
    byRole[ROLES.CASHIER],
    byRole[ROLES.BARISTA],
    byRole[ROLES.WAITER],
  ].filter(Boolean);

  if (custRes.rows.length > 0) {
    const c = custRes.rows[0];
    if (c.email || c.phone) {
      accounts.push({
        role: ROLES.CUSTOMER,
        label: 'Khách hàng',
        name: c.customer_name,
        identifier: c.email || c.phone,
      });
    }
  }

  return accounts;
}

export default {
  login,
  registerCustomer,
  getCurrentUser,
  changePassword,
  getDemoAccounts,
};
