import authService from '../services/authService.js';
import response from '../utils/response.js';

// POST /api/auth/login
export const login = async (req, res, next) => {
  try {
    const data = await authService.login(req.body);
    return response.success(res, data);
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/register
export const register = async (req, res, next) => {
  try {
    const data = await authService.registerCustomer(req.body);
    return response.success(res, data, 201);
  } catch (err) {
    next(err);
  }
};

// GET /api/auth/me
export const getMe = async (req, res, next) => {
  try {
    const user = await authService.getCurrentUser(req.user);
    return response.success(res, user);
  } catch (err) {
    next(err);
  }
};

// PUT /api/auth/change-password
export const changePassword = async (req, res, next) => {
  try {
    const result = await authService.changePassword(req.user, req.body);
    return response.success(res, result);
  } catch (err) {
    next(err);
  }
};

// GET /api/auth/demo-accounts
export const getDemoAccounts = async (req, res, next) => {
  try {
    const accounts = await authService.getDemoAccounts();
    return response.success(res, accounts);
  } catch (err) {
    next(err);
  }
};

const authController = {
  login,
  register,
  getMe,
  changePassword,
  getDemoAccounts,
};

export default authController;
