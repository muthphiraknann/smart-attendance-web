// OWNER: មុត ភិរ៉ាក់នាន់ ONLY — ហាម ម៉េងទី កែ ឬ លុប!
// Form 08 (A1) — System Telemetry (JVM/DB/Redis Ping)
// សូមសរសេរកូដពេញលេញចូលក្នុង File នេះ (យោងតាម WEB_APP_TEAM_GUIDE_STYLE9.pdf)
import { useEffect, useState } from 'react';
import { adminApi } from '../../services/adminApi';

// === Form 08 (A1): System Metrics ===
export function SystemMetricsPage() {
  const [m, setM] = useState(null);
  useEffect(() => {
    const load = () => adminApi.getMetrics().then((r) => setM(r.data));
    load();
    const t = setInterval(load, 10000);
    return () => clearInterval(t);
  }, []);
  if (!m) return <div className="p-6">កំពុងទាញទិន្នន័យប្រព័ន្ធ...</div>;
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {[
        ['ស្ថានភាព Server', m.status || 'UP'],
        ['PostgreSQL Ping', `${m.dbPingMs ?? '-'} ms`],
        ['Redis Ping', `${m.redisPingMs ?? '-'} ms`],
        ['អ្នកប្រើប្រាស់សរុប', m.totalUsers ?? 0],
        ['វគ្គវត្តមានសរុប', m.totalSessions ?? 0],
      ].map(([label, val], i) => (
        <div key={i} className="bg-white p-5 rounded-2xl border border-sky-200 shadow-sm">
          <div className="text-xs text-slate-500 font-semibold">{label}</div>
          <div className="text-2xl font-extrabold text-[#0284C7] mt-1">{val}</div>
        </div>
      ))}
    </div>
  );
}
