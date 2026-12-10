import express from 'express';
import dashboardController from '../controllers/dashboardController.js';
import { authenticate, authorizeRoles } from '../middleware/authMiddleware.js';
import { ROLES } from '../utils/roles.js';

const router = express.Router();

router.use(authenticate);
router.get('/stats', authorizeRoles(ROLES.MANAGER, ROLES.CASHIER), dashboardController.getDashboardStats);

export default router;
