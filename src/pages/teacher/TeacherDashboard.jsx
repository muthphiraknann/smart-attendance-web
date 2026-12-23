// OWNER: ស្រិល ម៉េងទី ONLY — ហាម ភិរ៉ាក់នាន់ កែ ឬ លុប!
// Form 02 (T1) — Teacher Dashboard
// សូមសរសេរកូដពេញលេញចូលក្នុង File នេះ (យោងតាម WEB_APP_TEAM_GUIDE_STYLE9.pdf)
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Radio, TrendingUp, Users, QrCode, Loader2, AlertCircle } from 'lucide-react';
import { getMyClassesApi, getSessionsApi } from '../../services/teacherApi';
import { useLang } from '../../i18n/LangContext';

export default function TeacherDashboard() {
  const { t } = useLang();
  const [classes, setClasses] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [clsRes, sesRes] = await Promise.all([getMyClassesApi(), getSessionsApi()]);
        setClasses(clsRes?.data || []);
        setSessions(sesRes?.data || []);
      } catch (err) {
        setError(err?.message || 'Failed to load dashboard data.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const activeSessionsCount = sessions.filter(
    (s) => String(s.status || '').toUpperCase() === 'ACTIVE' || s.active === true
  ).length;

  const totalStudents = classes.reduce(
    (sum, c) => sum + Number(c.studentCount ?? c.enrolledCount ?? 0),
    0
  );

  const avgAttendance = classes.length
    ? (
        classes.reduce((sum, c) => sum + Number(c.averageAttendance ?? 0), 0) / classes.length
      ).toFixed(1)
    : '0.0';

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-[#0284C7] gap-2">
        <Loader2 className="w-5 h-5 animate-spin" />
        <span>{t('loading')}</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#0C4A6E]">{t('dashboard')}</h2>
          <p className="text-sm text-[#475569]">{t('portalTeacher')}</p>
        </div>
        <Link
          to="/teacher/projector-qr"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold shadow-sm transition"
        >
          <QrCode className="w-4 h-4" />
          <span>{t('quickStartSession')}</span>
        </Link>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          <AlertCircle className="w-4 h-4" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#BAE6FD] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#475569]">{t('totalClasses')}</span>
            <div className="p-2 rounded-xl bg-[#E0F2FE] text-[#0284C7]">
              <BookOpen className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold text-[#0C4A6E]">{classes.length}</div>
        </div>

        <div className="bg-white border border-[#BAE6FD] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#475569]">{t('activeSessions')}</span>
            <div className="p-2 rounded-xl bg-[#E0F2FE] text-[#2563EB]">
              <Radio className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold text-[#0C4A6E]">{activeSessionsCount}</div>
        </div>

        <div className="bg-white border border-[#BAE6FD] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#475569]">{t('avgAttendance')}</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold text-[#0C4A6E]">{avgAttendance}%</div>
        </div>

        <div className="bg-white border border-[#BAE6FD] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#475569]">{t('totalStudents')}</span>
            <div className="p-2 rounded-xl bg-[#E0F2FE] text-[#0369A1]">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold text-[#0C4A6E]">{totalStudents}</div>
        </div>
      </div>

      <div className="bg-white border border-[#BAE6FD] rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-[#0C4A6E]">{t('myClasses')}</h3>
          <Link to="/teacher/classes" className="text-sm text-[#0284C7] hover:underline font-medium">
            View all →
          </Link>
        </div>
        {classes.length === 0 ? (
          <p className="text-sm text-[#475569] py-4">{t('noData')}</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {classes.slice(0, 6).map((cls) => (
              <div key={cls.id} className="p-4 rounded-xl bg-[#F0F9FF] border border-[#BAE6FD]">
                <div className="text-xs font-mono font-semibold text-[#0284C7]">
                  {cls.classCode || cls.code}
                </div>
                <div className="font-bold text-[#0C4A6E] mt-0.5">{cls.name || cls.className}</div>
                <div className="text-xs text-[#475569] mt-2">
                  {t('inviteCode')}:{' '}
                  <span className="font-mono font-bold text-[#0F172A]">
                    {cls.inviteCode || '—'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
