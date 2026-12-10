// Chuẩn hóa toàn bộ nhãn trạng thái, phương thức thanh toán và chức vụ sang Tiếng Việt

export const ORDER_STATUS_META = {
  PENDING: { label: 'Chờ pha chế', badge: 'badge-warning' },
  PREPARING: { label: 'Đang pha chế', badge: 'badge-info' },
  READY: { label: 'Đã xong món', badge: 'badge-success' },
  COMPLETED: { label: 'Hoàn tất', badge: 'badge-success' },
  CANCELLED: { label: 'Đã hủy', badge: 'badge-danger' },
};

export const PAYMENT_STATUS_META = {
  PAID: { label: 'Đã thanh toán', badge: 'badge-success' },
  COMPLETED: { label: 'Đã thanh toán', badge: 'badge-success' },
  PENDING: { label: 'Chưa thanh toán', badge: 'badge-warning' },
  CANCELLED: { label: 'Đã hủy', badge: 'badge-danger' },
};

export const PAYMENT_METHOD_LABELS = {
  CASH: 'Tiền mặt',
  TRANSFER: 'Chuyển khoản',
  CARD: 'Thẻ ngân hàng',
};

export const TABLE_STATUS_META = {
  AVAILABLE: { label: 'Bàn trống', badge: 'badge-success' },
  OCCUPIED: { label: 'Đang có khách', badge: 'badge-warning' },
  MAINTENANCE: { label: 'Đang bảo trì', badge: 'badge-danger' },
};

export const PRODUCT_STATUS_META = {
  ACTIVE: { label: 'Đang bán', badge: 'badge-success' },
  INACTIVE: { label: 'Tạm ngưng', badge: 'badge-danger' },
};

export const GENERAL_STATUS_META = {
  ACTIVE: { label: 'Hoạt động', badge: 'badge-success' },
  INACTIVE: { label: 'Tạm ngưng', badge: 'badge-danger' },
};

export const EMPLOYEE_STATUS_META = {
  ACTIVE: { label: 'Đang làm việc', badge: 'badge-success' },
  INACTIVE: { label: 'Đã nghỉ việc', badge: 'badge-danger' },
};

export function getOrderStatusMeta(status) {
  const key = String(status || '').toUpperCase();
  return ORDER_STATUS_META[key] || { label: status || 'Không rõ', badge: 'badge-info' };
}

export function getPaymentStatusMeta(status) {
  const key = String(status || '').toUpperCase();
  return PAYMENT_STATUS_META[key] || { label: status || 'Không rõ', badge: 'badge-info' };
}

export function getPaymentMethodLabel(method) {
  const key = String(method || '').toUpperCase();
  return PAYMENT_METHOD_LABELS[key] || method || 'Tiền mặt';
}

export function getTableStatusMeta(status) {
  const key = String(status || '').toUpperCase();
  return TABLE_STATUS_META[key] || { label: status || 'Không rõ', badge: 'badge-info' };
}

export function getProductStatusMeta(status) {
  const key = String(status || '').toUpperCase();
  return PRODUCT_STATUS_META[key] || { label: status || 'Không rõ', badge: 'badge-info' };
}

export function getGeneralStatusMeta(status) {
  const key = String(status || '').toUpperCase();
  return GENERAL_STATUS_META[key] || { label: status || 'Không rõ', badge: 'badge-info' };
}

export function getEmployeeStatusMeta(status) {
  const key = String(status || '').toUpperCase();
  return EMPLOYEE_STATUS_META[key] || { label: status || 'Không rõ', badge: 'badge-info' };
}

export function formatPositionLabel(position) {
  if (!position) return 'Phục vụ';
  const normalized = String(position).trim().toLowerCase();
  if (normalized.includes('manager') || normalized.includes('quản lý') || normalized.includes('quan ly') || normalized.includes('admin')) {
    return 'Quản lý';
  }
  if (normalized.includes('cashier') || normalized.includes('thu ngân') || normalized.includes('thu ngan')) {
    return 'Thu ngân';
  }
  if (normalized.includes('barista') || normalized.includes('pha chế') || normalized.includes('pha che')) {
    return 'Pha chế';
  }
  if (normalized.includes('waiter') || normalized.includes('phục vụ') || normalized.includes('phuc vu') || normalized.includes('staff')) {
    return 'Phục vụ';
  }
  if (normalized.includes('khách') || normalized.includes('customer')) {
    return 'Khách hàng';
  }
  return position;
}
