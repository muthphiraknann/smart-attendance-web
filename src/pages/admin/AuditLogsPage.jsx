// OWNER: មុត ភិរ៉ាក់នាន់ ONLY — ហាម ម៉េងទី កែ ឬ លុប!
// Form 12 (A5) — Immutable Audit Logs (Read-Only)
// សូមសរសេរកូដពេញលេញចូលក្នុង File នេះ (យោងតាម WEB_APP_TEAM_GUIDE_STYLE9.pdf)
import { useEffect, useState } from 'react';
import { adminApi } from '../../services/adminApi';

// === Form 12 (A5): Immutable Audit Logs (Read-Only) ===
export function AuditLogsPage() {
  const [logs, setLogs] = useState([]);
  useEffect(() => { adminApi.getAuditLogs().then((r) => setLogs(r.data || [])); }, []);
  return (
    <div className="bg-white p-6 rounded-2xl border border-sky-200 shadow-sm">
      <h2 className="text-lg font-bold text-[#0C4A6E] mb-3">កំណត់ត្រាសវនកម្មសន្តិសុខ (Immutable Audit Logs)</h2>
      <table className="w-full text-xs">
        <thead><tr className="bg-sky-50 text-left text-[#0C4A6E]"><th className="p-2">ពេលវេលា</th><th className="p-2">អ្នកប្រើ</th><th className="p-2">សកម្មភាព</th><th className="p-2">ព័ត៌មានលម្អិត</th><th className="p-2">ស្ថានភាព</th></tr></thead>
        <tbody>
          {logs.map((l) => (
            <tr key={l.id} className="border-t border-slate-100">
              <td className="p-2 font-mono">{l.timestamp}</td>
              <td className="p-2 font-semibold">{l.username}</td>
              <td className="p-2 font-bold text-[#0284C7]">{l.action}</td>
              <td className="p-2">{l.details}</td>
              <td className="p-2 font-bold">{l.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
