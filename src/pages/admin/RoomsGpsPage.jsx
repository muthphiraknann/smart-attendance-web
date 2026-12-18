// OWNER: មុត ភិរ៉ាក់នាន់ ONLY — ហាម ម៉េងទី កែ ឬ លុប!
// Form 11 (A4) — Rooms & GPS Geofence (TEST-HOME)
// សូមសរសេរកូដពេញលេញចូលក្នុង File នេះ (យោងតាម WEB_APP_TEAM_GUIDE_STYLE9.pdf)
import { useEffect, useState } from 'react';
import { adminApi } from '../../services/adminApi';

export default function RoomsGpsPage() {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({ roomCode: '', buildingName: '', floorNumber: 1, latitude: '', longitude: '', geofenceRadius: 40 });
  const [msg, setMsg] = useState('');

  async function load() {
    const res = await adminApi.getRooms();
    setRooms(res.data || []);
  }
  useEffect(() => { load(); }, []);

  function fillCurrentGps() {
    navigator.geolocation.getCurrentPosition((pos) => {
      setForm((f) => ({ ...f, latitude: pos.coords.latitude.toFixed(8), longitude: pos.coords.longitude.toFixed(8) }));
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await adminApi.createRoom({
        ...form,
        floorNumber: Number(form.floorNumber),
        latitude: Number(form.latitude),
        longitude: Number(form.longitude),
        geofenceRadius: Number(form.geofenceRadius),
      });
      setMsg('បង្កើតបន្ទប់ GPS ជោគជ័យ!');
      setForm({ roomCode: '', buildingName: '', floorNumber: 1, latitude: '', longitude: '', geofenceRadius: 40 });
      load();
    } catch (err) {
      setMsg(err.message || 'បង្កើតបន្ទប់បរាជ័យ');
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-sky-200 shadow-sm space-y-3">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-[#0C4A6E]">បង្កើតបន្ទប់រៀន &amp; GPS Geofence</h2>
          <button type="button" onClick={fillCurrentGps} className="px-3 py-1.5 rounded-xl bg-sky-100 text-[#0369A1] text-xs font-bold">📍 យកទីតាំង GPS បច្ចុប្បន្ន</button>
        </div>
        {msg && <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 text-sm font-semibold">{msg}</div>}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <input placeholder="លេខបន្ទប់ (B-302 / TEST-HOME)" value={form.roomCode} onChange={(e) => setForm({ ...form, roomCode: e.target.value })} required className="p-2.5 border border-sky-200 rounded-xl" />
          <input placeholder="ឈ្មោះអាគារ (Building B)" value={form.buildingName} onChange={(e) => setForm({ ...form, buildingName: e.target.value })} required className="p-2.5 border border-sky-200 rounded-xl" />
          <input type="number" placeholder="ជាន់ទី" value={form.floorNumber} onChange={(e) => setForm({ ...form, floorNumber: e.target.value })} required className="p-2.5 border border-sky-200 rounded-xl" />
          <input placeholder="Latitude (11.5563738)" value={form.latitude} onChange={(e) => setForm({ ...form, latitude: e.target.value })} required className="p-2.5 border border-sky-200 rounded-xl" />
          <input placeholder="Longitude (104.9282099)" value={form.longitude} onChange={(e) => setForm({ ...form, longitude: e.target.value })} required className="p-2.5 border border-sky-200 rounded-xl" />
          <input type="number" placeholder="Radius ម៉ែត្រ (5-1000)" value={form.geofenceRadius} onChange={(e) => setForm({ ...form, geofenceRadius: e.target.value })} required className="p-2.5 border border-sky-200 rounded-xl" />
        </div>
        <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#0284C7] text-white font-bold">+ រក្សាទុកបន្ទប់</button>
      </form>

      <div className="bg-white p-6 rounded-2xl border border-sky-200 shadow-sm">
        <table className="w-full text-sm">
          <thead><tr className="bg-sky-50 text-left text-[#0C4A6E]"><th className="p-2.5">បន្ទប់</th><th className="p-2.5">អាគារ</th><th className="p-2.5">GPS (Lat, Lon)</th><th className="p-2.5">Radius</th></tr></thead>
          <tbody>
            {rooms.map((r) => (
              <tr key={r.id} className="border-t border-slate-100">
                <td className="p-2.5 font-bold text-[#0284C7]">{r.roomCode}</td>
                <td className="p-2.5">{r.buildingName} (ជាន់ {r.floorNumber})</td>
                <td className="p-2.5 font-mono text-xs">{r.latitude}, {r.longitude}</td>
                <td className="p-2.5 font-bold">{r.geofenceRadius}m</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
