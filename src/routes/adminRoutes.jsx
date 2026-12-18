// OWNER: មុត ភិរ៉ាក់នាន់ ONLY — ហាម ម៉េងទី កែ ឬ លុប!
import { Route } from 'react-router-dom';
import {SystemMetricsPage} from '../pages/admin/SystemMetricsPage';
import {AdminUsersPage} from '../pages/admin/AdminUsersPage';
import RolesPage from '../pages/admin/RolesPage';
import RoomsGpsPage from '../pages/admin/RoomsGpsPage';
import {AuditLogsPage} from '../pages/admin/AuditLogsPage';

export const adminRoutes = (
  <>
    <Route path="/admin/metrics" element={<SystemMetricsPage />} />
    <Route path="/admin/users" element={<AdminUsersPage />} />
    <Route path="/admin/roles" element={<RolesPage />} />
    <Route path="/admin/rooms" element={<RoomsGpsPage />} />
    <Route path="/admin/audit-logs" element={<AuditLogsPage />} />
  </>
);
