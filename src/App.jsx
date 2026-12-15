// OWNER: ខី វណ្ណារ៉ុង ONLY — ហាម ម៉េងទី និង ភិរ៉ាក់នាន់ កែ File នេះ!
// Routes ត្រូវបានបំបែកដាច់គ្នាទៅ src/routes/teacherRoutes.jsx និង src/routes/adminRoutes.jsx
import { Navigate, Route, Routes } from 'react-router-dom';
import { teacherRoutes } from './routes/teacherRoutes';
import { adminRoutes } from './routes/adminRoutes';

export default function App() {
  return (
    <Routes>
      {teacherRoutes}
      {adminRoutes}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
