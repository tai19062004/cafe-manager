import express from 'express';
import orderController from '../controllers/orderController.js';
import { authenticate, authorizeRoles } from '../middleware/authMiddleware.js';
import { ROLES } from '../utils/roles.js';

const router = express.Router();

router.use(authenticate);

// Route thông báo theo vai trò phải đặt trước /:id
router.get('/notifications', orderController.getRoleNotifications);

router.get('/', orderController.getAllOrders);
router.get('/:id', orderController.getOrderById);
router.post('/', authorizeRoles(ROLES.MANAGER, ROLES.CASHIER, ROLES.WAITER, ROLES.CUSTOMER), orderController.createOrder);
router.put('/:id/pay', authorizeRoles(ROLES.MANAGER, ROLES.CASHIER), orderController.markOrderPaid);
router.put('/:id/status', authorizeRoles(ROLES.MANAGER, ROLES.CASHIER, ROLES.WAITER, ROLES.BARISTA), orderController.updateOrderStatus);
router.delete('/:id', authorizeRoles(ROLES.MANAGER), orderController.deleteOrder);

export default router;
