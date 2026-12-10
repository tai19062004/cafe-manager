import axiosClient from './axiosClient';

const orderApi = {
  getAll: (params) => axiosClient.get('/orders', { params }),
  getById: (id) => axiosClient.get(`/orders/${id}`),
  getNotifications: () => axiosClient.get('/orders/notifications'),
  create: (data) => axiosClient.post('/orders', data),
  markPaid: (id, payment_method) => axiosClient.put(`/orders/${id}/pay`, { payment_method }),
  updateStatus: (id, status) => axiosClient.put(`/orders/${id}/status`, { status }),
  delete: (id) => axiosClient.delete(`/orders/${id}`)
};

export default orderApi;
