import db from '../config/database.js';
import response from '../utils/response.js';
import orderService from '../services/orderService.js';
import { ROLES } from '../utils/roles.js';

// GET /api/orders/notifications - Lấy thông báo & số lượng chờ xử lý theo từng vai trò
export const getRoleNotifications = async (req, res, next) => {
  try {
    const role = req.user?.role;
    const userId = req.user?.id;

    // Thống kê số lượng phục vụ badge
    let counts = {
      badge_count: 0,
      pending_count: 0,
      preparing_count: 0,
      ready_count: 0,
      unpaid_count: 0,
    };

    if (role === ROLES.CUSTOMER) {
      const countRes = await db.execute(
        `SELECT 
           SUM(CASE WHEN status = 'PENDING' THEN 1 ELSE 0 END) AS pending_count,
           SUM(CASE WHEN status = 'PREPARING' THEN 1 ELSE 0 END) AS preparing_count,
           SUM(CASE WHEN status = 'READY' THEN 1 ELSE 0 END) AS ready_count
         FROM ORDERS
         WHERE customer_id = :custId`,
        { custId: Number(userId) }
      );
      const row = countRes.rows[0] || {};
      counts.pending_count = Number(row.pending_count || 0);
      counts.preparing_count = Number(row.preparing_count || 0);
      counts.ready_count = Number(row.ready_count || 0);
      counts.badge_count = counts.pending_count + counts.preparing_count + counts.ready_count;

      const listRes = await db.execute(
        `SELECT o.order_id, o.status, t.table_name, o.total_amount,
                TO_CHAR(o.order_date, 'YYYY-MM-DD HH24:MI:SS') AS order_date,
                p.status AS payment_status
         FROM ORDERS o
         JOIN CAFE_TABLE t ON o.table_id = t.table_id
         LEFT JOIN PAYMENT p ON o.order_id = p.order_id
         WHERE o.customer_id = :custId
         ORDER BY o.order_id DESC
         FETCH FIRST 10 ROWS ONLY`,
        { custId: Number(userId) }
      );

      const statusText = {
        PENDING: 'đang chờ pha chế',
        PREPARING: 'đang được pha chế',
        READY: 'đã pha xong, sẵn sàng phục vụ',
        COMPLETED: 'đã hoàn tất',
        CANCELLED: 'đã bị hủy',
      };

      const items = listRes.rows.map((r) => ({
        ...r,
        event_key: `ORDER_${r.order_id}_${r.status}_${r.payment_status || ''}`,
        title: `Đơn #${r.order_id} (${r.table_name})`,
        message: `Đơn #${r.order_id} tại ${r.table_name} ${statusText[r.status] || r.status}.`,
        target_path: '/my-orders',
        is_urgent: r.status === 'READY',
      }));

      return response.success(res, { counts, items });
    }

    // Dành cho nhân viên quán (MANAGER, CASHIER, WAITER, BARISTA)
    const countRes = await db.execute(
      `SELECT 
         SUM(CASE WHEN o.status = 'PENDING' THEN 1 ELSE 0 END) AS pending_count,
         SUM(CASE WHEN o.status = 'PREPARING' THEN 1 ELSE 0 END) AS preparing_count,
         SUM(CASE WHEN o.status = 'READY' THEN 1 ELSE 0 END) AS ready_count,
         SUM(CASE WHEN p.status = 'PENDING' AND o.status != 'CANCELLED' THEN 1 ELSE 0 END) AS unpaid_count
       FROM ORDERS o
       LEFT JOIN PAYMENT p ON o.order_id = p.order_id`
    );
    const cRow = countRes.rows[0] || {};
    counts.pending_count = Number(cRow.pending_count || 0);
    counts.preparing_count = Number(cRow.preparing_count || 0);
    counts.ready_count = Number(cRow.ready_count || 0);
    counts.unpaid_count = Number(cRow.unpaid_count || 0);

    let whereSql = `1=1`;
    let orderSql = `o.order_id DESC`;
    if (role === ROLES.BARISTA) {
      counts.badge_count = counts.pending_count + counts.preparing_count;
      whereSql = `o.status IN ('PENDING', 'PREPARING')`;
      orderSql = `CASE WHEN o.status = 'PENDING' THEN 0 ELSE 1 END, o.order_id DESC`;
    } else if (role === ROLES.WAITER) {
      counts.badge_count = counts.ready_count;
      whereSql = `o.status IN ('READY', 'PENDING', 'PREPARING')`;
      orderSql = `CASE WHEN o.status = 'READY' THEN 0 ELSE 1 END, o.order_id DESC`;
    } else if (role === ROLES.CASHIER) {
      counts.badge_count = counts.ready_count + counts.unpaid_count;
      whereSql = `o.status = 'READY' OR (p.status = 'PENDING' AND o.status != 'CANCELLED')`;
      orderSql = `CASE WHEN o.status = 'READY' THEN 0 ELSE 1 END, o.order_id DESC`;
    } else {
      // MANAGER
      counts.badge_count = counts.pending_count + counts.ready_count;
      whereSql = `o.status IN ('PENDING', 'PREPARING', 'READY') OR (p.status = 'PENDING' AND o.status != 'CANCELLED')`;
    }

    const listRes = await db.execute(
      `SELECT o.order_id, o.status, t.table_name, o.total_amount,
              NVL(c.customer_name, 'Khách vãng lai') AS customer_name,
              TO_CHAR(o.order_date, 'YYYY-MM-DD HH24:MI:SS') AS order_date,
              p.status AS payment_status
       FROM ORDERS o
       LEFT JOIN CUSTOMER c ON o.customer_id = c.customer_id
       JOIN CAFE_TABLE t ON o.table_id = t.table_id
       LEFT JOIN PAYMENT p ON o.order_id = p.order_id
       WHERE ${whereSql}
       ORDER BY ${orderSql}
       FETCH FIRST 12 ROWS ONLY`
    );

    const items = listRes.rows.map((r) => {
      let message = `Đơn #${r.order_id} (${r.table_name})`;
      let target_path = '/orders';
      let is_urgent = false;

      if (role === ROLES.BARISTA) {
        target_path = '/barista';
        if (r.status === 'PENDING') {
          message = `Đơn mới #${r.order_id} (${r.table_name}) đang chờ pha chế!`;
          is_urgent = true;
        } else {
          message = `Đơn #${r.order_id} (${r.table_name}) đang pha chế.`;
        }
      } else if (role === ROLES.WAITER) {
        target_path = '/orders';
        if (r.status === 'READY') {
          message = `Đơn #${r.order_id} (${r.table_name}) đã pha xong! Mời bưng ra cho khách.`;
          is_urgent = true;
        } else {
          message = `Đơn #${r.order_id} (${r.table_name}) đang chờ quầy pha chế.`;
        }
      } else if (role === ROLES.CASHIER) {
        target_path = '/orders';
        if (r.status === 'READY' && r.payment_status === 'PENDING') {
          message = `Đơn #${r.order_id} (${r.table_name}) đã xong món & chưa thu tiền.`;
          is_urgent = true;
        } else if (r.status === 'READY') {
          message = `Đơn #${r.order_id} (${r.table_name}) đã xong món, chờ hoàn tất & trả bàn.`;
          is_urgent = true;
        } else {
          message = `Đơn #${r.order_id} (${r.table_name}) đang chờ thu tiền.`;
        }
      } else {
        target_path = r.status === 'PENDING' ? '/barista' : '/orders';
        if (r.status === 'READY') {
          message = `Đơn #${r.order_id} (${r.table_name}) đã pha xong, chờ hoàn tất.`;
          is_urgent = true;
        } else if (r.status === 'PENDING') {
          message = `Đơn mới #${r.order_id} (${r.table_name}) đang chờ pha chế.`;
          is_urgent = true;
        } else {
          message = `Đơn #${r.order_id} (${r.table_name}) cần theo dõi.`;
        }
      }

      return {
        ...r,
        event_key: `ORDER_${r.order_id}_${r.status}_${r.payment_status || ''}`,
        title: `${r.table_name} • Đơn #${r.order_id}`,
        message,
        target_path,
        is_urgent,
      };
    });

    return response.success(res, { counts, items });
  } catch (err) {
    next(err);
  }
};

