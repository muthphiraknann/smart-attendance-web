// OWNER: ស្រិល ម៉េងទី ONLY — ហាម ភិរ៉ាក់នាន់ កែ ឬ លុប!
// Form 01 (F1) — Login (Teacher & Admin ONLY)
// សូមសរសេរកូដពេញលេញចូលក្នុង File នេះ (យោងតាម WEB_APP_TEAM_GUIDE_STYLE9.pdf)
// import Layout from '../../components/Layout';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User, Globe, AlertCircle, Loader2 } from 'lucide-react';
import { authApi } from '../../services/teacherApi';
import { useLang } from '../../i18n/LangContext';

export default function LoginPage() {
  const { lang, toggleLang, t } = useLang();
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await authApi.login(identifier.trim(), password);
      const payload = res?.data || res;
      const token = payload?.accessToken || payload?.token;

      if (!token) {
        throw new Error('Token missing from server response.');
      }

      localStorage.setItem('smartattend_token', token);

      const meRes = await authApi.me();
      const user = meRes?.data || payload?.user || {};
      const role = String(user.role?.name || user.role || '')
        .replace('ROLE_', '')
        .toUpperCase();

      if (role === 'STUDENT') {
        localStorage.removeItem('smartattend_token');
        localStorage.removeItem('smartattend_user');
        setError(t('studentBlocked'));
        return;
      }

      localStorage.setItem('smartattend_user', JSON.stringify({ ...user, role }));

      if (role === 'ADMIN') {
        navigate('/admin/metrics', { replace: true });
      } else {
        navigate('/teacher/dashboard', { replace: true });
      }
    } catch (err) {
      setError(err?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F9FF] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white border border-[#BAE6FD] rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-br from-[#0C4A6E] via-[#0284C7] to-[#2563EB] p-6 text-white relative">
          <button
            type="button"
            onClick={toggleLang}
            className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 hover:bg-white/30 text-xs font-semibold transition"
          >
            <Globe className="w-3.5 h-3.5" />
            {lang === 'km' ? 'ខ្មែរ / EN' : 'EN / ខ្មែរ'}
          </button>

          <div className="flex items-center gap-3 mb-2">
            <img
              src="/logo.png"
              alt="SmartAttend"
              className="w-12 h-12 rounded-xl bg-white p-1 object-contain"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div>
              <h1 className="text-xl font-bold">{t('loginTitle')}</h1>
              <p className="text-xs text-sky-100">{t('loginSubtitle')}</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-[#0C4A6E] mb-1.5">
              {t('identifier')}
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#0284C7] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="teacher@bbu.edu.kh / 012345678 / EMP001"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#BAE6FD] focus:outline-none focus:ring-2 focus:ring-[#0284C7] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#0C4A6E] mb-1.5">
              {t('password')}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#0284C7] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#BAE6FD] focus:outline-none focus:ring-2 focus:ring-[#0284C7] text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold text-sm flex items-center justify-center gap-2 transition disabled:opacity-60"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {t('loginBtn')}
          </button>
        </form>
      </div>
    </div>
  );
}