import React, { useState } from 'react';
import { useRumara } from '../context/RumaraContext';

interface DailyWater {
  day: string;
  liters: number;
  heightPct: number;
  isPeak?: boolean;
  note: string;
}

const WEEKLY_WATER: DailyWater[] = [
  { day: 'Sen', liters: 820, heightPct: 66, note: 'Penggunaan rutin awal pekan' },
  { day: 'Sel', liters: 940, heightPct: 75, note: 'Siklus mencuci & penyiraman taman' },
  { day: 'Rab', liters: 1120, heightPct: 90, note: 'Pengisian ulang tandon cadangan' },
  { day: 'Kam', liters: 1080, heightPct: 87, note: 'Beban domestik normal' },
  { day: 'Jum', liters: 1240, heightPct: 100, isPeak: true, note: 'Puncak pemakaian mingguan' },
  { day: 'Sab', liters: 980, heightPct: 79, note: 'Aktivitas keluarga akhir pekan' },
  { day: 'Min', liters: 1020, heightPct: 82, note: 'Hari ini · Stabil & terkendali' },
];

export const MonitorScreen: React.FC = () => {
  const { setActiveTab, totalWatts } = useRumara();
  const [selectedDay, setSelectedDay] = useState<string>('Jum');
  const [visibleSeries, setVisibleSeries] = useState<{
    debit: boolean;
    power: boolean;
    pressure: boolean;
  }>({ debit: true, power: true, pressure: true });

  const activeDayData = WEEKLY_WATER.find((d) => d.day === selectedDay) || WEEKLY_WATER[4];

  return (
    <div className="flex flex-col w-full gap-4">
      {/* Header Section */}
      <section className="flex flex-col gap-2">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed shadow-sm">
            <span className="material-symbols-outlined text-[14px] text-primary-container">hub</span>
            <span className="text-[11px] uppercase tracking-wider font-semibold">
              Pusat Analitik Telemetri
            </span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container text-tertiary">
            <span className="w-2 h-2 rounded-full bg-tertiary-container animate-pulse" />
            <span className="text-[11px] font-semibold">ESP32 &amp; MQTT Terhubung · TLS Aktif</span>
          </div>
        </div>
        <div className="flex flex-col mt-0.5">
          <h1 className="text-[24px] leading-8 font-bold text-on-surface tracking-tight">
            Monitoring &amp; Analitik Sistem
          </h1>
          <p className="text-[13px] text-on-surface-variant flex items-center gap-1.5 mt-0.5">
            <span className="material-symbols-outlined text-[15px] text-primary">schedule</span>
            <span>Pembaruan terakhir: Hari ini, 10:45 WIB · Real-time</span>
          </p>
        </div>
      </section>

      {/* Top Desktop Grid: Weekly Water Chart + System Efficiency */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Card: Konsumsi Air 7 Hari Terakhir */}
        <section className="lg:col-span-7 w-full bg-surface-container-lowest rounded-xl p-4 shadow-sm border border-[#e6eaf6] flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-primary-fixed flex items-center justify-center text-primary-container">
                  <span className="material-symbols-outlined text-[18px]">water_drop</span>
                </span>
                <h2 className="text-[18px] sm:text-[20px] font-semibold text-on-surface">
                  Konsumsi Air 7 Hari Terakhir
                </h2>
              </div>
              <span className="text-[13px] text-on-surface-variant mt-1">
                Volume pemakaian air bersih harian (Liter) · Ketuk batang untuk detail
              </span>
            </div>
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant self-start shrink-0">
              Liter / Hari
            </span>
          </div>

          {/* Vertical Bar Chart */}
          <div className="w-full bg-surface-container-low rounded-xl p-3 flex flex-col gap-2">
            <div className="h-44 w-full flex items-end justify-between gap-1.5 pt-6 px-1">
              {WEEKLY_WATER.map((item) => {
                const isSelected = selectedDay === item.day;
                return (
                  <button
                    key={item.day}
                    type="button"
                    onClick={() => setSelectedDay(item.day)}
                    className="flex-1 flex flex-col items-center h-full justify-end group cursor-pointer focus:outline-none"
                  >
                    <span
                      className={`text-[10px] mb-1 tabular-nums ${
                        isSelected || item.isPeak
                          ? 'text-secondary font-bold'
                          : 'text-on-surface-variant font-semibold'
                      }`}
                    >
                      {item.liters.toLocaleString('id-ID')}
                    </span>
                    <div
                      className={`w-full max-w-[30px] rounded-t-md transition-all ${
                        isSelected
                          ? 'bg-secondary shadow-md scale-105'
                          : item.isPeak
                            ? 'bg-secondary/80'
                            : 'bg-primary-container group-hover:opacity-90'
                      }`}
                      style={{ height: `${item.heightPct}%` }}
                    />
                    <span
                      className={`text-[11px] mt-1.5 ${
                        isSelected || item.isPeak
                          ? 'text-secondary font-bold'
                          : 'text-on-surface font-semibold'
                      }`}
                    >
                      {item.day}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center justify-between text-[11px] bg-surface-container-lowest rounded-lg px-3 py-1.5 text-on-surface-variant">
              <span className="font-semibold text-on-surface">
                {activeDayData.day}: {activeDayData.liters.toLocaleString('id-ID')} Liter
              </span>
              <span className="truncate ml-2">{activeDayData.note}</span>
            </div>
          </div>

          {/* 3 Mini Summary Boxes */}
          <div className="grid grid-cols-3 gap-2 pt-1 tabular-nums">
            <div className="flex flex-col p-2.5 rounded-lg bg-surface-container-low">
              <span className="text-[10px] text-on-surface-variant font-medium">Total Mingguan</span>
              <span className="text-[18px] sm:text-[20px] text-on-surface font-bold mt-1">
                7.200 <span className="text-[11px] font-normal text-on-surface-variant">L</span>
              </span>
            </div>
            <div className="flex flex-col p-2.5 rounded-lg bg-surface-container-low">
              <span className="text-[10px] text-on-surface-variant font-medium">Rata-rata Harian</span>
              <span className="text-[18px] sm:text-[20px] text-primary font-bold mt-1">
                1.028 <span className="text-[11px] font-normal text-on-surface-variant">L</span>
              </span>
            </div>
            <div className="flex flex-col p-2.5 rounded-lg bg-surface-container-low">
              <span className="text-[10px] text-on-surface-variant font-medium">Hari Ini</span>
              <span className="text-[18px] sm:text-[20px] text-on-surface font-bold mt-1">
                1.020 <span className="text-[11px] font-normal text-on-surface-variant">L</span>
              </span>
            </div>
          </div>
        </section>

        {/* Card: System Efficiency & Metrik Kualitas */}
        <section className="lg:col-span-5 w-full bg-surface-container-lowest rounded-xl p-4 shadow-sm border border-[#e6eaf6] flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[18px]">verified</span>
              </span>
              <h2 className="text-[18px] sm:text-[20px] font-semibold text-on-surface">
                System Efficiency
              </h2>
            </div>
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#f0fdf4] text-tertiary">
              <span className="w-1.5 h-1.5 rounded-full bg-tertiary-container" />
              <span className="text-[11px] font-semibold">Optimal</span>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-surface-container-low rounded-xl p-3.5">
            <div className="relative w-24 h-24 flex-shrink-0 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <defs>
                  <linearGradient id="efficiencyGrad" x1="0%" x2="100%" y1="0%" y2="100%">
                    <stop offset="0%" stopColor="#1456c8" />
                    <stop offset="100%" stopColor="#712ae2" />
                  </linearGradient>
                </defs>
                <circle
                  cx="50"
                  cy="50"
                  fill="transparent"
                  r="40"
                  stroke="#dee0ff"
                  strokeWidth="9"
                />
                <circle
                  cx="50"
                  cy="50"
                  fill="transparent"
                  r="40"
                  stroke="url(#efficiencyGrad)"
                  strokeDasharray="251.2"
                  strokeDashoffset="20.1"
                  strokeLinecap="round"
                  strokeWidth="9"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center tabular-nums">
                <span className="text-[22px] text-on-surface font-extrabold leading-none">92%</span>
                <span className="text-[10px] text-on-surface-variant font-medium mt-0.5">
                  Efisiensi
                </span>
              </div>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[16px] text-on-surface font-semibold">
                Kondisi Sanitasi Prima
              </span>
              <p className="text-[13px] text-on-surface-variant mt-0.5">
                Semua sub-sistem filtrasi, resirkulasi, dan katup otomatis merespons dalam latensi
                &lt;200ms.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            {[
              {
                icon: 'science',
                bg: 'bg-primary-fixed text-primary-container',
                title: 'pH Air',
                sub: 'Batas ideal 6.5 – 8.5',
                val: '7.2',
                badge: 'Netral',
                badgeCls: 'bg-[#f0fdf4] text-tertiary',
                target: 'kualitas' as const,
              },
              {
                icon: 'opacity',
                bg: 'bg-surface-container text-primary',
                title: 'TDS (Zat Terlarut)',
                sub: 'Partikel terlarut total',
                val: '145 ppm',
                badge: 'Bersih',
                badgeCls: 'bg-[#f0fdf4] text-tertiary',
                target: 'kualitas' as const,
              },
              {
                icon: 'blur_on',
                bg: 'bg-surface-container-high text-on-surface-variant',
                title: 'Kekeruhan',
                sub: 'Sensor Turbiditas optik',
                val: '1.8 NTU',
                badge: 'Jernih',
                badgeCls: 'bg-[#f0fdf4] text-tertiary',
                target: 'kualitas' as const,
              },
              {
                icon: 'verified_user',
                bg: 'bg-tertiary-fixed text-on-tertiary-fixed-variant',
                title: 'Deteksi Kebocoran',
                sub: 'Integritas 12 zona pipa',
                val: '98%',
                badge: 'Nihil',
                badgeCls: 'bg-[#f0fdf4] text-tertiary',
                target: 'pipa' as const,
              },
              {
                icon: 'sensors',
                bg: 'bg-secondary-fixed text-secondary',
                title: 'Uptime Sensor',
                sub: 'Ketersediaan telemetri',
                val: '99.8%',
                badge: '12/12 Online',
                badgeCls: 'bg-surface-container-highest text-primary',
                target: 'peta' as const,
              },
            ].map((row) => (
              <button
                key={row.title}
                type="button"
                onClick={() => setActiveTab(row.target)}
                className="flex items-center justify-between p-2 rounded-lg bg-surface hover:bg-surface-container-low transition-colors text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${row.bg}`}>
                    <span className="material-symbols-outlined text-[18px]">{row.icon}</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[13px] font-semibold text-on-surface truncate">
                      {row.title}
                    </span>
                    <span className="text-[11px] text-on-surface-variant truncate">{row.sub}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0 tabular-nums">
                  <span className="text-[14px] text-on-surface font-bold">{row.val}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${row.badgeCls}`}>
                    {row.badge}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Card: Tren Pembacaan Sensor 24 Jam Terakhir */}
      <section className="w-full bg-surface-container-lowest rounded-xl p-4 shadow-sm border border-[#e6eaf6] flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-primary-fixed flex items-center justify-center text-primary-container">
                <span className="material-symbols-outlined text-[18px]">show_chart</span>
              </span>
              <h2 className="text-[18px] sm:text-[20px] font-semibold text-on-surface">
                Tren Sensor (24 Jam)
              </h2>
            </div>
            <span className="text-[13px] text-on-surface-variant mt-1">
              Perbandingan fluktuasi Debit Air, Daya Listrik, dan Tekanan Pipa.
            </span>
          </div>

          {/* Interactive Series Toggles */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setVisibleSeries((s) => ({ ...s, debit: !s.debit }))}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer transition-opacity ${
                visibleSeries.debit ? 'bg-surface-container text-on-surface' : 'bg-surface-container-low text-outline opacity-50'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-primary-container" />
              <span>Debit Air (L/mnt)</span>
            </button>
            <button
              type="button"
              onClick={() => setVisibleSeries((s) => ({ ...s, power: !s.power }))}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer transition-opacity ${
                visibleSeries.power ? 'bg-surface-container text-on-surface' : 'bg-surface-container-low text-outline opacity-50'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-secondary" />
              <span>Daya Listrik (W)</span>
            </button>
            <button
              type="button"
              onClick={() => setVisibleSeries((s) => ({ ...s, pressure: !s.pressure }))}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer transition-opacity ${
                visibleSeries.pressure ? 'bg-surface-container text-on-surface' : 'bg-surface-container-low text-outline opacity-50'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-tertiary-container" />
              <span>Tekanan Pipa (Bar)</span>
            </button>
          </div>
        </div>

        <div className="w-full bg-surface-container-low rounded-xl p-3 flex flex-col">
          <div className="w-full h-44 relative">
            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 340 140">
              <defs>
                <linearGradient id="waterAreaMon" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#1456c8" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#1456c8" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="powerAreaMon" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#712ae2" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#712ae2" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line stroke="#c3c6d6" strokeDasharray="3,3" strokeOpacity="0.5" strokeWidth="0.8" x1="0" x2="340" y1="20" y2="20" />
              <line stroke="#c3c6d6" strokeDasharray="3,3" strokeOpacity="0.5" strokeWidth="0.8" x1="0" x2="340" y1="60" y2="60" />
              <line stroke="#c3c6d6" strokeDasharray="3,3" strokeOpacity="0.5" strokeWidth="0.8" x1="0" x2="340" y1="100" y2="100" />
              {visibleSeries.debit && (
                <>
                  <polygon
                    fill="url(#waterAreaMon)"
                    points="0,110 0,105 56,95 113,40 170,55 226,30 283,75 340,65 340,140 0,140"
                  />
                  <path
                    d="M 0 105 Q 28 100 56 95 T 113 40 T 170 55 T 226 30 T 283 75 T 340 65"
                    fill="none"
                    stroke="#1456c8"
                    strokeLinecap="round"
                    strokeWidth="2.5"
                  />
                  <circle cx="113" cy="40" fill="#ffffff" r="3.5" stroke="#1456c8" strokeWidth="2" />
                  <circle cx="226" cy="30" fill="#ffffff" r="3.5" stroke="#1456c8" strokeWidth="2" />
                </>
              )}
              {visibleSeries.power && (
                <>
                  <polygon
                    fill="url(#powerAreaMon)"
                    points="0,120 0,118 56,115 113,75 170,80 226,45 283,50 340,80 340,140 0,140"
                  />
                  <path
                    d="M 0 118 Q 28 116 56 115 T 113 75 T 170 80 T 226 45 T 283 50 T 340 80"
                    fill="none"
                    stroke="#712ae2"
                    strokeLinecap="round"
                    strokeWidth="2.2"
                  />
                  <circle cx="226" cy="45" fill="#ffffff" r="3" stroke="#712ae2" strokeWidth="2" />
                </>
              )}
              {visibleSeries.pressure && (
                <path
                  d="M 0 38 Q 56 36 113 42 T 170 35 T 226 36 T 283 40 T 340 37"
                  fill="none"
                  stroke="#006c2d"
                  strokeDasharray="4,2"
                  strokeWidth="2"
                />
              )}
            </svg>
          </div>
          <div className="flex items-center justify-between text-on-surface-variant text-[10px] pt-2 px-0.5 font-semibold tabular-nums">
            <span>00:00</span>
            <span>04:00</span>
            <span>08:00</span>
            <span>12:00</span>
            <span>16:00</span>
            <span>20:00</span>
            <span>24:00</span>
          </div>
        </div>
      </section>

      {/* Card: Status Sensor & Aktivitas Monitoring */}
      <section className="w-full bg-surface-container-lowest rounded-xl p-4 shadow-sm border border-[#e6eaf6] flex flex-col gap-3">
        <div className="flex items-start justify-between">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[18px]">dns</span>
              </span>
              <h2 className="text-[18px] sm:text-[20px] font-semibold text-on-surface">
                Status Sensor &amp; Aktivitas
              </h2>
            </div>
            <span className="text-[13px] text-on-surface-variant mt-1">
              Log telemetri aktif dari seluruh node sensor
            </span>
          </div>
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container text-tertiary shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-tertiary-container animate-ping" />
            <span className="text-[11px] font-semibold">Live Sync</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-1">
          {[
            {
              icon: 'speed',
              iconColor: 'text-primary',
              title: 'Water Flow YF-S201',
              badge: 'Normal',
              loc: 'Pipa Utama Depan',
              catLabel: 'Bacaan (Konsumsi Air)',
              val: '0.0 L/mnt',
              valColor: 'text-primary',
              time: '10:45 WIB',
              warning: false,
            },
            {
              icon: 'water',
              iconColor: 'text-primary',
              title: 'TDS Probe Tandon',
              badge: 'Aman',
              loc: 'Toren Air Atas',
              catLabel: 'Bacaan (Kualitas Air)',
              val: '145 ppm',
              valColor: 'text-on-surface',
              time: '10:30 WIB',
              warning: false,
            },
            {
              icon: 'biotech',
              iconColor: 'text-primary',
              title: 'pH Meter Pro',
              badge: 'Aman',
              loc: 'Tangki Filtrasi',
              catLabel: 'Bacaan (Kualitas Air)',
              val: 'pH 7.2',
              valColor: 'text-on-surface',
              time: '10:15 WIB',
              warning: false,
            },
            {
              icon: 'compress',
              iconColor: 'text-primary',
              title: 'Sensor Tekanan Pipa',
              badge: 'Normal',
              loc: 'Jalur Pipa Dapur',
              catLabel: 'Bacaan (Kinerja Sistem)',
              val: '2.1 Bar',
              valColor: 'text-on-surface',
              time: '10:00 WIB',
              warning: false,
            },
            {
              icon: 'warning',
              iconColor: 'text-[#b45309]',
              title: 'Sensor Kebocoran S03',
              badge: 'Peringatan',
              loc: 'Area Cuci Belakang',
              catLabel: 'Bacaan Status',
              val: 'Indikasi Rembesan',
              valColor: 'text-[#b45309]',
              time: '09:45 WIB',
              warning: true,
            },
            {
              icon: 'bolt',
              iconColor: 'text-secondary',
              title: 'PZEM-004T Daya',
              badge: 'Normal',
              loc: 'Panel Listrik Utama',
              catLabel: 'Bacaan Beban',
              val: `${totalWatts} W (3.8 kWh)`,
              valColor: 'text-secondary',
              time: '09:15 WIB',
              warning: false,
            },
          ].map((sensor) => (
            <div
              key={sensor.title}
              className={`flex flex-col p-3 rounded-lg border ${
                sensor.warning
                  ? 'bg-[#fffbeb] border-[#fde68a]'
                  : 'bg-surface-container-low border-[#e6eaf6]/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className={`material-symbols-outlined text-[18px] ${sensor.iconColor}`}>
                    {sensor.icon}
                  </span>
                  <span
                    className={`text-[14px] font-bold truncate ${
                      sensor.warning ? 'text-[#78350f]' : 'text-on-surface'
                    }`}
                  >
                    {sensor.title}
                  </span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-semibold shrink-0 ${
                    sensor.warning
                      ? 'bg-[#fef3c7] text-[#92400e] font-bold animate-pulse'
                      : 'bg-[#f0fdf4] text-tertiary'
                  }`}
                >
                  {sensor.badge}
                </span>
              </div>
              <div
                className={`grid grid-cols-2 gap-2 mt-2 pt-2 border-t ${
                  sensor.warning ? 'border-[#fde68a]' : 'border-[#dee0ff]'
                }`}
              >
                <div className="flex flex-col">
                  <span
                    className={`text-[10px] ${
                      sensor.warning ? 'text-[#92400e]' : 'text-on-surface-variant'
                    }`}
                  >
                    Lokasi &amp; Kategori
                  </span>
                  <span
                    className={`text-[13px] font-medium truncate ${
                      sensor.warning ? 'text-[#78350f]' : 'text-on-surface'
                    }`}
                  >
                    {sensor.loc}
                  </span>
                </div>
                <div className="flex flex-col items-end tabular-nums">
                  <span
                    className={`text-[10px] ${
                      sensor.warning ? 'text-[#92400e]' : 'text-on-surface-variant'
                    }`}
                  >
                    {sensor.catLabel}
                  </span>
                  <span className={`text-[13px] font-bold ${sensor.valColor}`}>{sensor.val}</span>
                </div>
              </div>
              <div
                className={`flex items-center justify-end gap-1 mt-1.5 text-[10px] tabular-nums ${
                  sensor.warning ? 'text-[#92400e]' : 'text-on-surface-variant'
                }`}
              >
                <span className="material-symbols-outlined text-[12px]">update</span>
                <span>{sensor.time}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
