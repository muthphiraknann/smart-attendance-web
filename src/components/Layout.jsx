// OWNER: ស្រិល ម៉េងទី ONLY — ហាម ភិរ៉ាក់នាន់ កែ ឬ លុប!
// TODO (ម៉េងទី): សរសេរ Sidebar បំបែក Role TEACHER / ADMIN + ប៊ូតុងភាសា ខ្មែរ|EN (Style 9 Ocean Blue)
import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  QrCode,
  ClipboardCheck,
  Smartphone,
  LogOut,
  Menu,
  X,
  Globe,
  Shield,
  Users,
  KeyRound,
  MapPin,
  ScrollText,
} from 'lucide-react';
import { useLang } from '../i18n/LangContext';

export default function Layout({ children, role = 'TEACHER', title = 'SmartAttend' }) {
  const { lang, toggleLang, t } = useLang();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem('smartattend_user') || '{}');

  const teacherNav = [
    { to: '/teacher/dashboard', label: t('dashboard'), icon: LayoutDashboard },
    { to: '/teacher/classes', label: t('myClasses'), icon: BookOpen },
    { to: '/teacher/projector', label: t('projectorQr'), icon: QrCode },
    { to: '/teacher/roster', label: t('attendanceRoster'), icon: ClipboardCheck },
    { to: '/teacher/students', label: t('studentsDevice'), icon: Smartphone },
  ];

  const adminNav = [
    { to: '/admin/metrics', label: 'System Telemetry', icon: Shield },
    { to: '/admin/users', label: 'Users', icon: Users },
    { to: '/admin/roles', label: 'Roles', icon: KeyRound },
    { to: '/admin/rooms', label: 'Rooms & GPS', icon: MapPin },
    { to: '/admin/audit-logs', label: 'Audit Logs', icon: ScrollText },
  ];

  const navItems = role === 'ADMIN' ? adminNav : teacherNav;

  const handleLogout = () => {
    localStorage.removeItem('smartattend_token');
    localStorage.removeItem('smartattend_user');
    navigate('/login');
  };

  
  return (
    <div className="min-h-screen bg-[#F0F9FF] text-[#0F172A] flex">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-[#0C4A6E] text-white flex flex-col transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5 border-b border-sky-800/70 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="SmartAttend"
              className="w-10 h-10 rounded-xl bg-white p-1 object-contain"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
            <div>
              <h1 className="font-bold text-lg leading-tight text-white">{t('appTitle')}</h1>
              <p className="text-xs text-sky-200">
                {role === 'ADMIN' ? t('portalAdmin') : t('portalTeacher')}
              </p>
            </div>
          </div>
          <button className="lg:hidden text-sky-200" onClick={() => setSidebarOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#0284C7] text-white shadow-sm'
                      : 'text-sky-100 hover:bg-sky-800/60'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-sky-800/70">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-900/60 hover:bg-red-600/80 text-sm font-medium transition"
          >
            <LogOut className="w-4 h-4" />
            <span>{t('logout')}</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-[#BAE6FD] px-4 lg:px-6 flex items-center justify-between sticky top-0 z-20">
          <button
            className="lg:hidden p-2 rounded-lg text-[#0C4A6E] hover:bg-[#E0F2FE]"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden lg:block text-sm font-medium text-[#0369A1]">
            {role === 'ADMIN' ? t('portalAdmin') : t('portalTeacher')}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E0F2FE] text-[#0369A1] text-xs font-bold hover:bg-[#BAE6FD] transition"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'km' ? 'ខ្មែរ / EN' : 'EN / ខ្មែរ'}</span>
            </button>

            <div className="text-right hidden sm:block">
              <div className="text-sm font-semibold text-[#0F172A]">
                {user.fullName || user.username || 'User'}
              </div>
              <div className="text-xs text-[#475569]">{role}</div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-6 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}

//   return (
//     <div className="min-h-screen bg-[#F0F9FF] p-6">
//       <header className="mb-6 flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm border border-sky-200">
//         <div className="flex items-center gap-3">
//           <img src="/logo.png" alt="SmartAttend" className="h-9 w-9 rounded-lg" />
//           <h1 className="text-lg font-bold text-[#0C4A6E]">{title}</h1>
//         </div>
//       </header>
//       <main>{children}</main>
//     </div>
//   );
// }
