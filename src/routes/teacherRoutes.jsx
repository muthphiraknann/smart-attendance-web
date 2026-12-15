// OWNER: ស្រិល ម៉េងទី ONLY — ហាម ភិរ៉ាក់នាន់ កែ ឬ លុប!
import { Route } from 'react-router-dom';
import LoginPage from '../pages/auth/LoginPage';
import TeacherDashboard from '../pages/teacher/TeacherDashboard';
import MyClassesPage from '../pages/teacher/MyClassesPage';
import ProjectorQrPage from '../pages/teacher/ProjectorQrPage';
import AttendanceRosterPage from '../pages/teacher/AttendanceRosterPage';
import StudentsDevicePage from '../pages/teacher/StudentsDevicePage';

export const teacherRoutes = (
  <>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
    <Route path="/teacher/classes" element={<MyClassesPage />} />
    <Route path="/teacher/projector" element={<ProjectorQrPage />} />
    <Route path="/teacher/roster" element={<AttendanceRosterPage />} />
    <Route path="/teacher/students" element={<StudentsDevicePage />} />
  </>
);
