import axios from 'axios';

const axiosClient = axios.create({
  baseURL: 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000
});

// Request interceptor: tự động đính kèm JWT Token từ localStorage
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('cafe_auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
axiosClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    const status = error.response?.status;
    const reqUrl = error.config?.url || '';

    // Nếu token hết hạn hoặc không hợp lệ ở các API không phải /auth/login
    if (status === 401 && !reqUrl.includes('/auth/login') && !reqUrl.includes('/auth/register')) {
      localStorage.removeItem('cafe_auth_token');
      localStorage.removeItem('cafe_auth_user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }

    const message =
      error.response?.data?.message ||
      error.message ||
      'Không thể kết nối đến máy chủ backend.';
    return Promise.reject(new Error(message));
  }
);

export default axiosClient;
