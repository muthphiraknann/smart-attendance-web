// OWNER: ស្រិល ម៉េងទី ONLY — ហាម ភិរ៉ាក់នាន់ កែ ឬ លុប!
// Form 05 (T4) — Open Session, Rolling QR & Live Roster
// សូមសរសេរកូដពេញលេញចូលក្នុង File នេះ (យោងតាម WEB_APP_TEAM_GUIDE_STYLE9.pdf)
import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, Square, Play, Loader2, AlertCircle, RefreshCw } from 'lucide-react';
import {
  getMyClassesApi,
  getRoomsApi,
  createSessionApi,
  getProjectorQrApi,
  getLiveRosterApi,
  closeSessionApi,
} from '../../services/teacherApi';
import { useLang } from '../../i18n/LangContext';

export default function ProjectorQrPage() {
  const { t } = useLang();
  const containerRef = useRef(null);

  const [classes, setClasses] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedRoom, setSelectedRoom] = useState('');

  const [sessionId, setSessionId] = useState(null);
  const [qrData, setQrData] = useState(null);
  const [countdown, setCountdown] = useState(0);
  const [liveRoster, setLiveRoster] = useState([]);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadOptions = async () => {
      try {
        const [cRes, rRes] = await Promise.all([getMyClassesApi(), getRoomsApi()]);
        setClasses(cRes?.data || []);
        setRooms(rRes?.data || []);
      } catch (err) {
        setError(err?.message || 'Failed to load classes or rooms.');
      }
    };
    loadOptions();
  }, []);

  const fetchQr = async (sid) => {
    try {
      const res = await getProjectorQrApi(sid);
      const data = res?.data || res;
      setQrData(data);
      const ttl = Number(data?.expiresInSeconds ?? data?.ttlSeconds ?? 15);
      setCountdown(ttl > 0 ? ttl : 15);
    } catch (err) {
      setError(err?.message || 'Failed to refresh QR code.');
    }
  };

  const fetchRoster = async (sid) => {
    try {
      const res = await getLiveRosterApi(sid);
      setLiveRoster(res?.data || []);
    } catch {
      // silent retry on 3s polling
    }
  };

  // Auto-refresh QR based on countdown
  useEffect(() => {
    if (!sessionId) return;
    if (countdown <= 0) {
      fetchQr(sessionId);
      return;
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [sessionId, countdown]);

  // Poll live attendance roster every 3 seconds
  useEffect(() => {
    if (!sessionId) return;
    fetchRoster(sessionId);
    const interval = setInterval(() => fetchRoster(sessionId), 3000);
    return () => clearInterval(interval);
  }, [sessionId]);

  const handleStartSession = async (e) => {
    e.preventDefault();
    if (!selectedClass || !selectedRoom) return;
    setLoading(true);
    setError('');
    try {
      const res = await createSessionApi({
        classId: Number(selectedClass),
        roomId: Number(selectedRoom),
      });
      const sid = res?.data?.id || res?.data?.sessionId;
      setSessionId(sid);
      await fetchQr(sid);
    } catch (err) {
      setError(err?.message || 'Failed to create attendance session.');
    } finally {
      setLoading(false);
    }
  };

  const handleCloseSession = async () => {
    if (!sessionId) return;
    try {
      await closeSessionApi(sessionId);
      setSessionId(null);
      setQrData(null);
      setLiveRoster([]);
    } catch (err) {
      setError(err?.message || 'Failed to close session.');
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div ref={containerRef} className={`space-y-6 ${isFullscreen ? 'bg-[#F0F9FF] p-6 overflow-y-auto' : ''}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-[#0C4A6E]">{t('projectorQr')}</h2>
        {sessionId && (
          <div className="flex items-center gap-2">
            <button
              onClick={toggleFullscreen}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#BAE6FD] bg-white text-sm font-semibold text-[#0369A1] hover:bg-[#E0F2FE]"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              {isFullscreen ? t('exitFullscreen') : t('fullscreen')}
            </button>
            <button
              onClick={handleCloseSession}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold"
            >
              <Square className="w-4 h-4" />
              {t('closeSession')}
            </button>
          </div>
        )}
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          <AlertCircle className="w-4 h-4" />
          <span>{error}</span>
        </div>
      )}

      {!sessionId ? (
        <form
          onSubmit={handleStartSession}
          className="bg-white border border-[#BAE6FD] rounded-2xl p-6 max-w-xl space-y-4 shadow-sm"
        >
          <div>
            <label className="block text-sm font-semibold text-[#0C4A6E] mb-1.5">
              {t('selectClass')}
            </label>
            <select
              required
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-[#BAE6FD] text-sm"
            >
              <option value="">-- {t('selectClass')} --</option>
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.classCode || c.code} — {c.name || c.className}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#0C4A6E] mb-1.5">
              {t('selectRoom')}
            </label>
            <select
              required
              value={selectedRoom}
              onChange={(e) => setSelectedRoom(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-[#BAE6FD] text-sm"
            >
              <option value="">-- {t('selectRoom')} --</option>
              {rooms.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.roomCode || r.code} — {r.building}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
            {t('startSession')}
          </button>
        </form>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-[#BAE6FD] rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-sm">
            {qrData?.qrImageBase64 || qrData?.qrCodeImage ? (
              <img
                src={qrData.qrImageBase64 || qrData.qrCodeImage}
                alt="Projector QR"
                className="w-72 h-72 object-contain border border-[#BAE6FD] rounded-xl p-2 bg-white"
              />
            ) : (
              <div className="w-72 h-72 rounded-xl border-2 border-dashed border-[#0284C7] flex flex-col items-center justify-center p-4 bg-[#F0F9FF]">
                <span className="text-xs text-[#0369A1] mb-2">Rolling Nonce Token</span>
                <code className="text-xs break-all font-mono text-[#0C4A6E]">
                  {qrData?.nonce || qrData?.qrPayload || 'Generating...'}
                </code>
              </div>
            )}

            <div className="mt-4 flex items-center gap-2 text-sm font-bold text-[#0C4A6E]">
              <RefreshCw className="w-4 h-4 text-[#0284C7]" />
              <span>Refreshing in {countdown}s</span>
            </div>
          </div>

          <div className="bg-white border border-[#BAE6FD] rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-[#0C4A6E]">{t('liveRoster')}</h3>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                {liveRoster.length} Checked In
              </span>
            </div>

            {liveRoster.length === 0 ? (
              <p className="text-sm text-[#475569] py-8 text-center">{t('noData')}</p>
            ) : (
              <ul className="divide-y divide-[#E0F2FE] max-h-80 overflow-y-auto">
                {liveRoster.map((row, idx) => (
                  <li key={row.id || idx} className="py-2.5 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold text-[#0F172A]">
                        {row.studentName || row.fullName}
                      </div>
                      <div className="text-xs text-[#475569]">
                        {row.verifiedAt || row.checkInTime || ''}
                      </div>
                    </div>
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                      {row.status || 'PRESENT'}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}