// GET /api/orders - Lấy danh sách đơn hàng (tự động lọc theo quyền CUSTOMER nếu là khách hàng)
export const getAllOrders = async (req, res, next) => {
  try {
    const { status, table_id, customer_id, active_only } = req.query;

    let sql = `
      SELECT o.order_id, 
             o.customer_id, 
             c.customer_name, 
             o.employee_id, 
             e.employee_name, 
             o.table_id, 
             t.table_name, 
             TO_CHAR(o.order_date, 'YYYY-MM-DD HH24:MI:SS') AS order_date, 
             o.total_amount, 
             o.status,
             p.payment_id,
             p.payment_method,
             p.status AS payment_status
      FROM ORDERS o
      LEFT JOIN CUSTOMER c ON o.customer_id = c.customer_id
      JOIN EMPLOYEE e ON o.employee_id = e.employee_id
      JOIN CAFE_TABLE t ON o.table_id = t.table_id
      LEFT JOIN PAYMENT p ON o.order_id = p.order_id
      WHERE 1=1
    `;
    const binds = {};

    if (req.user && req.user.role === ROLES.CUSTOMER) {
      sql += ` AND o.customer_id = :auth_customer_id`;
      binds.auth_customer_id = Number(req.user.id);
    } else if (customer_id) {
      sql += ` AND o.customer_id = :customer_id`;
      binds.customer_id = Number(customer_id);
    }

    if (status) {
      sql += ` AND o.status = :status`;
      binds.status = status.toUpperCase();
    }
    if (active_only === 'true') {
      sql += ` AND o.status IN ('PENDING', 'PREPARING', 'READY')`;
    }
    if (table_id) {
      sql += ` AND o.table_id = :table_id`;
      binds.table_id = Number(table_id);
    }

    sql += ` ORDER BY o.order_id DESC`;

    const result = await db.execute(sql, binds);
    const rows = result.rows;

    if (req.query.include_items === 'true' && rows.length > 0) {
      const orderIds = rows.map((r) => r.order_id);
      const placeholders = orderIds.map((_, i) => `:id${i}`).join(', ');
      const itemBinds = {};
      orderIds.forEach((oid, i) => {
        itemBinds[`id${i}`] = oid;
      });

      const itemsRes = await db.execute(
        `SELECT od.order_id, od.product_id, pr.product_name, pr.unit, od.quantity, od.unit_price, od.subtotal
         FROM ORDER_DETAIL od
         JOIN PRODUCT pr ON od.product_id = pr.product_id
         WHERE od.order_id IN (${placeholders})
         ORDER BY od.product_id ASC`,
        itemBinds
      );

      const itemsByOrder = {};
      for (const item of itemsRes.rows) {
        if (!itemsByOrder[item.order_id]) itemsByOrder[item.order_id] = [];
        itemsByOrder[item.order_id].push(item);
      }
      rows.forEach((r) => {
        r.items = itemsByOrder[r.order_id] || [];
      });
    }

    return response.success(res, rows);
  } catch (err) {
    next(err);
  }
};

