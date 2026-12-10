import express from 'express';
import customerController from '../controllers/customerController.js';
import { authenticate, authorizeRoles } from '../middleware/authMiddleware.js';
import { ROLES } from '../utils/roles.js';

const router = express.Router();

router.use(authenticate);

router.get('/', authorizeRoles(ROLES.MANAGER, ROLES.CASHIER, ROLES.WAITER), customerController.getAllCustomers);
router.get('/:id', authorizeRoles(ROLES.MANAGER, ROLES.CASHIER, ROLES.WAITER, ROLES.CUSTOMER), customerController.getCustomerById);
router.post('/', authorizeRoles(ROLES.MANAGER, ROLES.CASHIER, ROLES.WAITER), customerController.createCustomer);
router.put('/:id', authorizeRoles(ROLES.MANAGER, ROLES.CASHIER, ROLES.WAITER, ROLES.CUSTOMER), customerController.updateCustomer);
router.delete('/:id', authorizeRoles(ROLES.MANAGER), customerController.deleteCustomer);

export default router;
