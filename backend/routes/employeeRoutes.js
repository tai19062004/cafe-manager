import express from 'express';
import employeeController from '../controllers/employeeController.js';
import { authenticate, authorizeRoles } from '../middleware/authMiddleware.js';
import { ROLES } from '../utils/roles.js';

const router = express.Router();

router.use(authenticate);
// Chỉ Quản lý mới được phép xem lương & quản lý nhân sự
router.use(authorizeRoles(ROLES.MANAGER));

router.get('/', employeeController.getAllEmployees);
router.get('/:id', employeeController.getEmployeeById);
router.post('/', employeeController.createEmployee);
router.put('/:id', employeeController.updateEmployee);
router.delete('/:id', employeeController.deleteEmployee);

export default router;
