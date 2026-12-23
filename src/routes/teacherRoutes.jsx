// OWNER: ស្រិល ម៉េងទី ONLY — ហាម ភិរ៉ាក់នាន់ កែ ឬ លុប!
import { Route } from 'react-router-dom';
import LoginPage from '../pages/auth/LoginPage';
import TeacherDashboard from '../pages/teacher/TeacherDashboard';
import MyClassesPage from '../pages/teacher/MyClassesPage';
import ProjectorQrPage from '../pages/teacher/ProjectorQrPage';
import AttendanceRosterPage from '../pages/teacher/AttendanceRosterPage';
import StudentsDevicePage from '../pages/teacher/StudentsDevicePage';

import { Route } from 'react-router-dom';
import LoginPage from '../pages/auth/LoginPage';
import TeacherDashboard from '../pages/teacher/TeacherDashboard';
import MyClassesPage from '../pages/teacher/MyClassesPage';
import ProjectorQrPage from '../pages/teacher/ProjectorQrPage';
import AttendanceRosterPage from '../pages/teacher/AttendanceRosterPage';
import StudentsDevicePage from '../pages/teacher/StudentsDevicePage';

function RequireTeacher({ children }) {
  const token = localStorage.getItem('smartattend_token');
  const user = JSON.parse(localStorage.getItem('smartattend_user') || '{}');
  const role = String(user.role || '').replace('ROLE_', '').toUpperCase();

  if (!token) return <Navigate to="/login" replace />;
  if (role === 'ADMIN') return <Navigate to="/admin/metrics" replace />;
  if (role !== 'TEACHER') return <Navigate to="/login" replace />;

  return <Layout role="TEACHER">{children}</Layout>;
}

export const teacherRoutes = (
  <>
    <Route path="/login" element={<LoginPage />} />
    <Route
      path="/teacher/dashboard"
      element={
        <RequireTeacher>
          <TeacherDashboard />
        </RequireTeacher>
      }
    />
    <Route
      path="/teacher/classes"
      element={
        <RequireTeacher>
          <MyClassesPage />
        </RequireTeacher>
      }
    />
    <Route
      path="/teacher/projector"
      element={
        <RequireTeacher>
          <ProjectorQrPage />
        </RequireTeacher>
      }
    />
    <Route
      path="/teacher/roster"
      element={
        <RequireTeacher>
          <AttendanceRosterPage />
        </RequireTeacher>
      }
    />
    <Route
      path="/teacher/students"
      element={
        <RequireTeacher>
          <StudentsDevicePage />
        </RequireTeacher>
      }
    />
  </>
);

// export const teacherRoutes = (
//   <>
//     <Route path="/login" element={<LoginPage />} />
//     <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
//     <Route path="/teacher/classes" element={<MyClassesPage />} />
//     <Route path="/teacher/projector" element={<ProjectorQrPage />} />
//     <Route path="/teacher/roster" element={<AttendanceRosterPage />} />
//     <Route path="/teacher/students" element={<StudentsDevicePage />} />
//   </>
// );
