import express from 'express';
import productController from '../controllers/productController.js';
import { authenticate, authorizeRoles } from '../middleware/authMiddleware.js';
import { ROLES } from '../utils/roles.js';

const router = express.Router();

router.use(authenticate);

router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);
router.post('/', authorizeRoles(ROLES.MANAGER), productController.createProduct);
router.put('/:id', authorizeRoles(ROLES.MANAGER, ROLES.BARISTA), productController.updateProduct);
router.delete('/:id', authorizeRoles(ROLES.MANAGER), productController.deleteProduct);

export default router;
