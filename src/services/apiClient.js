// OWNER: ខី វណ្ណារ៉ុង ONLY — ហាមកែ ឬលុប!
// ម៉េងទី ប្រើក្នុង teacherApi.js | ភិរ៉ាក់នាន់ ប្រើក្នុង adminApi.js
import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
  headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('smartattend_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (res) => res.data,
  (err) => {
    if (err.response?.status === 401 && !window.location.pathname.includes('/login')) {
      localStorage.removeItem('smartattend_token');
      localStorage.removeItem('smartattend_user');
      window.location.href = '/login';
    }
    return Promise.reject(
      err.response?.data || { success: false, message: 'មិនអាចភ្ជាប់ Backend Server បានទេ!' }
    );
  }
);

export default apiClient;
