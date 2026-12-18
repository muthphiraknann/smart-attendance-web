// OWNER: មុត ភិរ៉ាក់នាន់ ONLY — ហាម ម៉េងទី កែ ឬ លុប!
// Form 09 (A2) — Admin User & Teacher Management
// សូមសរសេរកូដពេញលេញចូលក្នុង File នេះ (យោងតាម WEB_APP_TEAM_GUIDE_STYLE9.pdf)
import { useEffect, useState } from 'react';
import { adminApi } from '../../services/adminApi';

// === Form 09 (A2): Create Teacher / Admin User ===
export function AdminUsersPage() {
  const [roles, setRoles] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', password: '', roleId: 2, phone: '', employeeCode: '' });
  const [msg, setMsg] = useState('');
  useEffect(() => { adminApi.getRoles().then((r) => setRoles(r.data || [])); }, []);

  async function handleCreate(e) {
    e.preventDefault();
    try {
      await adminApi.createUser({ ...form, roleId: Number(form.roleId) });
      setMsg('បង្កើតគណនីជោគជ័យ!');
      setForm({ name: '', email: '', password: '', roleId: 2, phone: '', employeeCode: '' });
    } catch (err) { setMsg(err.message || 'បរាជ័យ'); }
  }

  return (
    <form onSubmit={handleCreate} className="bg-white p-6 rounded-2xl border border-sky-200 shadow-sm space-y-3 max-w-2xl">
      <h2 className="text-lg font-bold text-[#0C4A6E]">បង្កើតគណនីគ្រូ / Admin ថ្មី</h2>
      {msg && <div className="p-2.5 rounded-xl bg-sky-50 text-[#0369A1] text-sm font-semibold">{msg}</div>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input placeholder="ឈ្មោះពេញ" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="p-2.5 border border-sky-200 rounded-xl" />
        <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="p-2.5 border border-sky-200 rounded-xl" />
        <input type="password" placeholder="Password (>= 8 ខ្ទង់)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={8} className="p-2.5 border border-sky-200 rounded-xl" />
        <select value={form.roleId} onChange={(e) => setForm({ ...form, roleId: e.target.value })} className="p-2.5 border border-sky-200 rounded-xl">
          {roles.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
        </select>
        <input placeholder="លេខទូរស័ព្ទ" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="p-2.5 border border-sky-200 rounded-xl" />
        <input placeholder="Employee Code (EMP-001)" value={form.employeeCode} onChange={(e) => setForm({ ...form, employeeCode: e.target.value })} className="p-2.5 border border-sky-200 rounded-xl" />
      </div>
      <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#0284C7] text-white font-bold">+ បង្កើតគណនី</button>
    </form>
  );
}
