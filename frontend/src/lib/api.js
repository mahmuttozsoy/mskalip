import axios from 'axios';

const isLocalhost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

const API_BASE_URL = import.meta.env.VITE_API_URL || (isLocalhost ? 'http://localhost:5000/api' : '/api');

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

// Request interceptor - JWT token ekle ve GET isteklerinde önbelleği devre dışı bırak
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('shahgroup_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    if ((config.method || 'get').toLowerCase() === 'get') {
      config.params = { ...(config.params || {}), _t: Date.now() };
      config.headers['Cache-Control'] = 'no-cache';
      config.headers['Pragma'] = 'no-cache';
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - 401 (şifre değişikliği / oturum sonlanması) hatalarında anında çıkış
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const path = window.location.pathname;
      if (path.startsWith('/admin') && path !== '/admin/login') {
        const msg =
          error.response?.data?.error ||
          'Şifre değiştirildiği için oturumunuz kapatıldı. Lütfen tekrar giriş yapın.';
        try {
          sessionStorage.setItem('admin_logout_reason', msg);
        } catch {}
        localStorage.removeItem('shahgroup_token');
        localStorage.removeItem('shahgroup_user');
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
