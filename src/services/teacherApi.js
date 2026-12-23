// OWNER: ស្រិល ម៉េងទី ONLY — ហាម ភិរ៉ាក់នាន់ កែ ឬ លុប!
import apiClient from './apiClient';

export const authApi = {
  // Form 01 — Web Portal Login
  login: (email, password) =>
    apiClient.post('/api/auth/login', { email, password }),
  me: () => apiClient.get('/api/users/me'),
};

// Forms 02, 03 & 04 — Dashboard, My Classes, Invite Code & Create Class
export const getMyClassesApi = () => apiClient.get('/api/classes/my-classes');
export const createClassApi = (payload) => apiClient.post('/api/classes', payload);
export const toggleClassInviteApi = (classId) =>
  apiClient.patch(`/api/classes/${classId}/toggle-invite`);
export const getClassStudentsApi = (classId) =>
  apiClient.get(`/api/classes/${classId}/students`);

// Form 05 — Live Projector QR & Attendance Sessions
export const getRoomsApi = () => apiClient.get('/api/rooms');
export const createSessionApi = (payload) => apiClient.post('/api/sessions', payload);
export const getSessionsApi = () => apiClient.get('/api/sessions');
export const getProjectorQrApi = (sessionId) =>
  apiClient.get(`/api/qr/projector/${sessionId}`);
export const getLiveRosterApi = (sessionId) =>
  apiClient.get(`/api/qr/projector/${sessionId}/live-roster`);
export const closeSessionApi = (sessionId) =>
  apiClient.patch(`/api/sessions/${sessionId}/close`);

// Form 06 — Session Attendance Roster
export const getSessionAttendanceRosterApi = (sessionId) =>
  apiClient.get(`/api/attendance/session/${sessionId}/roster`);

// Form 07 — Student Directory & Device Reset
export const searchStudentsApi = (q = '') =>
  apiClient.get('/api/users/students', { params: q ? { q } : {} });
export const resetStudentDeviceApi = (studentId) =>
  apiClient.post(`/api/devices/reset/student/${studentId}`);

export const teacherApi = {
  getMyClasses: getMyClassesApi,
  createClass: createClassApi,
  toggleInvite: toggleClassInviteApi,
  getClassStudents: getClassStudentsApi,
  getRooms: getRoomsApi,
  createSession: createSessionApi,
  getSessions: getSessionsApi,
  getProjectorQr: getProjectorQrApi,
  getLiveRoster: getLiveRosterApi,
  closeSession: closeSessionApi,
  getSessionAttendanceRoster: getSessionAttendanceRosterApi,
  searchStudents: searchStudentsApi,
  resetStudentDevice: resetStudentDeviceApi,
};
