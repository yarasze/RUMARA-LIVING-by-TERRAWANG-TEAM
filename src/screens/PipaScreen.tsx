import React, { useState, useRef } from 'react';
import { useRumara } from '../context/RumaraContext';

const PIPE_LOGS = [
  {
    channel: 'S03',
    time: 'Hari Ini, 10:42 WIB',
    timeClass: 'text-error font-bold',
    badge: 'Perlu Perbaikan',
    badgeClass: 'bg-error-container text-on-error-container',
    title: 'Sensor S03 Area Cuci (Drop ke 0.8 Bar)',
    desc: 'Penurunan drastis tekanan terdeteksi. Solenoid Valve otomatis memutus pasokan air (Cutoff: 1.8 detik).',
  },
  {
    channel: 'S01',
    time: 'Kemarin, 14:15 WIB',
    timeClass: 'text-on-surface-variant font-medium',
    badge: 'Normal Kembali',
    badgeClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
    title: 'Sensor S01 Dapur Bersih (Water Hammer)',
    desc: 'Lonjakan tekanan sementara akibat penutupan kran sink mendadak. Katup tetap terbuka aman.',
  },
  {
    channel: 'S04',
    time: '3 Hari Lalu, 09:30 WIB',
    timeClass: 'text-on-surface-variant font-medium',
    badge: 'Sangat Baik',
    badgeClass: 'bg-surface-container-highest text-on-surface',
    title: 'Sensor S04 Meteran Induk (Uji Integritas)',
    desc: 'Pemeriksaan rutinitas mingguan katup otomatis. Siklus buka-tutup katup bekerja 100% prima.',
  },
  {
    channel: 'S02',
    time: '12 Okt 2025, 02:10 WIB',
    timeClass: 'text-on-surface-variant font-medium',
    badge: 'Selesai Ditangani',
    badgeClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
    title: 'Sensor S02 Kloset KM Lt.1',
    desc: 'Mikro-kebocoran akibat pelampung tangki kloset tidak rapat. Notifikasi WhatsApp terkirim ke penghuni.',
  },
];

