
import { apiClient } from './apiClient';

export const authApi = {
  // Form 01 — Web Portal Login
  login: (email, password) =>
    apiClient.post('/api/auth/login', { email, password }),
  me: () => apiClient.get('/api/users/me'),
};

export const teacherApi = {
  // Forms 02, 03 & 04 — Dashboard, My Classes, Invite Code & Create Class
  getMyClasses: () => apiClient.get('/api/classes/my-classes'),
  createClass: (payload) => apiClient.post('/api/classes', payload),
  toggleInvite: (classId) =>
    apiClient.patch(`/api/classes/${classId}/toggle-invite`),
  getClassStudents: (classId) =>
    apiClient.get(`/api/classes/${classId}/students`),

  // Form 05 — Live Projector QR & Attendance Sessions
  getRooms: () => apiClient.get('/api/rooms'),
  createSession: (payload) => apiClient.post('/api/sessions', payload),
  getSessions: () => apiClient.get('/api/sessions'),
  getProjectorQr: (sessionId) =>
    apiClient.get(`/api/qr/projector/${sessionId}`),
  getLiveRoster: (sessionId) =>
    apiClient.get(`/api/qr/projector/${sessionId}/live-roster`),
  closeSession: (sessionId) =>
    apiClient.patch(`/api/sessions/${sessionId}/close`),

  // Form 06 — Session Attendance Roster
  getSessionAttendanceRoster: (sessionId) =>
    apiClient.get(`/api/attendance/session/${sessionId}/roster`),

  // Form 07 — Student Directory & Device Reset
  searchStudents: (q = '') =>
    apiClient.get(`/api/users/students?q=${encodeURIComponent(q)}`),
  resetStudentDevice: (studentId) =>
    apiClient.post(`/api/devices/reset/student/${studentId}`),
};