// GET /api/orders/:id - Lấy chi tiết 1 đơn hàng (kèm danh sách món và thanh toán)
export const getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const orderSql = `
      SELECT o.order_id, 
             o.customer_id, 
             c.customer_name, 
             c.phone AS customer_phone,
             o.employee_id, 
             e.employee_name, 
             o.table_id, 
             t.table_name, 
             TO_CHAR(o.order_date, 'YYYY-MM-DD HH24:MI:SS') AS order_date, 
             o.total_amount, 
             o.status,
             p.payment_id,
             p.payment_method,
             p.status AS payment_status
      FROM ORDERS o
      LEFT JOIN CUSTOMER c ON o.customer_id = c.customer_id
      JOIN EMPLOYEE e ON o.employee_id = e.employee_id
      JOIN CAFE_TABLE t ON o.table_id = t.table_id
      LEFT JOIN PAYMENT p ON o.order_id = p.order_id
      WHERE o.order_id = :id
    `;
    const orderRes = await db.execute(orderSql, { id: Number(id) });
    if (orderRes.rows.length === 0) {
      return response.error(res, 'Không tìm thấy đơn hàng.', 404);
    }

    const order = orderRes.rows[0];

    if (req.user && req.user.role === ROLES.CUSTOMER && Number(order.customer_id) !== Number(req.user.id)) {
      return response.error(res, 'Bạn không có quyền xem đơn hàng của khách hàng khác.', 403);
    }

    const itemsSql = `
      SELECT od.order_id, 
             od.product_id, 
             pr.product_name, 
             pr.unit,
             od.quantity, 
             od.unit_price, 
             od.subtotal
      FROM ORDER_DETAIL od
      JOIN PRODUCT pr ON od.product_id = pr.product_id
      WHERE od.order_id = :id
      ORDER BY od.product_id ASC
    `;
    const itemsRes = await db.execute(itemsSql, { id: Number(id) });
    order.items = itemsRes.rows;

    return response.success(res, order);
  } catch (err) {
    next(err);
  }
};

