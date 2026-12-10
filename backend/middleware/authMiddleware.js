import { verifyToken } from '../utils/authToken.js';
import authService from '../services/authService.js';
import response from '../utils/response.js';

/**
 * Middleware xác thực JWT từ Authorization: Bearer <token>
 * Đồng thời đồng bộ role/status mới nhất từ Oracle DB
 */
export async function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      return response.error(res, 'Bạn chưa đăng nhập. Vui lòng đăng nhập để tiếp tục.', 401);
    }

    const token = authHeader.slice(7).trim();
    const decoded = verifyToken(token);
    const freshUser = await authService.getCurrentUser(decoded);

    req.user = freshUser;
    next();
  } catch (err) {
    return response.error(
      res,
      err.message || 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.',
      401
    );
  }
}

/**
 * Middleware phân quyền theo Role (RBAC)
 */
export function authorizeRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return response.error(res, 'Bạn chưa đăng nhập.', 401);
    }
    if (!allowedRoles.includes(req.user.role)) {
      return response.error(
        res,
        `Quyền [${req.user.role}] không được phép thực hiện thao tác này.`,
        403
      );
    }
    next();
  };
}

export default {
  authenticate,
  authorizeRoles,
};
