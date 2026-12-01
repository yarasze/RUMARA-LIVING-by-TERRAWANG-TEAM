import React, { useState } from 'react';

type QualityMetricTab = 'ph' | 'tds' | 'turb' | 'temp';

interface ChartDataset {
  label: string;
  unit: string;
  safeRange: string;
  maxLabel: string;
  minLabel: string;
  color: string;
  points: Array<{ time: string; value: string; status: string; x: number; y: number }>;
  path: string;
  area: string;
}

const CHART_DATASETS: Record<QualityMetricTab, ChartDataset> = {
  ph: {
    label: 'pH Air',
    unit: 'pH',
    safeRange: 'Batas Aman: 6.5 - 8.5 pH',
    maxLabel: 'Batas Maks 8.5',
    minLabel: 'Batas Min 6.5',
    color: '#1456c8',
    points: [
      { time: '00:00', value: 'pH 7.10', status: 'Normal', x: 0, y: 92 },
      { time: '04:00', value: 'pH 7.12', status: 'Normal', x: 80, y: 95 },
      { time: '08:00', value: 'pH 7.15', status: 'Normal', x: 160, y: 82 },
      { time: '12:00', value: 'pH 7.18', status: 'Normal', x: 240, y: 86 },
      { time: '16:00', value: 'pH 7.22', status: 'Normal', x: 320, y: 78 },
      { time: 'Sekarang', value: 'pH 7.20', status: 'Normal', x: 400, y: 80 },
    ],
    path: 'M 0,92 Q 40,88 80,95 T 160,82 T 240,86 T 320,78 T 400,80',
    area: 'M 0,92 Q 40,88 80,95 T 160,82 T 240,86 T 320,78 T 400,80 L 400,160 L 0,160 Z',
  },
  tds: {
    label: 'TDS (ppm)',
    unit: 'ppm',
    safeRange: 'Batas Aman: < 300 ppm',
    maxLabel: 'Batas Maks 300 ppm',
    minLabel: 'Ideal < 150 ppm',
    color: '#712ae2',
    points: [
      { time: '00:00', value: '136 ppm', status: 'Ideal', x: 0, y: 98 },
      { time: '04:00', value: '138 ppm', status: 'Ideal', x: 80, y: 94 },
      { time: '08:00', value: '142 ppm', status: 'Ideal', x: 160, y: 86 },
      { time: '12:00', value: '148 ppm', status: 'Ideal', x: 240, y: 76 },
      { time: '16:00', value: '144 ppm', status: 'Ideal', x: 320, y: 82 },
      { time: 'Sekarang', value: '145 ppm', status: 'Ideal', x: 400, y: 80 },
    ],
    path: 'M 0,98 Q 40,96 80,94 T 160,86 T 240,76 T 320,82 T 400,80',
    area: 'M 0,98 Q 40,96 80,94 T 160,86 T 240,76 T 320,82 T 400,80 L 400,160 L 0,160 Z',
  },
  turb: {
    label: 'Kekeruhan',
    unit: 'NTU',
    safeRange: 'Batas Aman: < 5.0 NTU',
    maxLabel: 'Batas Maks 5.0 NTU',
    minLabel: 'Jernih < 2.0 NTU',
    color: '#006c2d',
    points: [
      { time: '00:00', value: '1.5 NTU', status: 'Jernih', x: 0, y: 108 },
      { time: '04:00', value: '1.5 NTU', status: 'Jernih', x: 80, y: 106 },
      { time: '08:00', value: '1.7 NTU', status: 'Jernih', x: 160, y: 96 },
      { time: '12:00', value: '1.9 NTU', status: 'Jernih', x: 240, y: 88 },
      { time: '16:00', value: '1.7 NTU', status: 'Jernih', x: 320, y: 96 },
      { time: 'Sekarang', value: '1.8 NTU', status: 'Jernih', x: 400, y: 92 },
    ],
    path: 'M 0,108 Q 40,107 80,106 T 160,96 T 240,88 T 320,96 T 400,92',
    area: 'M 0,108 Q 40,107 80,106 T 160,96 T 240,88 T 320,96 T 400,92 L 400,160 L 0,160 Z',
  },
  temp: {
    label: 'Suhu (°C)',
    unit: '°C',
    safeRange: 'Zona Nyaman: 20 - 30 °C',
    maxLabel: 'Batas Hangat 30°C',
    minLabel: 'Batas Sejuk 20°C',
    color: '#c2410c',
    points: [
      { time: '00:00', value: '25.0°C', status: 'Sejuk', x: 0, y: 104 },
      { time: '04:00', value: '25.2°C', status: 'Sejuk', x: 80, y: 100 },
      { time: '08:00', value: '26.0°C', status: 'Sejuk', x: 160, y: 88 },
      { time: '12:00', value: '27.2°C', status: 'Nyaman', x: 240, y: 72 },
      { time: '16:00', value: '26.8°C', status: 'Nyaman', x: 320, y: 78 },
      { time: 'Sekarang', value: '26.4°C', status: 'Sejuk', x: 400, y: 84 },
    ],
    path: 'M 0,104 Q 40,102 80,100 T 160,88 T 240,72 T 320,78 T 400,84',
    area: 'M 0,104 Q 40,102 80,100 T 160,88 T 240,72 T 320,78 T 400,84 L 400,160 L 0,160 Z',
  },
};

