// OWNER: ស្រិល ម៉េងទី ONLY — ហាម ភិរ៉ាក់នាន់ កែ ឬ លុប!
// Form 07 (T6) — Student Search & Reset Device
// សូមសរសេរកូដពេញលេញចូលក្នុង File នេះ (យោងតាម WEB_APP_TEAM_GUIDE_STYLE9.pdf)
import React, { useEffect, useState } from 'react';
import { Search, RotateCcw, Loader2, AlertCircle, CheckCircle2, X } from 'lucide-react';
import { searchStudentsApi, resetStudentDeviceApi } from '../../services/teacherApi';
import { useLang } from '../../i18n/LangContext';

export default function StudentsDevicePage() {
  const { t } = useLang();
  const [query, setQuery] = useState('');
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [confirmTarget, setConfirmTarget] = useState(null);
  const [resetting, setResetting] = useState(false);

  const loadStudents = async (q = '') => {
    setLoading(true);
    setError('');
    try {
      const res = await searchStudentsApi(q);
      setStudents(res?.data || []);
    } catch (err) {
      setError(err?.message || 'Failed to search students.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents('');
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    loadStudents(query);
  };

  const handleConfirmReset = async () => {
    if (!confirmTarget) return;
    setResetting(true);
    setError('');
    setSuccess('');
    try {
      await resetStudentDeviceApi(confirmTarget.id);
      setSuccess(`Device reset succeeded for ${confirmTarget.fullName || confirmTarget.username}.`);
      setConfirmTarget(null);
      await loadStudents(query);
    } catch (err) {
      setError(
        err?.message || 'Device reset failed or you are not authorized to reset this student device.'
      );
      setConfirmTarget(null);
    } finally {
      setResetting(false);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-[#0C4A6E]">{t('studentsDevice')}</h2>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      <form onSubmit={handleSearch} className="flex gap-2 max-w-lg">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#0284C7] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('searchStudents')}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#BAE6FD] bg-white text-sm"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold"
        >
          Search
        </button>
      </form>

      <div className="bg-white border border-[#BAE6FD] rounded-2xl shadow-sm overflow-x-auto">
        {loading ? (
          <div className="flex items-center justify-center py-12 text-[#0284C7] gap-2">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>{t('loading')}</span>
          </div>
        ) : students.length === 0 ? (
          <p className="text-sm text-[#475569] text-center py-10">{t('noData')}</p>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="bg-[#E0F2FE] text-[#0C4A6E]">
              <tr>
                <th className="px-4 py-3 font-semibold">Student</th>
                <th className="px-4 py-3 font-semibold">Email / Phone</th>
                <th className="px-4 py-3 font-semibold">Device Status</th>
                <th className="px-4 py-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E0F2FE]">
              {students.map((st) => (
                <tr key={st.id} className="hover:bg-[#F0F9FF]">
                  <td className="px-4 py-3 font-medium text-[#0F172A]">
                    {st.fullName || st.username}
                    <div className="text-xs font-mono text-[#0284C7]">{st.studentCode || st.id}</div>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#475569]">
                    <div>{st.email || '—'}</div>
                    <div>{st.phone || ''}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#E0F2FE] text-[#0369A1]">
                      {st.deviceBound || st.deviceId ? 'Bound' : 'Unbound'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => setConfirmTarget(st)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-semibold"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      {t('resetDevice')}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Confirmation Modal */}
      {confirmTarget && (
        <div className="fixed inset-0 bg-slate-900/40 z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl border border-[#BAE6FD] shadow-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#0C4A6E]">{t('confirmResetTitle')}</h3>
              <button onClick={() => setConfirmTarget(null)} className="text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-[#475569]">
              {t('confirmResetBody')}{' '}
              <strong className="text-[#0F172A]">
                {confirmTarget.fullName || confirmTarget.username}
              </strong>
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmTarget(null)}
                className="px-4 py-2 rounded-xl border border-[#BAE6FD] text-sm font-semibold text-[#475569]"
              >
                {t('cancel')}
              </button>
              <button
                type="button"
                disabled={resetting}
                onClick={handleConfirmReset}
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold inline-flex items-center gap-2"
              >
                {resetting && <Loader2 className="w-4 h-4 animate-spin" />}
                {t('resetDevice')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}