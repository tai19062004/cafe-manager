export const ROLES = {
  MANAGER: 'MANAGER',
  CASHIER: 'CASHIER',
  WAITER: 'WAITER',
  BARISTA: 'BARISTA',
  CUSTOMER: 'CUSTOMER',
};

export const ROLE_LABELS = {
  MANAGER: 'Quản lý',
  CASHIER: 'Thu ngân',
  WAITER: 'Phục vụ',
  BARISTA: 'Pha chế',
  CUSTOMER: 'Khách hàng',
};

export const ROLE_COLORS = {
  MANAGER: { bg: '#fef3c7', color: '#92400e' },
  CASHIER: { bg: '#e0f2fe', color: '#0369a1' },
  WAITER: { bg: '#dcfce7', color: '#15803d' },
  BARISTA: { bg: '#ede9fe', color: '#6d28d9' },
  CUSTOMER: { bg: '#fce7f3', color: '#be185d' },
};

// Danh sách các route mà mỗi Role được phép truy cập
export const ROUTE_PERMISSIONS = {
  '/dashboard': [ROLES.MANAGER, ROLES.CASHIER],
  '/barista': [ROLES.MANAGER, ROLES.BARISTA],
  '/menu': [ROLES.CUSTOMER, ROLES.MANAGER, ROLES.WAITER, ROLES.CASHIER],
  '/my-orders': [ROLES.CUSTOMER],
  '/products': [ROLES.MANAGER, ROLES.CASHIER, ROLES.WAITER, ROLES.BARISTA],
  '/categories': [ROLES.MANAGER, ROLES.CASHIER],
  '/customers': [ROLES.MANAGER, ROLES.CASHIER, ROLES.WAITER],
  '/employees': [ROLES.MANAGER],
  '/tables': [ROLES.MANAGER, ROLES.CASHIER, ROLES.WAITER],
  '/orders': [ROLES.MANAGER, ROLES.CASHIER, ROLES.WAITER],
  '/payments': [ROLES.MANAGER, ROLES.CASHIER],
};

// Đường dẫn trang chủ mặc định sau khi đăng nhập theo từng quyền
export function getDefaultHomeRoute(role) {
  switch (role) {
    case ROLES.MANAGER:
    case ROLES.CASHIER:
      return '/dashboard';
    case ROLES.WAITER:
      return '/tables';
    case ROLES.BARISTA:
      return '/barista';
    case ROLES.CUSTOMER:
      return '/menu';
    default:
      return '/login';
  }
}

export function canAccessRoute(role, path) {
  const allowed = ROUTE_PERMISSIONS[path];
  if (!allowed) return false;
  return allowed.includes(role);
}

// Kiểm tra quyền hành động chi tiết trên giao diện
export const PERMISSIONS = {
  MANAGE_CATEGORIES: [ROLES.MANAGER],
  MANAGE_PRODUCTS: [ROLES.MANAGER],
  TOGGLE_PRODUCT_STATUS: [ROLES.MANAGER, ROLES.BARISTA],
  MANAGE_CUSTOMERS: [ROLES.MANAGER, ROLES.CASHIER, ROLES.WAITER],
  DELETE_CUSTOMER: [ROLES.MANAGER],
  MANAGE_EMPLOYEES: [ROLES.MANAGER],
  CREATE_DELETE_TABLE: [ROLES.MANAGER],
  UPDATE_TABLE_STATUS: [ROLES.MANAGER, ROLES.CASHIER, ROLES.WAITER],
  CREATE_ORDER: [ROLES.MANAGER, ROLES.CASHIER, ROLES.WAITER, ROLES.CUSTOMER],
  COMPLETE_OR_CANCEL_ORDER: [ROLES.MANAGER, ROLES.CASHIER],
  BARISTA_PROCESS_ORDER: [ROLES.MANAGER, ROLES.BARISTA],
  DELETE_ORDER: [ROLES.MANAGER],
  VIEW_PAYMENTS: [ROLES.MANAGER, ROLES.CASHIER],
};

export function hasPermission(role, permissionKey) {
  const allowed = PERMISSIONS[permissionKey];
  if (!allowed) return false;
  return allowed.includes(role);
}