const LAB_LOGS = [
  {
    time: '10:00 WIB',
    isLatest: true,
    ph: '7.20',
    tds: '145 ppm',
    turb: '1.8 NTU',
    temp: '26.4°C',
    note: 'Siklus aerasi dan membran filter primer bekerja optimal. Tidak ada endapan partikulat abnormal.',
  },
  {
    time: '08:00 WIB',
    isLatest: false,
    ph: '7.15',
    tds: '142 ppm',
    turb: '1.7 NTU',
    temp: '26.0°C',
    note: 'Aliran pengisian toren aktif dari tandon bawah tanah. Pompa filter dorong menyaring partikel mikron.',
  },
  {
    time: '06:00 WIB',
    isLatest: false,
    ph: '7.18',
    tds: '140 ppm',
    turb: '1.6 NTU',
    temp: '25.6°C',
    note: 'Kondisi tenang fajar hari. Sedimentasi stabil di dasar tandon penampung primer.',
  },
  {
    time: '04:00 WIB',
    isLatest: false,
    ph: '7.12',
    tds: '138 ppm',
    turb: '1.5 NTU',
    temp: '25.2°C',
    note: 'Pemeriksaan integritas sensor probe mandiri terjadwal sukses tanpa deviasi offset.',
  },
];

export const KualitasScreen: React.FC = () => {
  const [activeMetric, setActiveMetric] = useState<QualityMetricTab>('ph');
  const [selectedCheckpointIdx, setSelectedCheckpointIdx] = useState<number>(2); // 08:00 WIB
  const [logFilterRecentOnly, setLogFilterRecentOnly] = useState<boolean>(false);

  const dataset = CHART_DATASETS[activeMetric];
  const checkpoint = dataset.points[selectedCheckpointIdx] || dataset.points[2];
  const visibleLogs = logFilterRecentOnly ? LAB_LOGS.slice(0, 2) : LAB_LOGS;

  return (
    <div className="flex flex-col w-full gap-5">
      {/* Section 1: Top Title & Telemetry Status */}
      <section className="flex flex-col gap-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant text-[11px] w-fit">
            <span className="material-symbols-outlined text-[14px] text-primary">biotech</span>
            <span className="font-bold tracking-wide uppercase">
              Telemetri Lab Air • Filtrasi &amp; Toren
            </span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-low text-tertiary text-[11px] w-fit">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-tertiary" />
            </span>
            <span className="font-semibold text-on-surface">
              ESP32-Aqua #01: Terhubung · TLS 1.3 · 38 ms
            </span>
          </div>
        </div>
        <div className="flex flex-col mt-1">
          <h1 className="text-[24px] leading-8 text-on-surface font-bold tracking-tight">
            Kualitas Air • Multi-Probe Array
          </h1>
          <p className="text-[14px] sm:text-[15px] text-on-surface-variant mt-1 leading-relaxed">
            Pemantauan berkala kondisi dan sanitasi air hunian dengan sensor multi-probe
            terkalibrasi secara real-time.
          </p>
        </div>
      </section>

      {/* Section 2: Water Safety Index (WSI) Executive Banner */}
      <section className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#0a4838] via-[#0d5c48] to-[#04241d] p-5 sm:p-6 text-white shadow-lg">
        <div className="absolute -right-10 -bottom-10 w-56 h-56 rounded-full bg-tertiary-fixed-dim/10 pointer-events-none blur-2xl" />
        <div className="absolute right-4 top-4 text-white/5 pointer-events-none">
          <span className="material-symbols-outlined text-[140px] select-none">water_ec</span>
        </div>

        <div className="relative z-10 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-[11px] text-tertiary-fixed tracking-wide uppercase font-bold">
              Baku Mutu Permenkes No. 2 Tahun 2023
            </span>
            <div className="flex items-center gap-1 text-[11px] text-white/80">
              <span className="material-symbols-outlined text-[13px] animate-spin">autorenew</span>
              <span>Sinkron: Baru saja (MQTT)</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-col flex-1 min-w-0">
              <div className="inline-flex items-center gap-1.5 text-tertiary-fixed text-[12px] font-bold mb-1">
                <span className="material-symbols-outlined text-[18px]">verified</span>
                <span>KUALITAS AIR BERSIH DOMESTIK</span>
              </div>
              <h2 className="text-[22px] sm:text-[24px] font-extrabold leading-tight tracking-tight text-white">
                NORMAL &amp; LAYAK PAKAI
              </h2>
              <p className="text-white/85 text-[13px] mt-1.5 leading-relaxed">
                Pasokan air stabil dan ramah sanitasi domestik. Keempat parameter primer (pH, TDS,
                Kekeruhan, dan Suhu) berada dalam koridor aman standar kesehatan.
              </p>
            </div>

            {/* Circular WSI Gauge */}
            <div className="flex flex-row items-center gap-3 bg-black/20 backdrop-blur-md px-4 py-3 rounded-xl flex-shrink-0 self-stretch sm:self-auto justify-center">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="w-16 h-16 -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-white/20"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                  />
                  <path
                    className="text-tertiary-fixed stroke-current"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    strokeDasharray="94, 100"
                    strokeLinecap="round"
                    strokeWidth="3.5"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center tabular-nums">
                  <span className="text-[22px] font-extrabold leading-none text-white">94</span>
                </div>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[11px] font-extrabold text-tertiary-fixed tracking-wider">
                  INDEKS WSI
                </span>
                <span className="text-[12px] font-bold text-white leading-tight">SANGAT BAIK</span>
                <span className="text-[10px] text-white/70 leading-tight mt-0.5">
                  Hunian Aman &amp; Higienis
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1 tabular-nums">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-white text-[11px] font-medium">
              <span className="w-2 h-2 rounded-full bg-tertiary-fixed" />
              <span>
                Normal: <strong>98.4%</strong>
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-white/80 text-[11px] font-medium">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>
                Perhatian: <strong>0</strong>
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-white/80 text-[11px] font-medium">
              <span className="w-2 h-2 rounded-full bg-rose-400" />
              <span>
                Kritis: <strong>0</strong>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: 4 Core Sensor Parameter Cards */}
      <section className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-[20px] text-on-surface font-bold">Parameter Uji Lapangan</h2>
          <span className="text-[11px] text-on-surface-variant font-medium">
            4 Sensor Kalibrasi
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 tabular-nums">
          {/* pH Air */}
          <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-lg bg-primary-fixed/50 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[20px]">water_ph</span>
                  </div>
                  <div>
                    <h3 className="text-[14px] text-on-surface font-bold leading-tight">pH Air</h3>
                    <span className="text-[11px] text-on-surface-variant">Derajat Keasaman</span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-tertiary-container text-on-tertiary text-[11px] font-bold">
                  Normal
                </span>
              </div>
              <div className="flex items-baseline justify-between mt-1 mb-2">
                <div className="flex items-baseline gap-1">
                  <span className="text-[32px] text-on-surface font-extrabold tracking-tight">
                    7.2
                  </span>
                  <span className="text-[12px] text-on-surface-variant font-bold">pH</span>
                </div>
                <span className="text-[11px] text-tertiary font-semibold">Netral (6.5 – 8.5)</span>
              </div>
              <div className="w-full bg-surface-container-high h-2.5 rounded-full overflow-hidden flex mb-2.5">
                <div className="h-full bg-amber-400 w-[20%]" />
                <div className="h-full bg-tertiary-container w-[50%] relative">
                  <div className="absolute right-[45%] top-0 bottom-0 w-1 bg-surface-container-lowest rounded-full" />
                </div>
                <div className="h-full bg-purple-500 w-[30%]" />
              </div>
            </div>
            <p className="text-[13px] text-on-surface-variant leading-snug">
              Kondisi netral seimbang, aman untuk kulit &amp; tidak mengikis pipa logam.
            </p>
          </div>

          {/* TDS Air */}
          <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-lg bg-secondary-fixed/60 flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined text-[20px]">grain</span>
                  </div>
                  <div>
                    <h3 className="text-[14px] text-on-surface font-bold leading-tight">TDS Air</h3>
                    <span className="text-[11px] text-on-surface-variant">Total Zat Terlarut</span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-tertiary-container text-on-tertiary text-[11px] font-bold">
                  Ideal
                </span>
              </div>
              <div className="flex items-baseline justify-between mt-1 mb-2">
                <div className="flex items-baseline gap-1">
                  <span className="text-[32px] text-on-surface font-extrabold tracking-tight">
                    145
                  </span>
                  <span className="text-[12px] text-on-surface-variant font-bold">ppm</span>
                </div>
                <span className="text-[11px] text-on-surface-variant font-semibold">
                  Batas &lt; 300 ppm
                </span>
              </div>
              <div className="w-full bg-surface-container-high h-2.5 rounded-full overflow-hidden relative mb-2.5">
                <div className="h-full bg-primary-container rounded-full w-[48%]" />
              </div>
            </div>
            <p className="text-[13px] text-on-surface-variant leading-snug">
              Mineral terlarut rendah. Bebas risiko kerak pada sistem water heater.
            </p>
          </div>

          {/* Kekeruhan */}
          <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary-container">
                    <span className="material-symbols-outlined text-[20px]">opacity</span>
                  </div>
                  <div>
                    <h3 className="text-[14px] text-on-surface font-bold leading-tight">
                      Kekeruhan
                    </h3>
                    <span className="text-[11px] text-on-surface-variant">Turbidity Optik</span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-tertiary-container text-on-tertiary text-[11px] font-bold">
                  Jernih
                </span>
              </div>
              <div className="flex items-baseline justify-between mt-1 mb-2">
                <div className="flex items-baseline gap-1">
                  <span className="text-[32px] text-on-surface font-extrabold tracking-tight">
                    1.8
                  </span>
                  <span className="text-[12px] text-on-surface-variant font-bold">NTU</span>
                </div>
                <span className="text-[11px] text-tertiary font-semibold">Transmisi 96.4%</span>
              </div>
              <div className="w-full bg-surface-container-high h-2.5 rounded-full overflow-hidden relative mb-2.5">
                <div className="h-full bg-tertiary-container rounded-full w-[36%]" />
              </div>
            </div>
            <p className="text-[13px] text-on-surface-variant leading-snug">
              Air jernih kristal, bebas suspensi partikel pasir, lumpur &amp; karat pipa.
            </p>
          </div>

          {/* Suhu Air */}
          <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-lg bg-orange-100 flex items-center justify-center text-orange-700">
                    <span className="material-symbols-outlined text-[20px]">thermostat</span>
                  </div>
                  <div>
                    <h3 className="text-[14px] text-on-surface font-bold leading-tight">
                      Suhu Air
                    </h3>
                    <span className="text-[11px] text-on-surface-variant">Termal Toren Utama</span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface text-[11px] font-bold">
                  Sejuk
                </span>
              </div>
              <div className="flex items-baseline justify-between mt-1 mb-2">
                <div className="flex items-baseline gap-1">
                  <span className="text-[32px] text-on-surface font-extrabold tracking-tight">
                    26.4
                  </span>
                  <span className="text-[12px] text-on-surface-variant font-bold">°C</span>
                </div>
                <span className="text-[11px] text-on-surface-variant font-semibold">
                  Zona Nyaman (20-30°C)
                </span>
              </div>
              <div className="w-full bg-surface-container-high h-2.5 rounded-full overflow-hidden relative mb-2.5">
                <div className="h-full bg-gradient-to-r from-blue-400 to-amber-500 rounded-full w-[55%]" />
              </div>
            </div>
            <p className="text-[13px] text-on-surface-variant leading-snug">
              Suhu tandon seimbang, membatasi laju fotosintesis koloni alga &amp; lumut.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: 24-Hour Trend Chart */}
      <section className="bg-surface-container-lowest p-4 sm:p-5 rounded-xl shadow-sm flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <h2 className="text-[20px] text-on-surface font-bold">
              Tren Kualitas Air (24 Jam Terakhir)
            </h2>
            <span className="w-2.5 h-2.5 rounded-full bg-tertiary animate-pulse" />
          </div>
          <p className="text-[13px] text-on-surface-variant">
            Pembaruan data sensor setiap 10 menit dengan batas aman Permenkes.
          </p>
        </div>

        {/* Parameter Switcher */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {(['ph', 'tds', 'turb', 'temp'] as QualityMetricTab[]).map((tabKey) => {
            const active = activeMetric === tabKey;
            const d = CHART_DATASETS[tabKey];
            return (
              <button
                key={tabKey}
                type="button"
                onClick={() => setActiveMetric(tabKey)}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-primary-container text-on-primary shadow-sm'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                {d.label}
                {active ? ' (Aktif)' : ''}
              </button>
            );
          })}
        </div>

        {/* Telemetry SVG Container */}
        <div className="relative w-full bg-surface-container-low/60 rounded-xl p-3 pt-4 flex flex-col">
          <div className="flex items-center justify-between px-1 pb-2 flex-wrap gap-2">
            <div className="inline-flex items-center gap-1.5 bg-surface-container-lowest px-2.5 py-1 rounded-md shadow-sm tabular-nums">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: dataset.color }}
              />
              <span className="text-[11px] text-on-surface font-bold">{checkpoint.time} WIB</span>
              <span className="text-on-surface-variant text-[11px]">·</span>
              <span className="text-[11px] text-tertiary font-bold">
                {checkpoint.value} ({checkpoint.status})
              </span>
            </div>
            <span className="text-[11px] text-on-surface-variant">{dataset.safeRange}</span>
          </div>

          <div className="w-full h-44">
            <svg
              className="w-full h-full overflow-visible"
              preserveAspectRatio="none"
              viewBox="0 0 400 160"
            >
              <defs>
                <linearGradient id="qualityGrad" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor={dataset.color} stopOpacity="0.28" />
                  <stop offset="100%" stopColor={dataset.color} stopOpacity="0" />
                </linearGradient>
              </defs>
              <line
                stroke="#737785"
                strokeDasharray="4 4"
                strokeOpacity="0.25"
                strokeWidth="1.2"
                x1="0"
                x2="400"
                y1="30"
                y2="30"
              />
              <text fill="#737785" fontSize="9" x="4" y="24">
                {dataset.maxLabel}
              </text>
              <line
                stroke="#737785"
                strokeDasharray="4 4"
                strokeOpacity="0.25"
                strokeWidth="1.2"
                x1="0"
                x2="400"
                y1="130"
                y2="130"
              />
              <text fill="#737785" fontSize="9" x="4" y="142">
                {dataset.minLabel}
              </text>
              <path d={dataset.area} fill="url(#qualityGrad)" />
              <path
                d={dataset.path}
                fill="none"
                stroke={dataset.color}
                strokeLinecap="round"
                strokeWidth="3"
              />
              <line
                stroke={dataset.color}
                strokeDasharray="2 2"
                strokeWidth="1.5"
                x1={checkpoint.x}
                x2={checkpoint.x}
                y1="20"
                y2="150"
              />
              {dataset.points.map((pt, idx) => {
                const isSelected = idx === selectedCheckpointIdx;
                return (
                  <g
                    key={pt.time}
                    className="cursor-pointer"
                    onClick={() => setSelectedCheckpointIdx(idx)}
                  >
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      fill={isSelected ? dataset.color : '#ffffff'}
                      r={isSelected ? 5.5 : 3.5}
                      stroke={isSelected ? '#ffffff' : dataset.color}
                      strokeWidth="2.5"
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="flex justify-between items-center text-[10px] text-on-surface-variant pt-2 tabular-nums">
            {dataset.points.map((pt, idx) => (
              <button
                key={pt.time}
                type="button"
                onClick={() => setSelectedCheckpointIdx(idx)}
                className={`px-1.5 py-0.5 rounded cursor-pointer transition-colors ${
                  idx === selectedCheckpointIdx
                    ? 'text-primary font-bold bg-surface-container-lowest shadow-xs'
                    : 'hover:text-on-surface'
                }`}
              >
                {pt.time}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between p-3 rounded-lg bg-surface-container-low">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[18px]">pin_drop</span>
            <div className="flex flex-col">
              <span className="text-[11px] text-on-surface-variant font-bold uppercase tracking-wider">
                Titik Inspeksi Terpilih
              </span>
              <span className="text-[12px] text-on-surface font-semibold">
                Pukul {checkpoint.time} WIB — {checkpoint.value} ({checkpoint.status} Terkendali)
              </span>
            </div>
          </div>
          <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
            chevron_right
          </span>
        </div>
      </section>

      {/* Section 5 & 6 Split on Desktop: Log Riwayat + Edukasi */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <section className="lg:col-span-7 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <h2 className="text-[20px] text-on-surface font-bold">Log Riwayat Sensor</h2>
              <span className="text-[13px] text-on-surface-variant">
                Auto-logging berkala per 2 jam
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLogFilterRecentOnly((v) => !v)}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-bold cursor-pointer transition-colors ${
                logFilterRecentOnly
                  ? 'bg-primary-container text-on-primary'
                  : 'bg-surface-container text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[14px]">tune</span>
              <span>{logFilterRecentOnly ? '2 Log Terbaru' : 'Semua Log'}</span>
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            {visibleLogs.map((log) => (
              <div
                key={log.time}
                className="p-4 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-tertiary" />
                    <span className="text-[14px] font-bold text-on-surface tabular-nums">
                      {log.time}
                    </span>
                    {log.isLatest && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-primary-fixed text-on-primary-fixed">
                        Terbaru
                      </span>
                    )}
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-tertiary-container text-on-tertiary text-[11px] font-semibold">
                    Memenuhi Baku
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-on-surface tabular-nums">
                  <span>
                    pH: <strong className="text-primary font-bold">{log.ph}</strong>
                  </span>
                  <span>•</span>
                  <span>
                    TDS: <strong className="text-primary font-bold">{log.tds}</strong>
                  </span>
                  <span>•</span>
                  <span>
                    Turb: <strong className="text-primary font-bold">{log.turb}</strong>
                  </span>
                  <span>•</span>
                  <span>
                    Suhu: <strong>{log.temp}</strong>
                  </span>
                </div>
                <p className="text-[13px] text-on-surface-variant leading-relaxed">{log.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 6: Educational Accordions & Hardware Metadata */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <section className="flex flex-col gap-2.5">
            <div className="flex flex-col">
              <h2 className="text-[20px] text-on-surface font-bold">
                Edukasi Kualitas Air Domestik
              </h2>
              <p className="text-[13px] text-on-surface-variant">
                Panduan praktis mengenali parameter kesehatan air hunian sehari-hari.
              </p>
            </div>
            <div className="flex flex-col gap-2.5">
              {[
                {
                  icon: 'science',
                  color: 'text-primary',
                  title: 'Apa itu pH Air?',
                  body: 'Skala pH (0–14) mengukur tingkat keasaman. Nilai netral ideal hunian berkisar 6.5 hingga 8.5 sesuai Permenkes. pH di bawah 6.5 bersifat korosif terhadap instalasi pipa tembaga/besi dan memicu iritasi kulit sensitif.',
                },
                {
                  icon: 'grain',
                  color: 'text-secondary',
                  title: 'Apa itu TDS (Total Dissolved Solids)?',
                  body: 'TDS mengukur konsentrasi total partikel anorganik terlarut seperti kalsium, magnesium, dan natrium (ppm). TDS rendah (<150 ppm) mencegah penumpukan kerak kapur keras pada water heater, keran shower, dan boiler mesin cuci.',
                },
                {
                  icon: 'blur_on',
                  color: 'text-primary-container',
                  title: 'Apa itu Kekeruhan (Turbidity)?',
                  body: 'Turbiditas (diukur dalam NTU) merefleksikan kejernihan optik air terhadap partikel mikro tersuspensi seperti lumpur liat atau karat. Standar baku bersih mewajibkan angka di bawah 5.0 NTU agar membran filter tidak mampet dini.',
                },
                {
                  icon: 'thermostat',
                  color: 'text-orange-600',
                  title: 'Mengapa Suhu Air Perlu Dipantau?',
                  body: 'Suhu toren di atas 32°C mempercepat perkembangbiakan alga hijau dan lapisan biofilm bakteri di dinding tandon. Menjaga suhu sejuk stabil (24–28°C) menjaga kesegaran sanitasi kamar mandi secara pasif.',
                },
              ].map((edu, idx) => (
                <details
                  key={edu.title}
                  open={idx === 0}
                  className="group bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden transition-all"
                >
                  <summary className="flex items-center justify-between p-4 cursor-pointer list-none select-none">
                    <div className="flex items-center gap-3">
                      <span className={`material-symbols-outlined text-[22px] ${edu.color}`}>
                        {edu.icon}
                      </span>
                      <span className="text-[14px] font-bold text-on-surface">{edu.title}</span>
                    </div>
                    <span className="material-symbols-outlined text-on-surface-variant transition-transform duration-200 group-open:rotate-180">
                      expand_more
                    </span>
                  </summary>
                  <div className="px-4 pb-4 pt-0 text-on-surface-variant text-[13px] leading-relaxed">
                    {edu.body}
                  </div>
                </details>
              ))}
            </div>
          </section>

          <section className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-2">
            <div className="flex items-start gap-2.5">
              <span className="material-symbols-outlined text-primary text-[20px] flex-shrink-0 mt-0.5">
                memory
              </span>
              <div className="flex flex-col">
                <span className="text-[11px] text-on-surface font-bold uppercase tracking-wide">
                  Kesiapan Perangkat Keras Telemetri
                </span>
                <p className="text-[12px] text-on-surface-variant leading-relaxed mt-0.5">
                  ESP32-Aqua #01 · Modul Analog pH Meter Pro · Sensor Turbidity DFRobot · Dual Probe
                  Suhu DS18B20 Submersible Waterproof
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-[11px] text-on-surface-variant">
                Firmware Rev 2.4.12 · Over-The-Air Ready
              </span>
              <span className="text-[11px] text-primary font-bold">Riset Universitas Widyatama</span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