// POST /api/orders - Tạo mới đơn hàng (Transaction qua orderService)
export const createOrder = async (req, res, next) => {
  try {
    const result = await orderService.createOrderTransaction(req.body, req.user);
    return response.success(res, result, 201);
  } catch (err) {
    next(err);
  }
};

// PUT /api/orders/:id/pay - Thu ngân xác nhận đã thu tiền (chỉ đổi PAYMENT.status = PAID, không làm mất đơn pha chế)
export const markOrderPaid = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { payment_method } = req.body || {};

    const check = await db.execute(
      `SELECT o.order_id, o.status AS order_status, p.payment_id, p.status AS payment_status, p.payment_method
       FROM ORDERS o
       LEFT JOIN PAYMENT p ON o.order_id = p.order_id
       WHERE o.order_id = :id`,
      { id: Number(id) }
    );

    if (check.rows.length === 0) {
      return response.error(res, 'Không tìm thấy đơn hàng.', 404);
    }

    const order = check.rows[0];
    if (order.order_status === 'CANCELLED') {
      return response.error(res, 'Không thể thu tiền cho đơn hàng đã hủy.', 400);
    }

    const finalMethod = payment_method ? String(payment_method).trim().toUpperCase() : order.payment_method;

    await db.execute(
      `UPDATE PAYMENT
       SET status = 'PAID',
           payment_method = NVL(:payment_method, payment_method),
           payment_date = SYSDATE
       WHERE order_id = :id`,
      { id: Number(id), payment_method: finalMethod || null }
    );

    return response.success(res, {
      order_id: Number(id),
      payment_status: 'PAID',
      payment_method: finalMethod || order.payment_method,
    });
  } catch (err) {
    next(err);
  }
};

// PUT /api/orders/:id/status - Cập nhật trạng thái đơn hàng theo quy trình Pha chế -> Thu ngân -> Hoàn tất/Hủy
export const updateOrderStatus = async (req, res, next) => {
  let conn;
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status || !status.trim()) {
      return response.error(res, 'Trạng thái không được để trống.', 400);
    }

    const newStatus = status.trim().toUpperCase();
    const validStatuses = ['PENDING', 'PREPARING', 'READY', 'COMPLETED', 'CANCELLED'];
    if (!validStatuses.includes(newStatus)) {
      return response.error(res, `Trạng thái không hợp lệ. Chỉ chấp nhận: ${validStatuses.join(', ')}`, 400);
    }

    const role = req.user?.role;
    if (role === ROLES.BARISTA && !['PREPARING', 'READY'].includes(newStatus)) {
      return response.error(res, 'Pha chế chỉ được cập nhật trạng thái Đang pha chế hoặc Đã xong món.', 403);
    }
    if (role === ROLES.WAITER && !['PREPARING', 'READY'].includes(newStatus)) {
      return response.error(res, 'Phục vụ không được phép tự hoàn tất thanh toán hoặc hủy đơn.', 403);
    }

    conn = await db.getConnection();

    const check = await conn.execute(
      `SELECT order_id, table_id, status FROM ORDERS WHERE order_id = :id`,
      { id: Number(id) }
    );
    if (check.rows.length === 0) {
      return response.error(res, 'Không tìm thấy đơn hàng để cập nhật.', 404);
    }

    const row = check.rows[0];
    const tableId = row.TABLE_ID ?? row.table_id;
    const currentStatus = row.STATUS ?? row.status;

    // Chặn nhảy cóc quy trình pha chế: phải ở trạng thái READY mới được COMPLETED
    if (newStatus === 'COMPLETED' && currentStatus !== 'READY' && currentStatus !== 'COMPLETED') {
      return response.error(
        res,
        'Đơn hàng chưa pha chế xong (cần ở trạng thái Đã xong món) nên chưa thể hoàn tất và trả bàn. Nếu muốn thu tiền trước, hãy dùng nút "Thu tiền".',
        400
      );
    }

    // 1. Cập nhật trạng thái ORDERS
    await conn.execute(
      `UPDATE ORDERS SET status = :status WHERE order_id = :id`,
      { status: newStatus, id: Number(id) },
      { autoCommit: false }
    );

    // 2. Đồng bộ PAYMENT và CAFE_TABLE trong cùng Oracle Transaction
    let newPaymentStatus = null;
    if (newStatus === 'CANCELLED') {
      newPaymentStatus = 'CANCELLED';
      await conn.execute(
        `UPDATE PAYMENT SET status = 'CANCELLED' WHERE order_id = :id`,
        { id: Number(id) },
        { autoCommit: false }
      );
    } else if (newStatus === 'COMPLETED') {
      newPaymentStatus = 'PAID';
      await conn.execute(
        `UPDATE PAYMENT
         SET status = 'PAID',
             payment_date = CASE WHEN status != 'PAID' THEN SYSDATE ELSE payment_date END
         WHERE order_id = :id`,
        { id: Number(id) },
        { autoCommit: false }
      );
    }

    // Trả bàn về AVAILABLE nếu bàn không còn đơn đang mở nào khác
    if (newStatus === 'CANCELLED' || newStatus === 'COMPLETED') {
      const otherActiveRes = await conn.execute(
        `SELECT COUNT(*) AS CNT
         FROM ORDERS
         WHERE table_id = :tableId
           AND order_id != :id
           AND status IN ('PENDING', 'PREPARING', 'READY')`,
        { tableId, id: Number(id) }
      );
      const otherCount = otherActiveRes.rows[0].CNT ?? otherActiveRes.rows[0].cnt ?? 0;
      if (Number(otherCount) === 0) {
        await conn.execute(
          `UPDATE CAFE_TABLE SET status = 'AVAILABLE' WHERE table_id = :tableId`,
          { tableId },
          { autoCommit: false }
        );
      }
    }

    await conn.commit();

    return response.success(res, {
      order_id: Number(id),
      status: newStatus,
      ...(newPaymentStatus ? { payment_status: newPaymentStatus } : {})
    });
  } catch (err) {
    if (conn) {
      try { await conn.rollback(); } catch (e) {}
    }
    next(err);
  } finally {
    if (conn) {
      try { await conn.close(); } catch (e) {}
    }
  }
};

