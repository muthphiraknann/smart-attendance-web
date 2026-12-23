// OWNER: ស្រិល ម៉េងទី ONLY — ហាម ភិរ៉ាក់នាន់ កែ ឬ លុប!
// Form 06 (T5) — Session Attendance Roster & CSV Export
// សូមសរសេរកូដពេញលេញចូលក្នុង File នេះ (យោងតាម WEB_APP_TEAM_GUIDE_STYLE9.pdf)
import React, { useEffect, useState } from 'react';
import { Download, Loader2, AlertCircle } from 'lucide-react';
import { getSessionsApi, getSessionAttendanceRosterApi } from '../../services/teacherApi';
import { useLang } from '../../i18n/LangContext';

export default function AttendanceRosterPage() {
  const { t } = useLang();
  const [sessions, setSessions] = useState([]);
  const [selectedSession, setSelectedSession] = useState('');
  const [roster, setRoster] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadSessions = async () => {
      try {
        const res = await getSessionsApi();
        setSessions(res?.data || []);
      } catch (err) {
        setError(err?.message || 'Failed to load sessions.');
      }
    };
    loadSessions();
  }, []);

  const handleSelectSession = async (sid) => {
    setSelectedSession(sid);
    if (!sid) {
      setRoster([]);
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await getSessionAttendanceRosterApi(sid);
      setRoster(res?.data || []);
    } catch (err) {
      setError(err?.message || 'Failed to load attendance roster.');
    } finally {
      setLoading(false);
    }
  };

  const handleExportCsv = () => {
    if (roster.length === 0) return;
    const headers = ['Student Name', 'Student Code', 'Status', 'GPS Distance (m)', 'Verified At'];
    const rows = roster.map((r) => [
      `"${r.studentName || r.fullName || ''}"`,
      `"${r.studentCode || ''}"`,
      `"${r.status || ''}"`,
      `"${r.gpsDistance ?? r.distanceMeters ?? ''}"`,
      `"${r.verifiedAt || r.checkInTime || ''}"`,
    ]);
    const csv = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance-session-${selectedSession}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-[#0C4A6E]">{t('attendanceRoster')}</h2>
        <button
          onClick={handleExportCsv}
          disabled={roster.length === 0}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold disabled:opacity-50"
        >
          <Download className="w-4 h-4" />
          <span>{t('exportCsv')}</span>
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          <AlertCircle className="w-4 h-4" />
          <span>{error}</span>
        </div>
      )}

      <div className="bg-white border border-[#BAE6FD] rounded-2xl p-4 shadow-sm">
        <select
          value={selectedSession}
          onChange={(e) => handleSelectSession(e.target.value)}
          className="w-full max-w-md px-3 py-2.5 rounded-xl border border-[#BAE6FD] text-sm"
        >
          <option value="">-- Select Attendance Session --</option>
          {sessions.map((s) => (
            <option key={s.id} value={s.id}>
              #{s.id} — {s.className || s.classCode} ({s.createdAt || s.date || ''})
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white border border-[#BAE6FD] rounded-2xl shadow-sm overflow-x-auto">
        {loading ? (
          <div className="flex items-center justify-center py-12 text-[#0284C7] gap-2">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>{t('loading')}</span>
          </div>
        ) : roster.length === 0 ? (
          <p className="text-sm text-[#475569] text-center py-10">{t('noData')}</p>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="bg-[#E0F2FE] text-[#0C4A6E]">
              <tr>
                <th className="px-4 py-3 font-semibold">Student</th>
                <th className="px-4 py-3 font-semibold">Code</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">GPS Distance</th>
                <th className="px-4 py-3 font-semibold">Verification Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E0F2FE]">
              {roster.map((r, idx) => {
                const isLate = String(r.status || '').toUpperCase() === 'LATE';
                return (
                  <tr key={r.id || idx} className="hover:bg-[#F0F9FF]">
                    <td className="px-4 py-3 font-medium text-[#0F172A]">
                      {r.studentName || r.fullName}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-[#475569]">
                      {r.studentCode || '—'}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          isLate ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {r.status || 'PRESENT'}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs">
                      {r.gpsDistance ?? r.distanceMeters ?? '—'} m
                    </td>
                    <td className="px-4 py-3 text-xs text-[#475569]">
                      {r.verifiedAt || r.checkInTime || '—'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
