// OWNER: ស្រិល ម៉េងទី ONLY — ហាម ភិរ៉ាក់នាន់ កែ ឬ លុប!
// Form 03 & 04 (T2, T3) — My Classes & Create Class
// សូមសរសេរកូដពេញលេញចូលក្នុង File នេះ (យោងតាម WEB_APP_TEAM_GUIDE_STYLE9.pdf)
import React, { useEffect, useState } from 'react';
import {
  Plus,
  Copy,
  Check,
  Users,
  Power,
  X,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import {
  getMyClassesApi,
  createClassApi,
  toggleClassInviteApi,
  getClassStudentsApi,
} from '../../services/teacherApi';
import { useLang } from '../../i18n/LangContext';

export default function MyClassesPage() {
  const { t } = useLang();
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  // Create Class Modal (Form 04)
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ code: '', name: '', description: '', maxStudents: 40 });
  const [creating, setCreating] = useState(false);

  // View Students Modal (Form 03)
  const [studentsModal, setStudentsModal] = useState({ open: false, className: '', list: [], loading: false });

  const loadClasses = async () => {
    setLoading(true);
    try {
      const res = await getMyClassesApi();
      setClasses(res?.data || []);
    } catch (err) {
      setError(err?.message || 'Failed to load classes.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadClasses();
  }, []);

  const handleCopy = async (id, code) => {
    if (!code) return;
    await navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleToggleInvite = async (classId) => {
    setError('');
    try {
      await toggleClassInviteApi(classId);
      await loadClasses();
    } catch (err) {
      setError(err?.message || 'Failed to toggle invite code.');
    }
  };

  const handleViewStudents = async (cls) => {
    setStudentsModal({ open: true, className: cls.name || cls.className, list: [], loading: true });
    try {
      const res = await getClassStudentsApi(cls.id);
      setStudentsModal((prev) => ({ ...prev, list: res?.data || [], loading: false }));
    } catch (err) {
      setError(err?.message || 'Failed to load class students.');
      setStudentsModal((prev) => ({ ...prev, loading: false }));
    }
  };

  const handleCreateClass = async (e) => {
    e.preventDefault();
    setCreating(true);
    setError('');
    setSuccess('');
    try {
      const res = await createClassApi({
        classCode: form.code.trim(),
        name: form.name.trim(),
        description: form.description.trim(),
        maxStudents: Number(form.maxStudents),
      });
      const created = res?.data || {};
      setSuccess(
        `Class created! Invite Code: ${created.inviteCode || 'Generated'}`
      );
      setForm({ code: '', name: '', description: '', maxStudents: 40 });
      setShowCreate(false);
      await loadClasses();
    } catch (err) {
      setError(err?.message || 'Failed to create class.');
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-[#0C4A6E]">{t('myClasses')}</h2>
        <button
          onClick={() => setShowCreate(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold transition"
        >
          <Plus className="w-4 h-4" />
          <span>{t('createClass')}</span>
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          <AlertCircle className="w-4 h-4" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium">
          <CheckCircle2 className="w-4 h-4" />
          <span>{success}</span>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-16 text-[#0284C7] gap-2">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>{t('loading')}</span>
        </div>
      ) : classes.length === 0 ? (
        <div className="bg-white border border-[#BAE6FD] rounded-2xl p-10 text-center text-[#475569]">
          {t('noData')}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {classes.map((cls) => {
            const inviteEnabled = cls.inviteEnabled ?? cls.isInviteEnabled ?? true;
            const code = cls.inviteCode || '';
            return (
              <div
                key={cls.id}
                className="bg-white border border-[#BAE6FD] rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-[#E0F2FE] text-[#0369A1]">
                      {cls.classCode || cls.code}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        inviteEnabled ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {inviteEnabled ? 'Invite Active' : 'Invite Disabled'}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-[#0C4A6E] mt-2">
                    {cls.name || cls.className}
                  </h3>
                  <p className="text-xs text-[#475569] mt-1 line-clamp-2">
                    {cls.description || '—'}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-[#F0F9FF] border border-[#BAE6FD] flex items-center justify-between">
                  <div>
                    <div className="text-[11px] text-[#475569]">{t('inviteCode')}</div>
                    <div className="font-mono font-bold text-[#0C4A6E]">{code || '—'}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(cls.id, code)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#BAE6FD] text-xs font-semibold text-[#0284C7] hover:bg-[#E0F2FE]"
                  >
                    {copiedId === cls.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        {t('copied')}
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        {t('copyCode')}
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleInvite(cls.id)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-[#BAE6FD] text-xs font-semibold text-[#0369A1] hover:bg-[#E0F2FE]"
                  >
                    <Power className="w-3.5 h-3.5" />
                    {inviteEnabled ? t('disableInvite') : t('enableInvite')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleViewStudents(cls)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold"
                  >
                    <Users className="w-3.5 h-3.5" />
                    {t('viewStudents')}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create Class Modal (Form 04) */}
      {showCreate && (
        <div className="fixed inset-0 bg-slate-900/40 z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl border border-[#BAE6FD] shadow-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#0C4A6E]">{t('createClass')}</h3>
              <button onClick={() => setShowCreate(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateClass} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#0C4A6E] mb-1">{t('classCode')}</label>
                <input
                  required
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  placeholder="CS-401"
                  className="w-full px-3 py-2 rounded-xl border border-[#BAE6FD] text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0C4A6E] mb-1">{t('className')}</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Software Engineering"
                  className="w-full px-3 py-2 rounded-xl border border-[#BAE6FD] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0C4A6E] mb-1">{t('description')}</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#BAE6FD] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0C4A6E] mb-1">{t('maxStudents')}</label>
                <input
                  type="number"
                  min={1}
                  required
                  value={form.maxStudents}
                  onChange={(e) => setForm({ ...form, maxStudents: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#BAE6FD] text-sm"
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreate(false)}
                  className="px-4 py-2 rounded-xl border border-[#BAE6FD] text-sm font-semibold text-[#475569]"
                >
                  {t('cancel')}
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="px-4 py-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold inline-flex items-center gap-2"
                >
                  {creating && <Loader2 className="w-4 h-4 animate-spin" />}
                  {t('save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Students Modal */}
      {studentsModal.open && (
        <div className="fixed inset-0 bg-slate-900/40 z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-2xl border border-[#BAE6FD] shadow-xl p-6 max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#0C4A6E]">{studentsModal.className}</h3>
              <button
                onClick={() => setStudentsModal({ open: false, className: '', list: [], loading: false })}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-y-auto flex-1">
              {studentsModal.loading ? (
                <div className="py-10 flex justify-center text-[#0284C7]">
                  <Loader2 className="w-5 h-5 animate-spin" />
                </div>
              ) : studentsModal.list.length === 0 ? (
                <p className="text-sm text-[#475569] text-center py-8">{t('noData')}</p>
              ) : (
                <ul className="divide-y divide-[#E0F2FE]">
                  {studentsModal.list.map((st) => (
                    <li key={st.id} className="py-2.5 flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold text-[#0F172A]">
                          {st.fullName || st.username}
                        </div>
                        <div className="text-xs text-[#475569]">{st.email || st.studentCode}</div>
                      </div>
                      <span className="text-xs font-mono text-[#0284C7]">
                        {st.studentCode || st.id}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
