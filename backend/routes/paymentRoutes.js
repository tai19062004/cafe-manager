import express from 'express';
import paymentController from '../controllers/paymentController.js';
import { authenticate, authorizeRoles } from '../middleware/authMiddleware.js';
import { ROLES } from '../utils/roles.js';

const router = express.Router();

router.use(authenticate);

router.get('/', authorizeRoles(ROLES.MANAGER, ROLES.CASHIER), paymentController.getAllPayments);
router.get('/:id', authorizeRoles(ROLES.MANAGER, ROLES.CASHIER), paymentController.getPaymentById);
router.post('/', authorizeRoles(ROLES.MANAGER, ROLES.CASHIER), paymentController.createPayment);
router.put('/:id', authorizeRoles(ROLES.MANAGER, ROLES.CASHIER), paymentController.updatePayment);
router.delete('/:id', authorizeRoles(ROLES.MANAGER), paymentController.deletePayment);

export default router;
