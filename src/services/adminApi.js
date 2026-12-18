// OWNER: មុត ភិរ៉ាក់នាន់ ONLY — ហាម ម៉េងទី កែ ឬ លុប!
// TODO (ភិរ៉ាក់នាន់): សរសេរ Functions ហៅ API សម្រាប់ Admin Console (A1–A5) ដោយប្រើ apiClient
import apiClient from './apiClient';

// === Admin Console (A1 - A5) ===
export const adminApi = {
  getMetrics: () => apiClient.get('/api/admin/system/metrics'),
  createUser: (payload) => apiClient.post('/api/users', payload),
  getStudents: (q = '') => apiClient.get('/api/users/students', { params: q ? { q } : {} }),
  getRoles: () => apiClient.get('/api/roles'),
  createRole: (payload) => apiClient.post('/api/roles', payload),
  getRooms: () => apiClient.get('/api/rooms'),
  createRoom: (payload) => apiClient.post('/api/rooms', payload),
  getAuditLogs: () => apiClient.get('/api/admin/audit-logs'),
  getAuditLogsByUser: (userId) => apiClient.get(`/api/admin/audit-logs/user/${userId}`),
};
