import db from '../config/database.js';
import response from '../utils/response.js';
import { ROLES } from '../utils/roles.js';

// GET /api/dashboard/stats - Thống kê tổng quan cho trang Dashboard
export const getDashboardStats = async (req, res, next) => {
  try {
    // 1. Tổng số sản phẩm
    const prodRes = await db.execute(`SELECT COUNT(*) AS total FROM PRODUCT`);
    const total_products = prodRes.rows[0].total || 0;

    // 2. Tổng số khách hàng
    const custRes = await db.execute(`SELECT COUNT(*) AS total FROM CUSTOMER`);
    const total_customers = custRes.rows[0].total || 0;

    // 3. Tổng số nhân viên (chỉ MANAGER được xem số liệu nhân sự chi tiết)
    let total_employees = 0;
    if (!req.user || req.user.role === ROLES.MANAGER) {
      const empRes = await db.execute(`SELECT COUNT(*) AS total FROM EMPLOYEE`);
      total_employees = empRes.rows[0].total || 0;
    }

    // 4. Tổng số đơn hàng hợp lệ & đơn đang chờ pha chế
    const orderRes = await db.execute(
      `SELECT 
         COUNT(*) AS total,
         SUM(CASE WHEN status IN ('PENDING', 'PREPARING', 'READY') THEN 1 ELSE 0 END) AS active_orders
       FROM ORDERS`
    );
    const total_orders = orderRes.rows[0].total || 0;
    const active_orders = orderRes.rows[0].active_orders || 0;

    // 5. Trạng thái bàn café
    const tableRes = await db.execute(
      `SELECT 
         COUNT(*) AS total_tables,
         SUM(CASE WHEN status = 'OCCUPIED' THEN 1 ELSE 0 END) AS occupied_tables
       FROM CAFE_TABLE`
    );
    const total_tables = tableRes.rows[0].total_tables || 0;
    const occupied_tables = tableRes.rows[0].occupied_tables || 0;

    // 6. Tổng doanh thu (loại trừ đơn đã CANCELLED)
    const revRes = await db.execute(
      `SELECT NVL(SUM(p.amount), 0) AS total 
       FROM PAYMENT p
       JOIN ORDERS o ON p.order_id = o.order_id
       WHERE p.status IN ('PAID', 'COMPLETED')
         AND o.status != 'CANCELLED'`
    );
    const total_revenue = revRes.rows[0].total || 0;

    // 7. Đơn hàng gần đây (5 đơn mới nhất)
    const recentOrdersRes = await db.execute(`
      SELECT o.order_id, 
             NVL(c.customer_name, 'Khách vãng lai') AS customer_name, 
             e.employee_name, 
             t.table_name, 
             TO_CHAR(o.order_date, 'YYYY-MM-DD HH24:MI:SS') AS order_date, 
             o.total_amount, 
             o.status
      FROM ORDERS o
      LEFT JOIN CUSTOMER c ON o.customer_id = c.customer_id
      JOIN EMPLOYEE e ON o.employee_id = e.employee_id
      JOIN CAFE_TABLE t ON o.table_id = t.table_id
      ORDER BY o.order_id DESC
      FETCH FIRST 5 ROWS ONLY
    `);

    // 8. Top 5 sản phẩm bán chạy nhất (loại trừ đơn CANCELLED)
    const topProductsRes = await db.execute(`
      SELECT p.product_id, 
             p.product_name, 
             p.price,
             NVL(SUM(od.quantity), 0) AS total_sold,
             NVL(SUM(od.subtotal), 0) AS total_revenue
      FROM ORDER_DETAIL od
      JOIN ORDERS o ON od.order_id = o.order_id
      JOIN PRODUCT p ON od.product_id = p.product_id
      WHERE o.status != 'CANCELLED'
      GROUP BY p.product_id, p.product_name, p.price
      ORDER BY total_sold DESC
      FETCH FIRST 5 ROWS ONLY
    `);

    // 9. Tỷ lệ phương thức thanh toán (loại trừ đơn CANCELLED & chỉ tính đã PAID)
    const paymentMethodsRes = await db.execute(`
      SELECT p.payment_method, 
             COUNT(*) AS count, 
             NVL(SUM(p.amount), 0) AS total_amount
      FROM PAYMENT p
      JOIN ORDERS o ON p.order_id = o.order_id
      WHERE p.status IN ('PAID', 'COMPLETED')
        AND o.status != 'CANCELLED'
      GROUP BY p.payment_method
    `);

    return response.success(res, {
      total_products,
      total_customers,
      total_employees,
      total_orders,
      active_orders,
      total_tables,
      occupied_tables,
      total_revenue,
      recent_orders: recentOrdersRes.rows,
      top_products: topProductsRes.rows,
      payment_methods: paymentMethodsRes.rows
    });
  } catch (err) {
    next(err);
  }
};

const dashboardController = {
  getDashboardStats
};

export default dashboardController;
