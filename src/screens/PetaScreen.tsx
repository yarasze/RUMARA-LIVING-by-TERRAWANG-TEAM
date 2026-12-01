import React, { useState } from 'react';
import { useRumara } from '../context/RumaraContext';
import { SensorId } from '../types/rumara';

export const PetaScreen: React.FC = () => {
  const {
    selectedSensorId,
    setSelectedSensorId,
    sensorDatabase,
    simulationScenario,
    applySimulationScenario,
    s03ValveClosed,
    closeEmergencyValveS03,
    showToast,
  } = useRumara();

  const [floor, setFloor] = useState<1 | 2>(1);
  const [showPipes, setShowPipes] = useState<boolean>(true);
  const [valveAnimating, setValveAnimating] = useState<boolean>(false);

  const selectedSensor = sensorDatabase[selectedSensorId];
  const isLeakAlert = simulationScenario === 'leak';

  const handleEmergencyCutoff = () => {
    setValveAnimating(true);
    setTimeout(() => {
      setValveAnimating(false);
      closeEmergencyValveS03();
    }, 650);
  };

  const handleCallTechnician = () => {
    showToast(
      'Menghubungkan Mitra Perpipaan Siaga RUMARA',
      'Area Bandung Timur · Estimasi kedatangan teknisi: 15 Menit',
      'info'
    );
  };

  const statusBadgeColors: Record<string, string> = {
    critical: 'bg-error-container text-on-error-container',
    warning: 'bg-[#fffbeb] text-[#b45309]',
    normal: 'bg-[#f0fdf4] text-tertiary',
    standby: 'bg-surface-container-high text-on-surface-variant',
  };

  const metricTextColors: Record<string, string> = {
    critical: 'text-error',
    warning: 'text-[#b45309]',
    normal: 'text-tertiary',
    standby: 'text-on-surface-variant',
  };

  const iconBgColors: Record<string, string> = {
    critical: 'bg-error text-on-error',
    warning: 'bg-[#f59e0b] text-white',
    normal: 'bg-primary-container text-on-primary',
    standby: 'bg-surface-container-highest text-on-surface',
  };

  return (
    <div className="flex flex-col w-full gap-4">
      {/* Sub-Bar: Judul Halaman & Realtime Sync Badges */}
      <section className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col min-w-0">
            <span className="text-[11px] font-semibold text-primary uppercase tracking-wider">
              Pemantauan Geospasial
            </span>
            <h1 className="text-[20px] sm:text-[24px] font-bold text-on-surface tracking-tight truncate">
              Denah &amp; Integritas Struktur Air
            </h1>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant flex-shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-tertiary-container animate-pulse" />
            <span className="text-[11px] font-semibold">Sinkron 2.4s</span>
          </div>
        </div>

        {/* Alert Chip Header */}
        <div className="flex items-center gap-2 flex-wrap pt-0.5">
          {isLeakAlert ? (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-error-container text-on-error-container">
              <span className="w-2 h-2 rounded-full bg-error animate-ping" />
              <span className="text-[11px] font-semibold">1 Peringatan Kebocoran Aktif</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f0fdf4] text-tertiary">
              <span className="w-2 h-2 rounded-full bg-tertiary" />
              <span className="text-[11px] font-semibold">Struktur Pipa Terkendali</span>
            </div>
          )}
          <span className="text-[11px] text-on-surface-variant">
            Lantai {floor} • {floor === 1 ? 'Zona Servis & Utama' : 'Zona Toren & Kamar Atas'}
          </span>
        </div>
      </section>

      {/* Kontrol Lantai & Layer Pipa */}
      <section className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center bg-surface-container rounded-lg p-1">
          <button
            type="button"
            onClick={() => setFloor(1)}
            className={`px-3.5 py-1.5 rounded text-[12px] font-semibold transition-all flex items-center gap-1 cursor-pointer min-h-[36px] ${
              floor === 1
                ? 'bg-primary-container text-on-primary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">domain</span>
            <span>Lantai 1{floor === 1 ? ' (Aktif)' : ''}</span>
          </button>
          <button
            type="button"
            onClick={() => setFloor(2)}
            className={`px-3.5 py-1.5 rounded text-[12px] font-semibold transition-all flex items-center gap-1 cursor-pointer min-h-[36px] ${
              floor === 2
                ? 'bg-primary-container text-on-primary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">apartment</span>
            <span>Lantai 2{floor === 2 ? ' (Aktif)' : ''}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowPipes((v) => !v)}
          className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-[11px] font-semibold transition-colors cursor-pointer min-h-[36px] ${
            showPipes
              ? 'bg-surface-container-low text-primary'
              : 'bg-surface-container text-on-surface-variant'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]">water_voc</span>
          <span>Jalur Pipa: {showPipes ? 'On' : 'Off'}</span>
        </button>
      </section>

      {/* Banner Peringatan Kritis Kebocoran */}
      {isLeakAlert && (
        <section>
          <div className="p-4 rounded-xl bg-error-container text-on-error-container shadow-md flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-error text-on-error flex items-center justify-center flex-shrink-0 shadow-sm animate-pulse">
                <span className="material-symbols-outlined text-[24px]">crisis_alert</span>
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] bg-error text-on-error px-2 py-0.5 rounded-full uppercase font-bold">
                    Prioritas 1
                  </span>
                  <span className="text-[11px] font-semibold opacity-90">
                    Sensor S03 · 10:41 WIB
                  </span>
                </div>
                <h2 className="text-[17px] leading-snug font-bold mt-1 text-on-error-container">
                  KEBOCORAN AIR TERDETEKSI – TINDAKAN SEGERA DIPERLUKAN
                </h2>
                <p className="text-[13px] mt-1 opacity-95 leading-relaxed">
                  Semburan dan genangan air terdeteksi pada sambungan pipa Area Cuci (Lt. 1).
                  Tekanan drop drastis ke <strong>0.8 Bar</strong> dengan laju aliran liar{' '}
                  <strong>4.2 L/menit</strong>. Solenoid otomatis menutup aliran untuk mencegah
                  banjir.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={handleEmergencyCutoff}
                className="w-full py-2.5 px-4 rounded-lg bg-error hover:bg-error/90 text-on-error text-[13px] font-bold flex items-center justify-center gap-2 shadow-sm active:scale-[0.99] transition-transform min-h-[44px] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">valve</span>
                <span>
                  {valveAnimating
                    ? 'Mengunci Katup... Berhasil!'
                    : s03ValveClosed
                      ? 'Katup S03 Terkunci Aman (Isolasi)'
                      : 'Kunci Katup Isolasi S03'}
                </span>
              </button>
              <button
                type="button"
                onClick={handleCallTechnician}
                className="w-full py-2.5 px-4 rounded-lg bg-surface-container-lowest text-error text-[12px] font-bold flex items-center justify-center gap-2 shadow-sm hover:bg-surface-container-low transition-colors min-h-[44px] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">support_agent</span>
                <span>Panggil Teknisi Mitra Siaga Terdekat</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Main Split Grid: Blueprint SVG + Node Inspection Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Visualisasi Denah Interaktif (Blueprint Architecture SVG) */}
        <section className="lg:col-span-6 bg-surface-container-lowest rounded-xl p-4 shadow-sm flex flex-col gap-3 relative overflow-hidden">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-container" />
              <span className="text-[14px] text-on-surface font-bold">
                Blueprint Arsitektur Air 2D
              </span>
            </div>
            <span className="text-[11px] text-on-surface-variant font-mono bg-surface-container-high px-2 py-0.5 rounded">
              SKALA 1:50 · FL-0{floor}
            </span>
          </div>

          <div className="relative w-full aspect-[4/4.2] bg-surface-container-low rounded-lg p-2.5 flex items-center justify-center overflow-hidden select-none">
            {floor === 1 ? (
              <svg
                className="w-full h-full"
                fill="none"
                viewBox="0 0 360 380"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <pattern height="20" id="gridLt1" patternUnits="userSpaceOnUse" width="20">
                    <path
                      d="M 20 0 L 0 0 0 20"
                      fill="none"
                      stroke="#dee0ff"
                      strokeDasharray="2,2"
                      strokeWidth="0.6"
                    />
                  </pattern>
                </defs>
                <rect fill="url(#gridLt1)" height="380" rx="8" width="360" />
                <rect
                  fill="#ffffff"
                  fillOpacity="0.8"
                  height="340"
                  rx="4"
                  stroke="#13193b"
                  strokeWidth="4"
                  width="320"
                  x="20"
                  y="20"
                />
                {/* Ruang Tamu */}
                <rect
                  fill="#f4f2ff"
                  fillOpacity="0.4"
                  height="160"
                  stroke="#737785"
                  strokeWidth="2.5"
                  width="180"
                  x="20"
                  y="200"
                />
                <text
                  className="text-[11px] font-bold"
                  fill="#434653"
                  x="35"
                  y="230"
                >
                  RUANG TAMU
                </text>
                <text className="text-[9px]" fill="#737785" x="35" y="245">
                  Zona Bebas Basah
                </text>

                {/* Dapur Bersih */}
                <rect
                  fill="#ececff"
                  fillOpacity="0.3"
                  height="180"
                  stroke="#737785"
                  strokeWidth="2.5"
                  width="180"
                  x="20"
                  y="20"
                />
                <text className="text-[11px] font-bold" fill="#434653" x="35" y="48">
                  DAPUR BERSIH
                </text>
                <text className="text-[9px]" fill="#737785" x="35" y="62">
                  Sink &amp; Reverse Osmosis
                </text>

                {/* KM Mandi Utama */}
                <rect
                  fill="#dee0ff"
                  fillOpacity="0.45"
                  height="140"
                  stroke="#737785"
                  strokeWidth="2.5"
                  width="140"
                  x="200"
                  y="20"
                />
                <text className="text-[11px] font-bold" fill="#434653" x="215" y="48">
                  KM MANDI UTAMA
                </text>
                <text className="text-[9px]" fill="#737785" x="215" y="62">
                  Water Heater &amp; Closet
                </text>

                {/* Kamar Tidur 1 */}
                <rect
                  fill="#f4f2ff"
                  fillOpacity="0.4"
                  height="110"
                  stroke="#737785"
                  strokeWidth="2.5"
                  width="140"
                  x="200"
                  y="160"
                />
                <text className="text-[11px] font-bold" fill="#434653" x="215" y="185">
                  KAMAR TIDUR 1
                </text>

                {/* Area Cuci */}
                <rect
                  fill={isLeakAlert ? '#ffdad6' : '#f0fdf4'}
                  fillOpacity="0.5"
                  height="90"
                  stroke={isLeakAlert ? '#ba1a1a' : '#006c2d'}
                  strokeDasharray={isLeakAlert ? '4,2' : undefined}
                  strokeWidth="2.5"
                  width="140"
                  x="200"
                  y="270"
                />
                <text
                  className="text-[11px] font-bold"
                  fill={isLeakAlert ? '#93000a' : '#005120'}
                  x="215"
                  y="295"
                >
                  AREA CUCI / JEMUR
                </text>
                <text
                  className="text-[9px] font-semibold"
                  fill={isLeakAlert ? '#ba1a1a' : '#006c2d'}
                  x="215"
                  y="308"
                >
                  Mesin Cuci &amp; Keran Taman
                </text>

                {/* Jalur Pipa */}
                {showPipes && (
                  <>
                    <path
                      d="M 110 360 L 110 210 L 110 110 L 110 85 L 140 85"
                      stroke="#1456c8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="3.5"
                    />
                    <path
                      d="M 110 110 L 250 110 L 250 85"
                      stroke="#1456c8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="3"
                    />
                    <path
                      d="M 250 110 L 250 240 L 270 240 L 270 315"
                      stroke={isLeakAlert ? '#ba1a1a' : '#1456c8'}
                      strokeDasharray={isLeakAlert ? '6,4' : undefined}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="3.5"
                    />
                  </>
                )}

                {isLeakAlert && (
                  <ellipse cx="270" cy="320" fill="#ba1a1a" fillOpacity="0.18" rx="35" ry="18">
                    <animate
                      attributeName="rx"
                      dur="2s"
                      repeatCount="indefinite"
                      values="32;38;32"
                    />
                  </ellipse>
                )}

                {/* S04 Meteran */}
                <g className="cursor-pointer" onClick={() => setSelectedSensorId('S04')}>
                  <circle
                    cx="110"
                    cy="345"
                    fill="#ffffff"
                    r="14"
                    stroke={selectedSensorId === 'S04' ? '#1456c8' : '#737785'}
                    strokeWidth={selectedSensorId === 'S04' ? '2.5' : '1.5'}
                  />
                  <circle cx="110" cy="345" fill="#f59e0b" r="8" />
                  <text className="text-[8px] font-bold" fill="#ffffff" textAnchor="middle" x="110" y="348">
                    S4
                  </text>
                  <rect fill="#13193b" fillOpacity="0.85" height="14" rx="3" width="70" x="75" y="320" />
                  <text className="text-[8px] font-bold" fill="#ffffff" textAnchor="middle" x="110" y="330">
                    S04 · 1.8 Bar
                  </text>
                </g>

                {/* S01 Dapur */}
                <g className="cursor-pointer" onClick={() => setSelectedSensorId('S01')}>
                  <circle
                    cx="140"
                    cy="85"
                    fill="#ffffff"
                    r="14"
                    stroke={selectedSensorId === 'S01' ? '#1456c8' : '#737785'}
                    strokeWidth={selectedSensorId === 'S01' ? '2.5' : '1.5'}
                  />
                  <circle cx="140" cy="85" fill="#006c2d" r="8" />
                  <text className="text-[8px] font-bold" fill="#ffffff" textAnchor="middle" x="140" y="88">
                    S1
                  </text>
                  <rect fill="#13193b" fillOpacity="0.85" height="14" rx="3" width="54" x="113" y="60" />
                  <text className="text-[8px] font-bold" fill="#ffffff" textAnchor="middle" x="140" y="70">
                    S01 · Aman
                  </text>
                </g>

                {/* S02 KM Mandi */}
                <g className="cursor-pointer" onClick={() => setSelectedSensorId('S02')}>
                  <circle
                    cx="250"
                    cy="85"
                    fill="#ffffff"
                    r="14"
                    stroke={selectedSensorId === 'S02' ? '#1456c8' : '#737785'}
                    strokeWidth={selectedSensorId === 'S02' ? '2.5' : '1.5'}
                  />
                  <circle cx="250" cy="85" fill="#006c2d" r="8" />
                  <text className="text-[8px] font-bold" fill="#ffffff" textAnchor="middle" x="250" y="88">
                    S2
                  </text>
                  <rect fill="#13193b" fillOpacity="0.85" height="14" rx="3" width="54" x="223" y="60" />
                  <text className="text-[8px] font-bold" fill="#ffffff" textAnchor="middle" x="250" y="70">
                    S02 · 2.1 B
                  </text>
                </g>

                {/* S05 Kamar Tidur */}
                <g className="cursor-pointer" onClick={() => setSelectedSensorId('S05')}>
                  <circle
                    cx="270"
                    cy="210"
                    fill="#ffffff"
                    r="11"
                    stroke={selectedSensorId === 'S05' ? '#1456c8' : '#c3c6d6'}
                    strokeWidth="2"
                  />
                  <circle cx="270" cy="210" fill="#737785" r="6" />
                  <text className="text-[7px] font-bold" fill="#ffffff" textAnchor="middle" x="270" y="213">
                    S5
                  </text>
                </g>

                {/* S03 Area Cuci */}
                <g className="cursor-pointer" onClick={() => setSelectedSensorId('S03')}>
                  {isLeakAlert && (
                    <circle cx="270" cy="320" fill="#ba1a1a" fillOpacity="0.3" r="24">
                      <animate attributeName="r" dur="1.5s" repeatCount="indefinite" values="16;28;16" />
                      <animate
                        attributeName="fill-opacity"
                        dur="1.5s"
                        repeatCount="indefinite"
                        values="0.4;0.05;0.4"
                      />
                    </circle>
                  )}
                  <circle
                    cx="270"
                    cy="320"
                    fill="#ffffff"
                    r="16"
                    stroke={isLeakAlert ? '#ba1a1a' : '#006c2d'}
                    strokeWidth="2.5"
                  />
                  <circle cx="270" cy="320" fill={isLeakAlert ? '#ba1a1a' : '#006c2d'} r="9" />
                  <text className="text-[9px] font-extrabold" fill="#ffffff" textAnchor="middle" x="270" y="323">
                    S3
                  </text>
                  <g transform="translate(206, 336)">
                    <rect
                      fill={isLeakAlert ? '#ba1a1a' : '#006c2d'}
                      height="20"
                      rx="10"
                      width="126"
                    />
                    <text
                      className="text-[8.5px] font-bold tracking-wide"
                      fill="#ffffff"
                      textAnchor="middle"
                      x="63"
                      y="13"
                    >
                      {isLeakAlert ? 'S03 - BOCOR 4.2L/m' : 'S03 - NORMAL AMAN'}
                    </text>
                  </g>
                </g>
              </svg>
            ) : (
              /* Lantai 2 Blueprint */
              <svg
                className="w-full h-full"
                fill="none"
                viewBox="0 0 360 380"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <pattern height="20" id="gridLt2" patternUnits="userSpaceOnUse" width="20">
                    <path
                      d="M 20 0 L 0 0 0 20"
                      fill="none"
                      stroke="#dee0ff"
                      strokeDasharray="2,2"
                      strokeWidth="0.6"
                    />
                  </pattern>
                </defs>
                <rect fill="url(#gridLt2)" height="380" rx="8" width="360" />
                <rect
                  fill="#ffffff"
                  fillOpacity="0.85"
                  height="340"
                  rx="4"
                  stroke="#13193b"
                  strokeWidth="4"
                  width="320"
                  x="20"
                  y="20"
                />
                {/* Ruang Keluarga Lt.2 */}
                <rect
                  fill="#f4f2ff"
                  fillOpacity="0.5"
                  height="200"
                  stroke="#737785"
                  strokeWidth="2.5"
                  width="180"
                  x="20"
                  y="160"
                />
                <text className="text-[11px] font-bold" fill="#434653" x="35" y="190">
                  RUANG KELUARGA LT. 2
                </text>
                <text className="text-[9px]" fill="#737785" x="35" y="205">
                  Riser Pipa Vertikal
                </text>

                {/* Roof Tank / Toren */}
                <rect
                  fill="#dae2ff"
                  fillOpacity="0.6"
                  height="140"
                  stroke="#1456c8"
                  strokeWidth="2.5"
                  width="180"
                  x="20"
                  y="20"
                />
                <text className="text-[11px] font-bold" fill="#003f9e" x="35" y="48">
                  DAK TOREN &amp; FILTRASI
                </text>
                <text className="text-[9px]" fill="#1456c8" x="35" y="62">
                  Toren 1000L · Probe W-02
                </text>

                {/* KM Mandi Lt 2 */}
                <rect
                  fill="#dee0ff"
                  fillOpacity="0.5"
                  height="140"
                  stroke="#737785"
                  strokeWidth="2.5"
                  width="140"
                  x="200"
                  y="20"
                />
                <text className="text-[11px] font-bold" fill="#434653" x="215" y="48">
                  KM MANDI LT. 2
                </text>
                <text className="text-[9px]" fill="#737785" x="215" y="62">
                  Exhaust &amp; Shower
                </text>

                {/* Kamar Tidur 2 */}
                <rect
                  fill="#f4f2ff"
                  fillOpacity="0.4"
                  height="200"
                  stroke="#737785"
                  strokeWidth="2.5"
                  width="140"
                  x="200"
                  y="160"
                />
                <text className="text-[11px] font-bold" fill="#434653" x="215" y="190">
                  KAMAR TIDUR 2
                </text>
                <text className="text-[9px]" fill="#737785" x="215" y="205">
                  Mikroklimat Terkontrol
                </text>

                {showPipes && (
                  <>
                    <path
                      d="M 110 340 L 110 95 L 265 95"
                      stroke="#1456c8"
                      strokeLinecap="round"
                      strokeWidth="3.5"
                    />
                    <rect
                      fill="#1456c8"
                      fillOpacity="0.2"
                      height="36"
                      rx="6"
                      stroke="#1456c8"
                      strokeWidth="2"
                      width="64"
                      x="78"
                      y="76"
                    />
                    <text className="text-[9px] font-bold" fill="#003f9e" textAnchor="middle" x="110" y="98">
                      TOREN 78%
                    </text>
                  </>
                )}

                {/* S05 Node Lt 2 */}
                <g className="cursor-pointer" onClick={() => setSelectedSensorId('S05')}>
                  <circle cx="265" cy="95" fill="#ffffff" r="15" stroke="#1456c8" strokeWidth="2.5" />
                  <circle cx="265" cy="95" fill="#006c2d" r="9" />
                  <text className="text-[8.5px] font-bold" fill="#ffffff" textAnchor="middle" x="265" y="98">
                    S5
                  </text>
                  <rect fill="#13193b" fillOpacity="0.85" height="16" rx="4" width="84" x="223" y="114" />
                  <text className="text-[8px] font-bold" fill="#ffffff" textAnchor="middle" x="265" y="125">
                    S05 · Riser 1.9 Bar
                  </text>
                </g>
              </svg>
            )}

            {/* Mini Compass */}
            <div className="absolute top-4 right-4 bg-surface-container-lowest/85 backdrop-blur-sm p-1.5 rounded-lg flex flex-col items-center shadow-sm">
              <span className="text-[9px] font-bold text-primary">U</span>
              <span className="material-symbols-outlined text-[14px] text-primary -mt-1">north</span>
            </div>
          </div>

          {/* Quick Sensor Pill Selector */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
            {(['S03', 'S04', 'S01', 'S02', 'S05'] as SensorId[]).map((id) => {
              const node = sensorDatabase[id];
              const active = selectedSensorId === id;
              const dotColor =
                id === 'S03' && isLeakAlert
                  ? 'bg-white animate-ping'
                  : node.severity === 'warning'
                    ? 'bg-[#f59e0b]'
                    : node.severity === 'standby'
                      ? 'bg-outline'
                      : 'bg-tertiary';
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedSensorId(id)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-semibold flex items-center gap-1.5 flex-shrink-0 transition-all cursor-pointer ${
                    id === 'S03' && isLeakAlert
                      ? 'bg-error text-on-error shadow-sm'
                      : active
                        ? 'bg-primary-container text-on-primary shadow-sm'
                        : 'bg-surface-container hover:bg-surface-container-high text-on-surface'
                  } ${active ? 'ring-2 ring-primary-container ring-offset-1' : ''}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
                  <span>{node.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Right Column: Panel Inspeksi Node Sensor Terpilih + Ringkasan */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <section className="bg-surface-container-lowest rounded-xl p-4 shadow-md flex flex-col gap-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shadow-sm ${
                    iconBgColors[selectedSensor.severity]
                  }`}
                >
                  <span className="material-symbols-outlined text-[24px]">
                    {selectedSensor.iconName}
                  </span>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[18px] text-on-surface font-bold">
                      {selectedSensor.title}
                    </span>
                    <span
                      className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${
                        statusBadgeColors[selectedSensor.severity]
                      }`}
                    >
                      {selectedSensor.id === 'S03' && !isLeakAlert
                        ? 'Normal Aman'
                        : selectedSensor.status}
                    </span>
                  </div>
                  <span className="text-[13px] text-on-surface-variant">
                    {selectedSensor.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Metrik Real-time Triplet Cards */}
            <div className="grid grid-cols-3 gap-2 pt-1 tabular-nums">
              <div className="p-2.5 rounded-lg bg-surface-container flex flex-col">
                <span className="text-[11px] text-on-surface-variant">Tekanan</span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span
                    className={`text-[20px] font-extrabold ${
                      metricTextColors[selectedSensor.severity]
                    }`}
                  >
                    {selectedSensor.id === 'S03' && !isLeakAlert ? '2.1' : selectedSensor.pressure}
                  </span>
                  <span className="text-[11px] text-on-surface-variant">Bar</span>
                </div>
                <span
                  className={`text-[10px] font-semibold mt-1 ${
                    metricTextColors[selectedSensor.severity]
                  }`}
                >
                  {selectedSensor.id === 'S03' && !isLeakAlert
                    ? 'Stabil'
                    : selectedSensor.pressureSub}
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-surface-container flex flex-col">
                <span className="text-[11px] text-on-surface-variant">Laju Aliran</span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span
                    className={`text-[20px] font-extrabold ${
                      metricTextColors[selectedSensor.severity]
                    }`}
                  >
                    {selectedSensor.id === 'S03' && !isLeakAlert ? '0.0' : selectedSensor.flow}
                  </span>
                  <span className="text-[11px] text-on-surface-variant">L/m</span>
                </div>
                <span
                  className={`text-[10px] font-semibold mt-1 ${
                    metricTextColors[selectedSensor.severity]
                  }`}
                >
                  {selectedSensor.id === 'S03' && !isLeakAlert ? 'Aman' : selectedSensor.flowSub}
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-surface-container flex flex-col">
                <span className="text-[11px] text-on-surface-variant">Resistansi Air</span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-[20px] text-on-surface font-extrabold">
                    {selectedSensor.id === 'S03' && !isLeakAlert ? '8.5k' : selectedSensor.water}
                  </span>
                  <span className="text-[11px] text-on-surface-variant">Ω</span>
                </div>
                <span
                  className={`text-[10px] font-semibold mt-1 ${
                    selectedSensor.id === 'S03' && isLeakAlert ? 'text-error' : 'text-tertiary'
                  }`}
                >
                  {selectedSensor.id === 'S03' && !isLeakAlert ? 'Kering' : selectedSensor.waterSub}
                </span>
              </div>
            </div>

            {/* Solenoid Status */}
            <div className="p-3 rounded-lg bg-surface-container-low flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-tertiary">
                    check_circle
                  </span>
                  <span className="text-[12px] text-on-surface font-semibold">
                    Status Solenoid Valve:
                  </span>
                </div>
                <span className="text-[11px] px-2 py-0.5 rounded-full font-bold bg-tertiary-fixed text-on-tertiary-fixed">
                  {selectedSensor.solenoid}
                </span>
              </div>
              <p className="text-[13px] text-on-surface-variant">
                Mikrokontroler ESP32 memutus relai katup utama cabang S03 dalam tempo 0.35 detik
                sejak lonjakan debit anomali terkonfirmasi.
              </p>
            </div>

            {/* Emergency 3-Step */}
            <div className="flex flex-col gap-1.5 pt-1">
              <span className="text-[12px] text-on-surface font-bold">
                Rekomendasi Penanganan Cepat:
              </span>
              {[
                'Pastikan keran manual cabang belakang mesin cuci telah diputar searah jarum jam.',
                'Periksa retakan konektor sambungan selang inlet PVC elastis.',
                'Lakukan reset sistem proteksi via aplikasi setelah perbaikan fisik selesai.',
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary-container text-on-primary text-[11px] font-bold flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-[13px] text-on-surface-variant">{step}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Grid Ringkasan Tekanan & Kondisi Pipa */}
          <section className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-[16px] text-on-surface font-bold">
                Ringkasan Zona Perpipaan
              </span>
              <span className="text-[11px] text-primary font-semibold">4 Sensor Aktif</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 tabular-nums">
              <button
                type="button"
                onClick={() => setSelectedSensorId('S04')}
                className="p-3 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow transition-shadow cursor-pointer flex flex-col justify-between text-left"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-on-surface-variant font-medium">
                    Tekanan Utama (S04)
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#f59e0b]" />
                </div>
                <div className="my-1.5 flex items-baseline gap-1">
                  <span className="text-[24px] text-on-surface font-extrabold">1.8</span>
                  <span className="text-[11px] text-on-surface-variant">Bar</span>
                </div>
                <span className="text-[10px] text-[#b45309] bg-[#fffbeb] px-2 py-0.5 rounded w-max font-semibold">
                  Fluktuatif PDAM
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedSensorId('S01')}
                className="p-3 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow transition-shadow cursor-pointer flex flex-col justify-between text-left"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-on-surface-variant font-medium">
                    Dapur Bersih (S01)
                  </span>
                  <span className="w-2 h-2 rounded-full bg-tertiary-container" />
                </div>
                <div className="my-1.5 flex items-baseline gap-1">
                  <span className="text-[24px] text-tertiary font-extrabold">0.0</span>
                  <span className="text-[11px] text-on-surface-variant">L/m</span>
                </div>
                <span className="text-[10px] text-tertiary bg-[#f0fdf4] px-2 py-0.5 rounded w-max font-semibold">
                  Kering 100% (Aman)
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedSensorId('S02')}
                className="p-3 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow transition-shadow cursor-pointer flex flex-col justify-between text-left"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-on-surface-variant font-medium">
                    Kamar Mandi (S02)
                  </span>
                  <span className="w-2 h-2 rounded-full bg-tertiary-container" />
                </div>
                <div className="my-1.5 flex items-baseline gap-1">
                  <span className="text-[24px] text-on-surface font-extrabold">2.1</span>
                  <span className="text-[11px] text-on-surface-variant">Bar</span>
                </div>
                <span className="text-[10px] text-tertiary bg-[#f0fdf4] px-2 py-0.5 rounded w-max font-semibold">
                  Jalur Pipa Stabil
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedSensorId('S03')}
                className={`p-3 rounded-xl shadow-sm cursor-pointer flex flex-col justify-between text-left ${
                  isLeakAlert
                    ? 'bg-error-container text-on-error-container'
                    : 'bg-surface-container-lowest text-on-surface'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold opacity-90">Area Cuci (S03)</span>
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      isLeakAlert ? 'bg-error animate-ping' : 'bg-tertiary-container'
                    }`}
                  />
                </div>
                <div className="my-1.5 flex items-baseline gap-1">
                  <span
                    className={`text-[24px] font-extrabold ${
                      isLeakAlert ? 'text-error' : 'text-tertiary'
                    }`}
                  >
                    {isLeakAlert ? '4.2' : '0.0'}
                  </span>
                  <span className="text-[11px]">L/m</span>
                </div>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded w-max font-bold ${
                    isLeakAlert ? 'text-on-error bg-error' : 'text-tertiary bg-[#f0fdf4]'
                  }`}
                >
                  {isLeakAlert ? 'Genangan Aktif' : 'Kering & Aman'}
                </span>
              </button>
            </div>
          </section>
        </div>
      </div>

      {/* Mode Simulasi Uji Purwarupa IoT RUMARA */}
      <section>
        <div className="p-4 rounded-xl bg-surface-container flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-[20px]">science</span>
              <span className="text-[14px] text-on-surface font-bold">
                Simulasi Uji Purwarupa IoT
              </span>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed font-bold">
              R&amp;D WIDYATAMA
            </span>
          </div>
          <p className="text-[13px] text-on-surface-variant">
            Tekan tombol skenario di bawah untuk menguji respons antarmuka pemetaan hidrologis dan
            mekanisme solenoid otomatis:
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
            <button
              type="button"
              onClick={() => applySimulationScenario('normal')}
              className={`py-2.5 px-3 rounded-lg text-[11px] text-center shadow-sm font-semibold cursor-pointer min-h-[42px] transition-colors ${
                simulationScenario === 'normal'
                  ? 'bg-tertiary-container text-on-tertiary'
                  : 'bg-surface-container-lowest hover:bg-surface-container-high text-on-surface'
              }`}
            >
              Semua Normal
            </button>
            <button
              type="button"
              onClick={() => applySimulationScenario('warning')}
              className={`py-2.5 px-3 rounded-lg text-[11px] text-center shadow-sm font-semibold cursor-pointer min-h-[42px] transition-colors ${
                simulationScenario === 'warning'
                  ? 'bg-[#f59e0b] text-white'
                  : 'bg-surface-container-lowest hover:bg-surface-container-high text-[#b45309]'
              }`}
            >
              Peringatan (S04)
            </button>
            <button
              type="button"
              onClick={() => applySimulationScenario('leak')}
              className={`py-2.5 px-3 rounded-lg text-[11px] text-center shadow-sm font-semibold cursor-pointer min-h-[42px] transition-colors ${
                simulationScenario === 'leak'
                  ? 'bg-error text-on-error'
                  : 'bg-surface-container-lowest hover:bg-error-container text-error'
              }`}
            >
              Kebocoran S03 (Aktif)
            </button>
            <button
              type="button"
              onClick={() => applySimulationScenario('disconnect')}
              className={`py-2.5 px-3 rounded-lg text-[11px] text-center shadow-sm font-semibold cursor-pointer min-h-[42px] transition-colors ${
                simulationScenario === 'disconnect'
                  ? 'bg-inverse-surface text-inverse-on-surface'
                  : 'bg-surface-container-lowest hover:bg-surface-container-high text-on-surface-variant'
              }`}
            >
              Sensor Terputus (S05)
            </button>
          </div>
          <div className="flex items-center gap-2 pt-1 opacity-80">
            <span className="material-symbols-outlined text-[15px] text-secondary">verified</span>
            <span className="text-[10px] text-on-surface-variant">
              Simulasi interaktif pengujian prototipe IoT ESP32 RUMARA LIVING · Widyatama University
              TerraWang Team.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
