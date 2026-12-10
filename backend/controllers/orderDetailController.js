import db from '../config/database.js';
import response from '../utils/response.js';
import { ROLES } from '../utils/roles.js';

// GET /api/order-details/by-order/:orderId - Lấy các món của một đơn hàng
export const getOrderDetailsByOrderId = async (req, res, next) => {
  try {
    const { orderId } = req.params;

    if (req.user && req.user.role === ROLES.CUSTOMER) {
      const ownerRes = await db.execute(
        `SELECT customer_id FROM ORDERS WHERE order_id = :orderId`,
        { orderId: Number(orderId) }
      );
      if (ownerRes.rows.length === 0) {
        return response.error(res, 'Không tìm thấy đơn hàng.', 404);
      }
      if (Number(ownerRes.rows[0].customer_id) !== Number(req.user.id)) {
        return response.error(res, 'Bạn không có quyền xem chi tiết đơn hàng này.', 403);
      }
    }

    const sql = `
      SELECT od.order_id, 
             od.product_id, 
             p.product_name, 
             p.unit, 
             od.quantity, 
             od.unit_price, 
             od.subtotal
      FROM ORDER_DETAIL od
      JOIN PRODUCT p ON od.product_id = p.product_id
      WHERE od.order_id = :orderId
      ORDER BY od.product_id ASC
    `;

    const result = await db.execute(sql, { orderId: Number(orderId) });
    return response.success(res, result.rows);
  } catch (err) {
    next(err);
  }
};

// GET /api/order-details - Lấy tất cả chi tiết đơn hàng
export const getAllOrderDetails = async (req, res, next) => {
  try {
    const sql = `
      SELECT od.order_id, 
             od.product_id, 
             p.product_name, 
             od.quantity, 
             od.unit_price, 
             od.subtotal
      FROM ORDER_DETAIL od
      JOIN PRODUCT p ON od.product_id = p.product_id
      ORDER BY od.order_id DESC
    `;
    const result = await db.execute(sql);
    return response.success(res, result.rows);
  } catch (err) {
    next(err);
  }
};

const orderDetailController = {
  getOrderDetailsByOrderId,
  getAllOrderDetails
};

export default orderDetailController;