export const PipaScreen: React.FC = () => {
  const { simulationScenario, s03ValveClosed, setSelectedSensorId, setActiveTab, showToast } =
    useRumara();
  const [pingStatus, setPingStatus] = useState<'idle' | 'pinging' | 'ok'>('idle');
  const [refreshingTopo, setRefreshingTopo] = useState<boolean>(false);
  const [channelFilter, setChannelFilter] = useState<string>('ALL');
  const s03SectionRef = useRef<HTMLDivElement>(null);

  const isLeak = simulationScenario === 'leak';

  const handlePingDiagnostic = () => {
    setPingStatus('pinging');
    setTimeout(() => {
      setPingStatus('ok');
      showToast('Diagnostik MQTT Selesai', 'Solenoid S03 merespons dalam 24 ms (OK)', 'success');
    }, 1100);
  };

  const handleRefreshTopology = () => {
    setRefreshingTopo(true);
    setTimeout(() => {
      setRefreshingTopo(false);
      showToast('Topologi Jalur Pipa Diperbarui', 'Sinkronisasi 5 node hidrolik sukses', 'info');
    }, 600);
  };

  const filteredLogs =
    channelFilter === 'ALL'
      ? PIPE_LOGS
      : PIPE_LOGS.filter((item) => item.channel === channelFilter);

  return (
    <div className="flex flex-col w-full gap-4">
      {/* 1. Header & Tagline */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-container/10 text-primary-container">
            <span className="material-symbols-outlined text-[14px]">water_damage</span>
            <span className="text-[11px] uppercase tracking-wider font-bold">
              HYDRAULIC TELEMETRY
            </span>
          </div>
          <div
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full ${
              isLeak
                ? 'bg-error-container/60 text-on-error-container'
                : 'bg-[#f0fdf4] text-tertiary'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isLeak ? 'bg-error animate-ping' : 'bg-tertiary'
              }`}
            />
            <span className="text-[11px] font-bold tracking-tight">
              {isLeak ? '1 Insiden Aktif' : '0 Insiden Aktif'}
            </span>
          </div>
        </div>

        <div>
          <h1 className="text-[22px] sm:text-[24px] font-extrabold text-on-surface tracking-tight">
            Deteksi Kebocoran Pipa
          </h1>
          <p className="text-[13px] text-on-surface-variant mt-0.5 leading-snug">
            Pemantauan tekanan hidrolik &amp; integritas jalur perpipaan hunian.
          </p>
        </div>

        {/* Metrik Ringkas */}
        <div className="grid grid-cols-2 gap-2.5 mt-1 tabular-nums">
          <div className="bg-surface-container-lowest rounded-xl p-3 shadow-[0_4px_20px_-2px_rgba(20,26,60,0.05)] flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary-container/10 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-primary-container text-[22px]">
                water_drop
              </span>
            </div>
            <div className="min-w-0">
              <span className="text-[11px] text-on-surface-variant block truncate">
                Kebocoran Hari Ini
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-[20px] font-extrabold text-on-surface leading-tight">
                  {isLeak ? '12.5' : '0.0'}
                </span>
                <span className="text-[11px] text-on-surface-variant">Liter</span>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-xl p-3 shadow-[0_4px_20px_-2px_rgba(20,26,60,0.05)] flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-tertiary-container/10 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-tertiary text-[22px]">verified</span>
            </div>
            <div className="min-w-0">
              <span className="text-[11px] text-on-surface-variant block truncate">
                Integritas Jaringan
              </span>
              <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                <span className="text-[18px] font-extrabold text-on-surface leading-tight">
                  {isLeak ? '4/5' : '5/5'}
                </span>
                <span className="px-1.5 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold">
                  {isLeak ? '80% Aman' : '100% Aman'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Banner Peringatan Darurat Kritis */}
      {isLeak && (
        <div className="bg-error-container/40 rounded-xl p-4 shadow-sm relative overflow-hidden flex flex-col gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-error text-on-error flex items-center justify-center shrink-0 shadow-md">
              <span className="material-symbols-outlined text-[24px]">crisis_alert</span>
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-[11px] font-bold text-on-error-container uppercase tracking-wide block">
                PERINGATAN: KEBOCORAN PIPA TERDETEKSI
              </span>
              <div className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[11px] font-bold">
                <span className="material-symbols-outlined text-[13px]">shield</span>
                <span>
                  {s03ValveClosed ? 'Solenoid Safe Mode Aktif' : 'Katup Siap Diisolasi'}
                </span>
              </div>
              <p className="text-[13px] text-on-error-container mt-1.5 leading-relaxed">
                Solenoid Valve <strong>S03</strong> otomatis memutus aliran dalam{' '}
                <strong>1.8 detik</strong> di Area Cuci. Pipa induk utama aman terkendali.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => s03SectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full py-2.5 px-4 rounded-lg bg-error text-on-error text-[12px] font-bold flex items-center justify-center gap-2 shadow-md hover:opacity-95 active:scale-[0.99] transition-transform min-h-[44px] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">emergency_home</span>
            <span>Periksa Node S03 Sekarang</span>
          </button>
        </div>
      )}

      {/* Desktop 2-Col: Skematik Jaringan Pipa + Panel Status S03 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* 3. Skematik Jaringan Pipa Mobile (Topology Vector) */}
        <div className="lg:col-span-6 bg-inverse-surface rounded-2xl p-4 text-inverse-on-surface shadow-xl flex flex-col gap-3 relative">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-secondary-fixed text-[18px]">
                  account_tree
                </span>
                <span className="text-[12px] font-bold text-surface-container-lowest">
                  Skematik Jalur Pipa 2 Lantai
                </span>
              </div>
              <span className="text-[11px] text-surface-variant/80 block mt-0.5">
                Debit Induk: <strong className="text-surface-container-lowest">1.2 L/menit</strong>
              </span>
            </div>
            <button
              type="button"
              onClick={handleRefreshTopology}
              title="Muat ulang topologi"
              className="w-9 h-9 rounded-lg bg-inverse-on-surface/10 hover:bg-inverse-on-surface/20 flex items-center justify-center text-inverse-on-surface transition-colors cursor-pointer"
            >
              <span
                className={`material-symbols-outlined text-[18px] ${
                  refreshingTopo ? 'animate-spin' : ''
                }`}
              >
                refresh
              </span>
            </button>
          </div>

          <div className="w-full bg-surface-container-lowest/5 rounded-xl p-3 flex flex-col items-center">
            <svg className="w-full max-w-[360px] h-auto overflow-visible" viewBox="0 0 340 210">
              <defs>
                <linearGradient id="pipeFlow" x1="0%" x2="0%" y1="100%" y2="0%">
                  <stop offset="0%" stopColor="#1456c8" />
                  <stop offset="100%" stopColor="#712ae2" />
                </linearGradient>
              </defs>
              <line
                opacity="0.3"
                stroke="#dee0ff"
                strokeDasharray="3,3"
                strokeWidth="1"
                x1="20"
                x2="320"
                y1="90"
                y2="90"
              />
              <text fill="#dee0ff" fontSize="8" opacity="0.7" x="24" y="84">
                LANTAI 2
              </text>
              <text fill="#dee0ff" fontSize="8" opacity="0.7" x="24" y="104">
                LANTAI 1
              </text>

              <path
                d="M 30 185 L 80 185 L 80 150"
                fill="none"
                stroke="#1456c8"
                strokeLinecap="round"
                strokeWidth="3"
              />
              <text fill="#dee0ff" fontSize="7.5" x="30" y="198">
                PDAM Induk
              </text>

              <g
                className="cursor-pointer"
                onClick={() => {
                  setSelectedSensorId('S04');
                  setActiveTab('peta');
                }}
              >
                <circle cx="80" cy="150" fill="#1456c8" r="7" />
                <circle cx="80" cy="150" fill="#ffffff" r="3" />
                <text fill="#ffffff" fontSize="8" fontWeight="700" x="92" y="153">
                  S04
                </text>
              </g>

              <path
                d="M 80 150 L 80 40 L 140 40"
                fill="none"
                stroke="url(#pipeFlow)"
                strokeLinecap="round"
                strokeWidth="3"
              />
              <rect
                fill="#1456c8"
                fillOpacity="0.3"
                height="30"
                rx="4"
                stroke="#b2c5ff"
                strokeWidth="1.5"
                width="44"
                x="140"
                y="24"
              />
              <text fill="#ffffff" fontSize="8" fontWeight="600" x="144" y="42">
                Tank 800L
              </text>

              <path
                d="M 184 40 L 260 40 L 260 65"
                fill="none"
                stroke="#1456c8"
                strokeLinecap="round"
                strokeWidth="2.5"
              />
              <circle cx="260" cy="65" fill="#006c2d" r="6" />
              <text fill="#7ffc97" fontSize="8" fontWeight="700" x="272" y="68">
                S05 KM Lt.2
              </text>
              <circle cx="260" cy="65" fill="#ffffff" r="2.5" />

              <path d="M 80 150 L 170 150" fill="none" stroke="#1456c8" strokeWidth="3" />
              <circle cx="140" cy="150" fill="#006c2d" r="6" />
              <text fill="#7ffc97" fontSize="8" fontWeight="700" x="130" y="168">
                S01 Dapur
              </text>
              <circle cx="205" cy="150" fill="#006c2d" r="6" />
              <text fill="#7ffc97" fontSize="8" fontWeight="700" x="195" y="168">
                S02 KM Lt.1
              </text>
              <path d="M 170 150 L 220 150" fill="none" stroke="#1456c8" strokeWidth="2.5" />

              <path
                d="M 220 150 L 275 150 L 275 125"
                fill="none"
                stroke={isLeak ? '#ba1a1a' : '#006c2d'}
                strokeDasharray={isLeak ? '4,2' : undefined}
                strokeWidth="2.5"
              />
              {isLeak && (
                <circle
                  className="animate-ping"
                  cx="275"
                  cy="125"
                  fill="#ba1a1a"
                  fillOpacity="0.3"
                  r="10"
                />
              )}
              <circle cx="275" cy="125" fill={isLeak ? '#ba1a1a' : '#006c2d'} r="8" />
              {isLeak ? (
                <>
                  <line stroke="#ffffff" strokeLinecap="round" strokeWidth="2" x1="271" x2="279" y1="121" y2="129" />
                  <line stroke="#ffffff" strokeLinecap="round" strokeWidth="2" x1="279" x2="271" y1="121" y2="129" />
                </>
              ) : (
                <circle cx="275" cy="125" fill="#ffffff" r="3" />
              )}

              <rect
                fill={isLeak ? '#ba1a1a' : '#006c2d'}
                height="18"
                rx="3"
                width="84"
                x="233"
                y="98"
              />
              <text fill="#ffffff" fontSize="7.5" fontWeight="700" x="238" y="110">
                {isLeak ? 'S03: Bocor 4.2L/m' : 'S03: Aman 0.0L/m'}
              </text>
            </svg>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] text-surface-variant">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-fixed-dim" />
              <span>Tekanan Normal (Biru)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-error" />
              <span>Anomali Kebocoran (Merah)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-tertiary-fixed-dim" />
              <span>Katup Terbuka (Open)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-error flex items-center justify-center text-[7px] text-on-error font-bold">
                ✕
              </span>
              <span>Katup Terputus (Cutoff)</span>
            </div>
          </div>
        </div>

        {/* 4. Panel Status Sensor S03 Terpilih */}
        <div
          ref={s03SectionRef}
          className="lg:col-span-6 bg-surface-container-lowest rounded-2xl p-4 shadow-[0_4px_20px_-2px_rgba(20,26,60,0.06)] flex flex-col gap-3.5 scroll-mt-24"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-1.5">
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    isLeak ? 'text-error' : 'text-tertiary'
                  }`}
                >
                  {isLeak ? 'warning' : 'check_circle'}
                </span>
                <span className="text-[14px] font-bold text-on-surface">
                  Sensor S03 - Area Cuci
                </span>
              </div>
              <p className="text-[12px] text-on-surface-variant mt-0.5">
                Pipa PVC AW ¾″ di balik dinding kran mesin cuci (Lt.1)
              </p>
            </div>
            <span
              className={`px-2 py-1 rounded text-[11px] font-bold shrink-0 ${
                s03ValveClosed
                  ? 'bg-error-container text-on-error-container'
                  : 'bg-[#f0fdf4] text-tertiary'
              }`}
            >
              {s03ValveClosed ? 'OFFLINE (ISOLASI)' : 'ONLINE (AMAN)'}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 tabular-nums">
            <div className="bg-surface-container-low rounded-xl p-2.5 flex flex-col">
              <span className="text-[10px] text-on-surface-variant">Tekanan Pipa</span>
              <span
                className={`text-[17px] font-extrabold mt-0.5 ${
                  isLeak ? 'text-error' : 'text-tertiary'
                }`}
              >
                {isLeak ? '0.8 Bar' : '2.1 Bar'}
              </span>
              <span
                className={`text-[10px] font-semibold ${
                  isLeak ? 'text-error' : 'text-tertiary'
                }`}
              >
                {isLeak ? '-64% Drop' : 'Stabil'}
              </span>
            </div>
            <div className="bg-surface-container-low rounded-xl p-2.5 flex flex-col">
              <span className="text-[10px] text-on-surface-variant">Debit Semburan</span>
              <span className="text-[17px] font-extrabold text-on-surface mt-0.5">
                {isLeak ? '4.2 L/m' : '0.0 L/m'}
              </span>
              <span
                className={`text-[10px] font-semibold ${
                  isLeak ? 'text-error' : 'text-tertiary'
                }`}
              >
                {isLeak ? 'Anomali Tinggi' : 'Normal'}
              </span>
            </div>
            <div className="bg-surface-container-low rounded-xl p-2.5 flex flex-col">
              <span className="text-[10px] text-on-surface-variant">Sensor Basah</span>
              <span className="text-[17px] font-extrabold text-secondary mt-0.5">
                {isLeak ? '92%' : '14%'}
              </span>
              <span className="text-[10px] text-secondary font-semibold">
                {isLeak ? 'Dinding Lembap' : 'Kering'}
              </span>
            </div>
          </div>

          {/* Mini Chart Sparkline Tekanan */}
          <div className="bg-surface-container-low/60 rounded-xl p-3 flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-on-surface-variant font-medium">
                Grafik Tekanan (10 Menit Terakhir)
              </span>
              <span className="font-bold text-error">Anjlok @ 10:42 WIB</span>
            </div>
            <div className="w-full h-12 flex items-center">
              <svg className="w-full h-12 overflow-visible" viewBox="0 0 300 48">
                <defs>
                  <linearGradient id="dropGradientPipa" x1="0%" x2="0%" y1="0%" y2="100%">
                    <stop offset="0%" stopColor="#ba1a1a" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#ba1a1a" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M 0 10 L 40 10 L 80 12 L 120 10 L 160 11 L 180 10 L 200 42 L 240 40 L 300 41 L 300 48 L 0 48 Z"
                  fill="url(#dropGradientPipa)"
                />
                <path
                  d="M 0 10 L 40 10 L 80 12 L 120 10 L 160 11 L 180 10 L 200 42 L 240 40 L 300 41"
                  fill="none"
                  stroke="#ba1a1a"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                />
                <circle cx="200" cy="42" fill="#ba1a1a" r="4" />
                <circle cx="200" cy="42" fill="#ba1a1a" fillOpacity="0.3" r="7" />
              </svg>
            </div>
            <div className="flex justify-between text-[10px] text-on-surface-variant tabular-nums">
              <span>10:35 WIB (2.2 Bar)</span>
              <span>10:42 WIB (Drop)</span>
              <span>10:45 WIB (0.8 Bar)</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-1">
            <button
              type="button"
              onClick={() =>
                showToast(
                  'Tiket Teknisi Widyatama Care Dibuat',
                  'Kontak darurat +62 812-3456-7890 dihubungi · Estimasi 15 mnt',
                  'info'
                )
              }
              className="w-full py-2.5 px-4 rounded-xl bg-secondary-container text-on-secondary-container text-[12px] font-bold flex items-center justify-center gap-2 shadow-sm hover:opacity-95 active:scale-[0.99] transition-transform min-h-[44px] cursor-pointer"
            >
              <span className="material-symbols-outlined text-[19px]">home_repair_service</span>
              <span>Panggil Teknisi Widyatama Care</span>
            </button>
            <button
              type="button"
              onClick={handlePingDiagnostic}
              className="w-full py-2.5 px-4 rounded-xl bg-surface-container-high text-primary text-[12px] font-bold flex items-center justify-center gap-2 hover:bg-surface-container-highest active:scale-[0.99] transition-all min-h-[44px] cursor-pointer"
            >
              <span
                className={`material-symbols-outlined text-[19px] ${
                  pingStatus === 'pinging' ? 'animate-spin' : ''
                }`}
              >
                {pingStatus === 'pinging'
                  ? 'sync'
                  : pingStatus === 'ok'
                    ? 'check_circle'
                    : 'network_ping'}
              </span>
              <span>
                {pingStatus === 'pinging'
                  ? 'Memeriksa MQTT Bus...'
                  : pingStatus === 'ok'
                    ? 'Solenoid Responding OK (24 ms)'
                    : 'Uji Diagnostik Ulang Sensor (Ping MQTT)'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 5. Status Node Jalur Lainnya */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] font-bold text-on-surface">Status Node Jalur Lainnya</h2>
          <span className="text-[11px] text-on-surface-variant">4 Jalur Aktif</span>
        </div>
        <div className="flex lg:grid lg:grid-cols-4 gap-2.5 overflow-x-auto no-scrollbar pb-1 tabular-nums">
          {[
            { id: 'S01' as const, name: 'S01 Dapur', status: 'Normal', pressure: '2.2 Bar', flow: 'Flow 0.0 L/m', dot: 'bg-tertiary', statusCls: 'text-tertiary' },
            { id: 'S02' as const, name: 'S02 KM Lt.1', status: 'Normal', pressure: '2.1 Bar', flow: 'Flow 0.0 L/m', dot: 'bg-tertiary', statusCls: 'text-tertiary' },
            { id: 'S05' as const, name: 'S05 Riser Lt.2', status: 'Siaga Tekanan', pressure: '1.9 Bar', flow: 'Flow 0.0 L/m', dot: 'bg-tertiary', statusCls: 'text-on-surface-variant' },
            { id: 'S04' as const, name: 'S04 Induk', status: 'Aktif Memasok', pressure: '2.4 Bar', flow: 'Flow 1.2 L/m', dot: 'bg-primary-container', statusCls: 'text-primary-container' },
          ].map((node) => (
            <button
              key={node.id}
              type="button"
              onClick={() => {
                setSelectedSensorId(node.id);
                setActiveTab('peta');
              }}
              className="min-w-[145px] lg:min-w-0 bg-surface-container-lowest rounded-xl p-3 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between shrink-0 text-left cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-on-surface">{node.name}</span>
                  <span className={`w-2 h-2 rounded-full ${node.dot}`} />
                </div>
                <span className={`text-[10px] font-semibold ${node.statusCls}`}>
                  {node.status}
                </span>
              </div>
              <div className="mt-3">
                <div className="text-[16px] font-extrabold text-on-surface leading-tight">
                  {node.pressure}
                </div>
                <span className="text-[11px] text-on-surface-variant">{node.flow}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 6 & 7 Split on Desktop: Riwayat Log + 4 Langkah Aman */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* 6. Riwayat Deteksi & Log Pemeliharaan Pipa */}
        <div className="lg:col-span-7 bg-surface-container-lowest rounded-2xl p-4 shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-primary text-[20px]">
                history_toggle_off
              </span>
              <h2 className="text-[16px] font-bold text-on-surface">Riwayat &amp; Log Jalur</h2>
            </div>
            <div className="flex items-center gap-1">
              {['ALL', 'S03', 'S01', 'S04'].map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setChannelFilter(ch)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer transition-colors ${
                    channelFilter === ch
                      ? 'bg-primary-container text-on-primary'
                      : 'bg-surface-container-high text-on-surface hover:bg-surface-container-highest'
                  }`}
                >
                  {ch === 'ALL' ? 'Semua Saluran' : ch}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            {filteredLogs.map((log) => (
              <div
                key={log.title}
                className="bg-surface-container-low/70 rounded-xl p-3 flex flex-col gap-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[11px] ${log.timeClass}`}>{log.time}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${log.badgeClass}`}>
                    {log.badge}
                  </span>
                </div>
                <div className="text-[12px] font-bold text-on-surface">{log.title}</div>
                <p className="text-[12px] text-on-surface-variant leading-snug">{log.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 7. 4 Langkah Aman Saat Pipa Bocor */}
        <div className="lg:col-span-5 bg-surface-container-lowest rounded-2xl p-4 shadow-sm flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary-container/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-[19px]">
                health_and_safety
              </span>
            </div>
            <div>
              <h2 className="text-[16px] font-bold text-on-surface">
                4 Langkah Aman Saat Pipa Bocor
              </h2>
              <span className="text-[11px] text-on-surface-variant">
                Protokol penanganan cepat penghuni rumah
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 pt-1">
            {[
              {
                title: 'Aliran Otomatis Mati:',
                desc: 'Solenoid valve cerdas telah memutus pasokan air pada titik kebocoran guna mencegah banjir.',
              },
              {
                title: 'Jauhi Area Listrik:',
                desc: 'Hindari mencolokkan soket atau saklar kabel yang basah di sekitar dinding atau lantai area cuci.',
              },
              {
                title: 'Kuras Tekanan Sisa:',
                desc: 'Buka kran terdekat dari titik bocor selama 5 detik untuk membuang akumulasi tekanan sisa di pipa.',
              },
              {
                title: 'Hubungi Teknisi Resmi:',
                desc: 'Manfaatkan tombol bantuan teknisi Widyatama Care di atas untuk penggantian sambungan pipa bocor.',
              },
            ].map((step, i) => (
              <div key={step.title} className="bg-surface-container-low p-3 rounded-xl flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-bold text-[11px] shrink-0">
                  {i + 1}
                </div>
                <div className="text-[13px] leading-snug text-on-surface">
                  <strong>{step.title}</strong> {step.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
