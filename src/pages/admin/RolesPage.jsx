// OWNER: មុត ភិរ៉ាក់នាន់ ONLY — ហាម ម៉េងទី កែ ឬ លុប!
// Form 10 (A3) — RBAC Role Management
// សូមសរសេរកូដពេញលេញចូលក្នុង File នេះ (យោងតាម WEB_APP_TEAM_GUIDE_STYLE9.pdf)
import { useEffect, useState } from 'react';
import { adminApi } from '../../services/adminApi';

export default function RolesPage() {
  const [roles, setRoles] = useState([]);
  const [form, setForm] = useState({ name: '', description: '' });
  const [msg, setMsg] = useState('');

  async function loadRoles() {
    const res = await adminApi.getRoles();
    setRoles(res.data || []);
  }
  useEffect(() => { loadRoles(); }, []);

  async function handleCreate(e) {
    e.preventDefault();
    try {
      await adminApi.createRole({
        name: form.name.trim().toUpperCase(),
        description: form.description.trim(),
      });
      setMsg('បង្កើតតួនាទី (Role) ថ្មីជោគជ័យ!');
      setForm({ name: '', description: '' });
      loadRoles();
    } catch (err) {
      setMsg(err.message || 'បង្កើត Role បរាជ័យ');
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleCreate} className="bg-white p-6 rounded-2xl border border-sky-200 shadow-sm space-y-3 max-w-2xl">
        <h2 className="text-lg font-bold text-[#0C4A6E]">គ្រប់គ្រងតួនាទី RBAC (បង្កើត Role ថ្មី)</h2>
        {msg && <div className="p-2.5 rounded-xl bg-sky-50 text-[#0369A1] text-sm font-semibold">{msg}</div>}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input placeholder="ឈ្មោះតួនាទី (ឧ. DEAN, STAFF)" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="p-2.5 border border-sky-200 rounded-xl" />
          <input placeholder="ការពិពណ៌នា (ឧ. ព្រឹទ្ធបុរសមហាវិទ្យាល័យ)" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required className="p-2.5 border border-sky-200 rounded-xl" />
        </div>
        <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#0284C7] text-white font-bold">+ បង្កើតតួនាទី</button>
      </form>

      <div className="bg-white p-6 rounded-2xl border border-sky-200 shadow-sm">
        <table className="w-full text-sm">
          <thead><tr className="bg-sky-50 text-left text-[#0C4A6E]"><th className="p-2.5">ID</th><th className="p-2.5">ឈ្មោះ Role</th><th className="p-2.5">ការពិពណ៌នា</th></tr></thead>
          <tbody>
            {roles.map((r) => (
              <tr key={r.id} className="border-t border-slate-100">
                <td className="p-2.5 font-mono">{r.id}</td>
                <td className="p-2.5 font-bold text-[#0284C7]">{r.name}</td>
                <td className="p-2.5">{r.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
