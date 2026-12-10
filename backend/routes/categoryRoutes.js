import express from 'express';
import categoryController from '../controllers/categoryController.js';
import { authenticate, authorizeRoles } from '../middleware/authMiddleware.js';
import { ROLES } from '../utils/roles.js';

const router = express.Router();

router.use(authenticate);

router.get('/', categoryController.getAllCategories);
router.get('/:id', categoryController.getCategoryById);
router.post('/', authorizeRoles(ROLES.MANAGER), categoryController.createCategory);
router.put('/:id', authorizeRoles(ROLES.MANAGER), categoryController.updateCategory);
router.delete('/:id', authorizeRoles(ROLES.MANAGER), categoryController.deleteCategory);

export default router;
