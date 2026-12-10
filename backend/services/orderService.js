import db from '../config/database.js';
import oracledb from 'oracledb';
import { ROLES } from '../utils/roles.js';

/**
 * Tạo đơn hàng với Oracle Transaction hoàn chỉnh:
 * 1. Validate customer, employee, table (từ DB & reqUser nếu có)
 * 2. Lấy giá sản phẩm trực tiếp từ DB (chỉ cho phép sản phẩm ACTIVE)
 * 3. Tính toán subtotal và total_amount
 * 4. INSERT ORDERS (trạng thái mặc định PENDING cho pha chế, hoặc COMPLETED nếu thu ngân hoàn tất ngay)
 * 5. INSERT ORDER_DETAIL
 * 6. INSERT PAYMENT
 * 7. Cập nhật trạng thái bàn thành OCCUPIED (nếu đơn chưa COMPLETED)
 * 8. COMMIT nếu thành công, ROLLBACK nếu có bất kỳ lỗi nào
 */
export async function createOrderTransaction(orderData, reqUser = null) {
  let {
    customer_id,
    employee_id,
    table_id,
    items,
    payment_method,
    order_status,
    payment_status,
  } = orderData;

  // Nếu là Khách hàng tự đặt món: ép customer_id = reqUser.id
  if (reqUser && reqUser.role === ROLES.CUSTOMER) {
    customer_id = reqUser.id;
    order_status = 'PENDING';
    payment_status = payment_status === 'PAID' ? 'PAID' : 'PENDING';
  } else if (reqUser && reqUser.user_type === 'EMPLOYEE') {
    // Nếu nhân viên không truyền employee_id, mặc định lấy chính nhân viên đang đăng nhập
    if (!employee_id) {
      employee_id = reqUser.id;
    }
  }

  if (!table_id) {
    const error = new Error('Vui lòng chọn bàn café.');
    error.statusCode = 400;
    throw error;
  }
  if (!Array.isArray(items) || items.length === 0) {
    const error = new Error('Đơn hàng phải có ít nhất 1 món.');
    error.statusCode = 400;
    throw error;
  }

  const allowedInitialOrderStatuses = ['PENDING', 'COMPLETED'];
  const finalOrderStatus =
    order_status && allowedInitialOrderStatuses.includes(String(order_status).toUpperCase())
      ? String(order_status).toUpperCase()
      : 'PENDING';

  const allowedInitialPaymentStatuses = ['PAID', 'PENDING'];
  const finalPaymentStatus =
    payment_status && allowedInitialPaymentStatuses.includes(String(payment_status).toUpperCase())
      ? String(payment_status).toUpperCase()
      : (finalOrderStatus === 'COMPLETED' ? 'PAID' : 'PENDING');

  let conn;
  try {
    conn = await db.getConnection();

    // 1. Validate / Auto-resolve Employee (bắt buộc NOT NULL trong bảng ORDERS)
    let resolvedEmployeeName = '';
    if (!employee_id) {
      const defaultEmpRes = await conn.execute(
        `SELECT employee_id, employee_name
         FROM EMPLOYEE
         WHERE status = 'ACTIVE'
         ORDER BY employee_id ASC
         FETCH FIRST 1 ROWS ONLY`
      );
      if (defaultEmpRes.rows.length === 0) {
        const error = new Error('Hệ thống chưa có nhân viên đang hoạt động để tiếp nhận đơn.');
        error.statusCode = 400;
        throw error;
      }
      employee_id = defaultEmpRes.rows[0].EMPLOYEE_ID || defaultEmpRes.rows[0].employee_id;
      resolvedEmployeeName = defaultEmpRes.rows[0].EMPLOYEE_NAME || defaultEmpRes.rows[0].employee_name;
    } else {
      const empCheck = await conn.execute(
        `SELECT employee_id, employee_name FROM EMPLOYEE WHERE employee_id = :id`,
        { id: Number(employee_id) }
      );
      if (empCheck.rows.length === 0) {
        const error = new Error(`Nhân viên với mã ${employee_id} không tồn tại.`);
        error.statusCode = 400;
        throw error;
      }
      resolvedEmployeeName = empCheck.rows[0].EMPLOYEE_NAME || empCheck.rows[0].employee_name;
    }

    // 2. Validate Table
    const tableCheck = await conn.execute(
      `SELECT table_id, table_name, status FROM CAFE_TABLE WHERE table_id = :id`,
      { id: Number(table_id) }
    );
    if (tableCheck.rows.length === 0) {
      const error = new Error(`Bàn với mã ${table_id} không tồn tại.`);
      error.statusCode = 400;
      throw error;
    }
    const tableRow = tableCheck.rows[0];
    const tableStatus = tableRow.STATUS || tableRow.status;
    const resolvedTableName = tableRow.TABLE_NAME || tableRow.table_name;
    if (tableStatus === 'MAINTENANCE') {
      const error = new Error(`Bàn "${resolvedTableName}" đang bảo trì, không thể tạo đơn.`);
      error.statusCode = 400;
      throw error;
    }

    // 3. Validate Customer (nếu có cung cấp)
    let resolvedCustomerName = null;
    if (customer_id) {
      const custCheck = await conn.execute(
        `SELECT customer_id, customer_name FROM CUSTOMER WHERE customer_id = :id`,
        { id: Number(customer_id) }
      );
      if (custCheck.rows.length === 0) {
        const error = new Error(`Khách hàng với mã ${customer_id} không tồn tại.`);
        error.statusCode = 400;
        throw error;
      }
      resolvedCustomerName = custCheck.rows[0].CUSTOMER_NAME || custCheck.rows[0].customer_name;
    }

    // 4. Lấy giá sản phẩm từ Oracle & tính Subtotal, Total Amount
    let total_amount = 0;
    const processedItems = [];

    for (const item of items) {
      const { product_id, quantity } = item;
      const q = Number(quantity);
      if (!product_id || isNaN(q) || q <= 0) {
        const error = new Error('Số lượng sản phẩm phải lớn hơn 0.');
        error.statusCode = 400;
        throw error;
      }

      const prodRes = await conn.execute(
        `SELECT product_id, product_name, price, status FROM PRODUCT WHERE product_id = :id`,
        { id: Number(product_id) }
      );
      if (prodRes.rows.length === 0) {
        const error = new Error(`Sản phẩm với mã ${product_id} không tồn tại.`);
        error.statusCode = 400;
        throw error;
      }

      const product = prodRes.rows[0];
      const prodStatus = product.STATUS || product.status;
      const prodName = product.PRODUCT_NAME || product.product_name;
      if (prodStatus && prodStatus.toUpperCase() !== 'ACTIVE') {
        const error = new Error(`Món "${prodName}" hiện đang tạm ngưng phục vụ.`);
        error.statusCode = 400;
        throw error;
      }

      const unit_price = Number(product.PRICE ?? product.price);
      const subtotal = unit_price * q;
      total_amount += subtotal;

      processedItems.push({
        product_id: Number(product_id),
        product_name: prodName,
        quantity: q,
        unit_price,
        subtotal
      });
    }

    // 5. INSERT ORDERS
    const orderHasIdentity = await db.isIdentityColumn(conn, 'ORDERS', 'ORDER_ID');
    let order_id;

    if (orderHasIdentity) {
      const orderInsertRes = await conn.execute(
        `INSERT INTO ORDERS (customer_id, employee_id, table_id, order_date, total_amount, status)
         VALUES (:customer_id, :employee_id, :table_id, SYSDATE, :total_amount, :status)
         RETURNING order_id INTO :new_order_id`,
        {
          customer_id: customer_id ? Number(customer_id) : null,
          employee_id: Number(employee_id),
          table_id: Number(table_id),
          total_amount,
          status: finalOrderStatus,
          new_order_id: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER }
        },
        { autoCommit: false }
      );
      order_id = orderInsertRes.outBinds.new_order_id[0];
    } else {
      order_id = await db.getNextId(conn, 'ORDERS', 'order_id');
      await conn.execute(
        `INSERT INTO ORDERS (order_id, customer_id, employee_id, table_id, order_date, total_amount, status)
         VALUES (:order_id, :customer_id, :employee_id, :table_id, SYSDATE, :total_amount, :status)`,
        {
          order_id,
          customer_id: customer_id ? Number(customer_id) : null,
          employee_id: Number(employee_id),
          table_id: Number(table_id),
          total_amount,
          status: finalOrderStatus
        },
        { autoCommit: false }
      );
    }

    // 6. INSERT ORDER_DETAIL cho từng món
    for (const item of processedItems) {
      await conn.execute(
        `INSERT INTO ORDER_DETAIL (order_id, product_id, quantity, unit_price, subtotal)
         VALUES (:order_id, :product_id, :quantity, :unit_price, :subtotal)`,
        {
          order_id,
          product_id: item.product_id,
          quantity: item.quantity,
          unit_price: item.unit_price,
          subtotal: item.subtotal
        },
        { autoCommit: false }
      );
    }

    // 7. INSERT PAYMENT
    const paymentHasIdentity = await db.isIdentityColumn(conn, 'PAYMENT', 'PAYMENT_ID');
    let payment_id;
    const finalMethod = (payment_method && payment_method.trim()) ? payment_method.trim().toUpperCase() : 'CASH';

    if (paymentHasIdentity) {
      const payInsertRes = await conn.execute(
        `INSERT INTO PAYMENT (order_id, payment_date, amount, payment_method, status)
         VALUES (:order_id, SYSDATE, :amount, :payment_method, :status)
         RETURNING payment_id INTO :new_payment_id`,
        {
          order_id,
          amount: total_amount,
          payment_method: finalMethod,
          status: finalPaymentStatus,
          new_payment_id: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER }
        },
        { autoCommit: false }
      );
      payment_id = payInsertRes.outBinds.new_payment_id[0];
    } else {
      payment_id = await db.getNextId(conn, 'PAYMENT', 'payment_id');
      await conn.execute(
        `INSERT INTO PAYMENT (payment_id, order_id, payment_date, amount, payment_method, status)
         VALUES (:payment_id, :order_id, SYSDATE, :amount, :payment_method, :status)`,
        {
          payment_id,
          order_id,
          amount: total_amount,
          payment_method: finalMethod,
          status: finalPaymentStatus
        },
        { autoCommit: false }
      );
    }

    // 8. Cập nhật trạng thái bàn: nếu đơn đang phục vụ (chưa COMPLETED) thì đặt bàn OCCUPIED
    if (finalOrderStatus !== 'COMPLETED') {
      await conn.execute(
        `UPDATE CAFE_TABLE SET status = 'OCCUPIED' WHERE table_id = :table_id`,
        { table_id: Number(table_id) },
        { autoCommit: false }
      );
    }

    // Lấy order_date vừa ghi nhận
    const dateRes = await conn.execute(
      `SELECT TO_CHAR(order_date, 'YYYY-MM-DD HH24:MI:SS') AS order_date FROM ORDERS WHERE order_id = :order_id`,
      { order_id }
    );
    const order_date = dateRes.rows[0]?.ORDER_DATE || dateRes.rows[0]?.order_date || '';

    // 9. COMMIT TRANSACTION
    await conn.commit();

    return {
      order_id,
      customer_id: customer_id ? Number(customer_id) : null,
      customer_name: resolvedCustomerName,
      employee_id: Number(employee_id),
      employee_name: resolvedEmployeeName,
      table_id: Number(table_id),
      table_name: resolvedTableName,
      order_date,
      total_amount,
      status: finalOrderStatus,
      payment_id,
      payment_method: finalMethod,
      payment_status: finalPaymentStatus,
      items: processedItems,
      payment: {
        payment_id,
        order_id,
        amount: total_amount,
        payment_method: finalMethod,
        status: finalPaymentStatus
      }
    };
  } catch (err) {
    if (conn) {
      try {
        await conn.rollback();
        console.warn('⚠️ Đã ROLLBACK transaction do có lỗi:', err.message);
      } catch (rbErr) {
        console.error('Lỗi khi rollback:', rbErr);
      }
    }
    throw err;
  } finally {
    if (conn) {
      try {
        await conn.close();
      } catch (cErr) {
        console.error('Lỗi khi đóng connection:', cErr);
      }
    }
  }
}

export default {
  createOrderTransaction
};
