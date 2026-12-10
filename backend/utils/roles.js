export const ROLES = {
  MANAGER: 'MANAGER',
  CASHIER: 'CASHIER',
  WAITER: 'WAITER',
  BARISTA: 'BARISTA',
  CUSTOMER: 'CUSTOMER',
};

export const ROLE_LABELS_VI = {
  MANAGER: 'Quản lý',
  CASHIER: 'Thu ngân',
  WAITER: 'Phục vụ',
  BARISTA: 'Pha chế',
  CUSTOMER: 'Khách hàng',
};

export const STAFF_ROLES = [
  ROLES.MANAGER,
  ROLES.CASHIER,
  ROLES.WAITER,
  ROLES.BARISTA,
];

/**
 * Ánh xạ cột EMPLOYEE.position trong Oracle sang Role chuẩn của hệ thống
 */
export function mapPositionToRole(position) {
  if (!position) return ROLES.WAITER;
  const normalized = position.trim().toLowerCase();

  if (
    normalized.includes('quản lý') ||
    normalized.includes('quan ly') ||
    normalized.includes('manager') ||
    normalized.includes('admin')
  ) {
    return ROLES.MANAGER;
  }

  if (
    normalized.includes('thu ngân') ||
    normalized.includes('thu ngan') ||
    normalized.includes('cashier')
  ) {
    return ROLES.CASHIER;
  }

  if (
    normalized.includes('pha chế') ||
    normalized.includes('pha che') ||
    normalized.includes('barista')
  ) {
    return ROLES.BARISTA;
  }

  return ROLES.WAITER;
}

export default {
  ROLES,
  STAFF_ROLES,
  mapPositionToRole,
};
