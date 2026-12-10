import express from 'express';
import tableController from '../controllers/tableController.js';
import { authenticate, authorizeRoles } from '../middleware/authMiddleware.js';
import { ROLES } from '../utils/roles.js';

const router = express.Router();

router.use(authenticate);

router.get('/', tableController.getAllTables);
router.get('/:id', tableController.getTableById);
router.post('/', authorizeRoles(ROLES.MANAGER), tableController.createTable);
router.put('/:id', authorizeRoles(ROLES.MANAGER, ROLES.CASHIER, ROLES.WAITER), tableController.updateTable);
router.delete('/:id', authorizeRoles(ROLES.MANAGER), tableController.deleteTable);

export default router;
