import express from 'express';
import orderDetailController from '../controllers/orderDetailController.js';
import { authenticate, authorizeRoles } from '../middleware/authMiddleware.js';
import { ROLES } from '../utils/roles.js';

const router = express.Router();

router.use(authenticate);

router.get('/', authorizeRoles(ROLES.MANAGER, ROLES.CASHIER, ROLES.BARISTA), orderDetailController.getAllOrderDetails);
router.get('/by-order/:orderId', orderDetailController.getOrderDetailsByOrderId);

export default router;