// DELETE /api/orders/:id - Xóa đơn hàng (Chỉ MANAGER)
export const deleteOrder = async (req, res, next) => {
  let conn;
  try {
    const { id } = req.params;

    conn = await db.getConnection();

    const check = await conn.execute(
      `SELECT order_id, table_id FROM ORDERS WHERE order_id = :id`,
      { id: Number(id) }
    );
    if (check.rows.length === 0) {
      return response.error(res, 'Không tìm thấy đơn hàng để xóa.', 404);
    }

    const tableId = check.rows[0].TABLE_ID ?? check.rows[0].table_id;

    await conn.execute(`DELETE FROM PAYMENT WHERE order_id = :id`, { id: Number(id) }, { autoCommit: false });
    await conn.execute(`DELETE FROM ORDER_DETAIL WHERE order_id = :id`, { id: Number(id) }, { autoCommit: false });
    await conn.execute(`DELETE FROM ORDERS WHERE order_id = :id`, { id: Number(id) }, { autoCommit: false });

    const otherActiveRes = await conn.execute(
      `SELECT COUNT(*) AS CNT
       FROM ORDERS
       WHERE table_id = :tableId AND status IN ('PENDING', 'PREPARING', 'READY')`,
      { tableId }
    );
    const otherCount = otherActiveRes.rows[0].CNT ?? otherActiveRes.rows[0].cnt ?? 0;
    if (Number(otherCount) === 0) {
      await conn.execute(
        `UPDATE CAFE_TABLE SET status = 'AVAILABLE' WHERE table_id = :tableId`,
        { tableId },
        { autoCommit: false }
      );
    }

    await conn.commit();
    return response.success(res, { message: 'Đã xóa đơn hàng thành công.' });
  } catch (err) {
    if (conn) {
      try { await conn.rollback(); } catch (e) {}
    }
    next(err);
  } finally {
    if (conn) {
      try { await conn.close(); } catch (e) {}
    }
  }
};

const orderController = {
  getRoleNotifications,
  getAllOrders,
  getOrderById,
  createOrder,
  markOrderPaid,
  updateOrderStatus,
  deleteOrder
};

export default orderController;
