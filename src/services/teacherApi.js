// OWNER: ស្រិល ម៉េងទី ONLY — ហាម ភិរ៉ាក់នាន់ កែ ឬ លុប!
// TODO (ម៉េងទី): សរសេរ Functions ហៅ API សម្រាប់ Auth & Teacher Portal (T1–T6) ដោយប្រើ apiClient
import apiClient from './apiClient';

export const authApi = {
  login: (email, password) => apiClient.post('/api/auth/login', { email, password }),
  me: () => apiClient.get('/api/users/me'),
};

export const teacherApi = {
  // បំពេញ Endpoints ពី WEB_APP_TEAM_GUIDE_STYLE9.pdf នៅទីនេះ
};
