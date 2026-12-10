import axiosClient from './axiosClient';

const authApi = {
  login: (data) => axiosClient.post('/auth/login', data),
  register: (data) => axiosClient.post('/auth/register', data),
  getDemoAccounts: () => axiosClient.get('/auth/demo-accounts'),
  getMe: () => axiosClient.get('/auth/me'),
  changePassword: (data) => axiosClient.put('/auth/change-password', data),
};

export default authApi;
