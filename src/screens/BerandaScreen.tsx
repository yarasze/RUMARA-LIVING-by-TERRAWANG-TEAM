import React, { useState } from 'react';
import { useRumara } from '../context/RumaraContext';

const LIVING_ROOM_IMG = '/src/assets/images/rumara_living_room_1796138909681.jpg';

export const BerandaScreen: React.FC = () => {
  const {
    user,
    setActiveTab,
    totalWatts,
    relays,
    tankLevelPercent,
    simulationScenario,
    s03ValveClosed,
    rooms,
    mqttLogs,
    unreadCount,
  } = useRumara();
  const [imgError, setImgError] = useState(false);

  const activeRelayCount = relays.filter((r) => r.isOn).length;
  const activeLeak = simulationScenario === 'leak' && !s03ValveClosed;
  const controlledMode = simulationScenario === 'normal' || s03ValveClosed;
  const currentKwh = (3.4 + activeRelayCount * 0.14).toFixed(1);
  const currentAmps = (totalWatts / 220).toFixed(1);

  return (
    <div className="flex flex-col w-full gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] leading-8 font-bold text-on-surface tracking-tight">Beranda</h1>
        <span className="text-[11px] font-semibold text-on-surface-variant hidden sm:inline">
          Node ID: {user.esp32NodeId} · Gateway Aktif
        </span>
      </div>

      {/* Top Desktop Split: Hero Greeting + Visual Living Room Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* 1. Hero Greeting Card */}
        <section className="lg:col-span-7 relative overflow-hidden rounded-xl bg-gradient-to-br from-primary-container via-primary to-secondary p-5 text-on-primary shadow-xl flex flex-col justify-between">
          <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-secondary-container/40 blur-3xl" />
          <div className="pointer-events-none absolute -left-10 bottom-0 h-36 w-36 rounded-full bg-tertiary-container/30 blur-2xl" />
          <div className="relative z-10 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-lowest/15 backdrop-blur-md px-2.5 py-1 text-on-primary text-[11px] font-semibold tracking-wide uppercase">
                <span className="material-symbols-outlined text-[14px]">developer_board</span>
                SISTEM PENGAWASAN TERPADU ESP32
              </span>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-tertiary-container px-2.5 py-1 text-on-tertiary text-[11px] font-bold shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-tertiary-fixed animate-ping" />
                <span className="material-symbols-outlined text-[14px]">wifi</span>
                MQTT AKTIF
              </div>
            </div>

            <div className="flex flex-col">
              <h2 className="text-[24px] leading-8 font-bold text-on-primary tracking-tight">
                Selamat Pagi, {user.name}
              </h2>
              <p className="text-[13px] text-on-primary-container font-medium mt-0.5">
                {user.role}
              </p>
            </div>

            {/* Internal Status Banner */}
            <div className="flex flex-col gap-1.5 rounded-lg bg-surface-container-lowest/95 p-3.5 text-on-surface shadow-md backdrop-blur-md">
              <div className="flex items-center justify-between gap-1">
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 ${
                    activeLeak ? 'text-error' : 'text-tertiary'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">
                    {activeLeak ? 'crisis_alert' : 'verified'}
                  </span>
                  STATUS KESELURUHAN PROPERTI
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    activeLeak
                      ? 'bg-error-container text-on-error-container'
                      : 'bg-tertiary/10 text-tertiary'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      activeLeak ? 'bg-error animate-ping' : 'bg-tertiary'
                    }`}
                  />
                  {activeLeak
                    ? 'Butuh Tindakan'
                    : controlledMode
                      ? '100% Terkendali'
                      : 'Dalam Pantauan'}
                </span>
              </div>
              <p className="text-[15px] font-bold leading-tight text-on-surface">
                {activeLeak
                  ? 'KEBOCORAN TERDETEKSI DI AREA CUCI (S03)'
                  : 'RUMAH DALAM KONDISI AMAN & SEHAT'}
              </p>
              <p className="text-[13px] text-on-surface-variant leading-relaxed">
                {activeLeak
                  ? 'Sensor S03 mendeteksi aliran liar 4.2 L/menit. Segera isolasi katup di Peta.'
                  : 'Seluruh telemetri kelistrikan, suplai air, struktur pipa, dan mikroklimat beroperasi normal.'}
              </p>
            </div>
          </div>
        </section>

        {/* Visual Asset Showcase */}
        <div className="lg:col-span-5 relative overflow-hidden rounded-xl shadow-md min-h-[156px] lg:min-h-full bg-surface-container">
          {!imgError ? (
            <img
              src={LIVING_ROOM_IMG}
              alt="Ruang keluarga tropis modern Rumara Living dengan sensor mikroklimat pintar"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-40 lg:h-full object-cover"
            />
          ) : (
            <div className="w-full h-40 lg:h-full bg-gradient-to-br from-primary-fixed via-surface-container to-secondary-fixed flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-[48px]">home_iot_device</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent pointer-events-none" />
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
            <div className="rounded-lg bg-surface/92 backdrop-blur-md px-3 py-1.5 flex items-center gap-2 shadow-sm">
              <span className="material-symbols-outlined text-primary text-[18px]">
                home_iot_device
              </span>
              <span className="text-[11px] text-on-surface font-semibold">
                Rumara Smart Grid v3.4 Aktif
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('otomasi')}
              className="rounded-lg bg-primary-container text-on-primary px-3 py-1.5 text-[11px] font-bold shadow-sm hover:bg-primary transition-colors cursor-pointer"
            >
              {activeRelayCount} Lampu Aktif
            </button>
          </div>
        </div>
      </div>

      {/* 2. Akses Cepat Fitur Utama */}
      <section className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-[20px] font-semibold text-on-surface tracking-tight">
            Akses Cepat Fitur
          </h3>
          <span className="text-[11px] text-on-surface-variant font-medium">2 Modul Inti</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setActiveTab('monitor')}
            className="group flex items-center justify-between rounded-xl bg-surface-container-lowest p-4 shadow-sm hover:shadow-md transition-all active:scale-[0.99] text-left cursor-pointer"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary-container/15 text-primary-container">
                <span className="material-symbols-outlined text-[26px]">query_stats</span>
              </div>
              <div className="flex flex-col min-w-0">
                <h4 className="text-[16px] font-bold text-on-surface group-hover:text-primary transition-colors truncate">
                  Pusat Monitoring Lengkap
                </h4>
                <p className="text-[13px] text-on-surface-variant line-clamp-1">
                  Kelistrikan, debit air, grafik tren, dan batas aman operasional
                </p>
              </div>
            </div>
            <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-surface-container-low text-on-surface-variant group-hover:bg-primary-container group-hover:text-on-primary transition-colors ml-2">
              <span className="material-symbols-outlined text-[20px]">chevron_right</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('peta')}
            className="group flex items-center justify-between rounded-xl bg-surface-container-lowest p-4 shadow-sm hover:shadow-md transition-all active:scale-[0.99] text-left cursor-pointer"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-secondary-container/15 text-secondary">
                <span className="material-symbols-outlined text-[26px]">map</span>
              </div>
              <div className="flex flex-col min-w-0">
                <h4 className="text-[16px] font-bold text-on-surface group-hover:text-secondary transition-colors truncate">
                  Building Health Map Interaktif
                </h4>
                <p className="text-[13px] text-on-surface-variant line-clamp-1">
                  Visualisasi denah 2 lantai, jalur pipa, dan posisi sensor aktif
                </p>
              </div>
            </div>
            <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-surface-container-low text-on-surface-variant group-hover:bg-secondary group-hover:text-on-secondary transition-colors ml-2">
              <span className="material-symbols-outlined text-[20px]">chevron_right</span>
            </div>
          </button>
        </div>
      </section>

      {/* 3. Ringkasan Eksekutif (2x2 mobile / 4-col desktop) */}
      <section className="flex flex-col gap-2.5">
        <div className="flex flex-col">
          <div className="flex items-center justify-between">
            <h3 className="text-[20px] font-semibold text-on-surface tracking-tight">
              Ringkasan Eksekutif
            </h3>
            <span className="text-[10px] uppercase font-bold text-primary-container tracking-wider bg-surface-container px-2 py-0.5 rounded-full">
              3 Detik Scan
            </span>
          </div>
          <p className="text-[13px] text-on-surface-variant">
            Sinkronisasi Gateway ESP32 Real-Time
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Metric 1: Listrik */}
          <button
            type="button"
            onClick={() => setActiveTab('otomasi')}
            className="flex flex-col justify-between rounded-xl bg-surface-container-lowest p-3.5 shadow-sm hover:shadow-md transition-shadow text-left cursor-pointer"
          >
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[11px] font-semibold text-on-surface-variant truncate">
                  Konsumsi Listrik
                </span>
                <span className="rounded-full bg-surface-container px-1.5 py-0.5 text-[9px] font-bold text-primary truncate">
                  220 V Stabil
                </span>
              </div>
              <div className="flex items-baseline gap-1 my-1 tabular-nums">
                <span className="text-[28px] font-extrabold leading-tight text-on-surface">
                  {totalWatts}
                </span>
                <span className="text-[12px] font-bold text-on-surface-variant">Watt</span>
              </div>
              <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-primary-container h-full rounded-full transition-all"
                  style={{ width: `${Math.min(100, Math.round((totalWatts / 1600) * 100))}%` }}
                />
              </div>
            </div>
            <div className="flex flex-col gap-1 pt-2">
              <span className="text-[11px] font-medium text-on-surface-variant leading-tight tabular-nums">
                Akumulasi hari ini: {currentKwh} kWh
              </span>
              <span className="text-[10px] text-tertiary font-semibold flex items-center gap-1 tabular-nums">
                <span className="h-1.5 w-1.5 rounded-full bg-tertiary" />
                Arus {currentAmps} A toleransi MCB
              </span>
            </div>
          </button>

          {/* Metric 2: Air */}
          <button
            type="button"
            onClick={() => setActiveTab('kualitas')}
            className="flex flex-col justify-between rounded-xl bg-surface-container-lowest p-3.5 shadow-sm hover:shadow-md transition-shadow text-left cursor-pointer"
          >
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[11px] font-semibold text-on-surface-variant truncate">
                  Penggunaan Air
                </span>
                <span className="rounded-full bg-tertiary/10 px-1.5 py-0.5 text-[9px] font-bold text-tertiary truncate">
                  Toren Cukup
                </span>
              </div>
              <div className="flex items-baseline gap-1 my-1 tabular-nums">
                <span className="text-[28px] font-extrabold leading-tight text-on-surface">
                  {tankLevelPercent}%
                </span>
                <span className="text-[12px] font-bold text-on-surface-variant">Toren</span>
              </div>
              <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-tertiary-container h-full rounded-full transition-all"
                  style={{ width: `${tankLevelPercent}%` }}
                />
              </div>
            </div>
            <div className="flex flex-col gap-1 pt-2">
              <span className="text-[11px] font-medium text-on-surface-variant leading-tight tabular-nums">
                Konsumsi hari ini: 1.020 L
              </span>
              <span className="text-[10px] text-tertiary font-semibold flex items-center gap-1 truncate">
                <span className="h-1.5 w-1.5 rounded-full bg-tertiary flex-shrink-0" />
                Pompa siaga otomatis
              </span>
            </div>
          </button>

          {/* Metric 3: Kesehatan Sensor */}
          <button
            type="button"
            onClick={() => setActiveTab('monitor')}
            className="flex flex-col justify-between rounded-xl bg-surface-container-lowest p-3.5 shadow-sm hover:shadow-md transition-shadow text-left cursor-pointer"
          >
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[11px] font-semibold text-on-surface-variant truncate">
                  Kesehatan Sensor
                </span>
                <span className="rounded-full bg-secondary-fixed/50 px-1.5 py-0.5 text-[9px] font-bold text-secondary truncate">
                  100% Siap
                </span>
              </div>
              <div className="flex items-baseline gap-1 my-1 tabular-nums">
                <span className="text-[26px] font-extrabold leading-tight text-on-surface">
                  12/12
                </span>
                <span className="text-[12px] font-bold text-on-surface-variant">Online</span>
              </div>
              <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
                <div className="bg-secondary-container h-full rounded-full w-full" />
              </div>
            </div>
            <div className="flex flex-col gap-1 pt-2">
              <span className="text-[11px] font-medium text-on-surface-variant leading-tight tabular-nums">
                0 Offline · Latensi 42 ms
              </span>
              <span className="text-[10px] text-secondary font-semibold flex items-center gap-1 truncate">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0" />
                Terkripsi TLS WS Aman
              </span>
            </div>
          </button>

          {/* Metric 4: Peringatan Bahaya */}
          <button
            type="button"
            onClick={() => setActiveTab(unreadCount > 0 ? 'notifikasi' : 'pipa')}
            className="flex flex-col justify-between rounded-xl bg-surface-container-lowest p-3.5 shadow-sm hover:shadow-md transition-shadow text-left cursor-pointer"
          >
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[11px] font-semibold text-on-surface-variant truncate">
                  Peringatan Bahaya
                </span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold truncate ${
                    activeLeak
                      ? 'bg-error-container text-on-error-container'
                      : 'bg-tertiary/10 text-tertiary'
                  }`}
                >
                  {activeLeak ? '1 Aktif' : 'Nihil'}
                </span>
              </div>
              <div className="flex items-baseline gap-1 my-1 tabular-nums">
                <span
                  className={`text-[26px] font-extrabold leading-tight ${
                    activeLeak ? 'text-error' : 'text-tertiary'
                  }`}
                >
                  {activeLeak ? 1 : 0}
                </span>
                <span className="text-[12px] font-bold text-on-surface-variant">Ancaman</span>
              </div>
              <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full w-full ${
                    activeLeak ? 'bg-error' : 'bg-tertiary'
                  }`}
                />
              </div>
            </div>
            <div className="flex flex-col gap-1 pt-2">
              <span className="text-[11px] font-medium text-on-surface-variant leading-tight">
                {s03ValveClosed ? 'Katup S03: Terisolasi' : 'Kebocoran pipa: Aman'}
              </span>
              <span className="text-[10px] text-tertiary font-semibold flex items-center gap-1 truncate">
                <span className="h-1.5 w-1.5 rounded-full bg-tertiary flex-shrink-0" />
                Gas &amp; asap nihil bocor
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* 4. Kondisi Mikroklimat Ruangan */}
      <section className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <h3 className="text-[20px] font-semibold text-on-surface tracking-tight">
              Kondisi Mikroklimat
            </h3>
            <p className="text-[13px] text-on-surface-variant">Suhu &amp; Kelembapan Terukur</p>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('denah')}
            className="text-[11px] font-semibold text-primary-container flex items-center gap-0.5 hover:underline cursor-pointer"
          >
            <span>Denah Lengkap</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </div>

        <div className="flex lg:grid lg:grid-cols-5 gap-3 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 lg:mx-0 lg:px-0">
          {rooms.map((room) => (
            <button
              key={room.id}
              type="button"
              onClick={() => setActiveTab('denah')}
              className="min-w-[170px] lg:min-w-0 flex-shrink-0 flex flex-col justify-between rounded-xl bg-surface-container-lowest p-3.5 shadow-sm hover:shadow-md transition-shadow text-left cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2 gap-2">
                <span className="text-[15px] font-bold text-on-surface truncate">{room.name}</span>
                <span className="rounded-full bg-tertiary/10 px-2 py-0.5 text-[10px] font-semibold text-tertiary shrink-0">
                  {room.status}
                </span>
              </div>
              <div className="flex flex-col gap-1 tabular-nums">
                <div className="flex items-center justify-between text-on-surface">
                  <div className="flex items-center gap-1 text-on-surface-variant text-[11px]">
                    <span className="material-symbols-outlined text-[15px] text-primary">
                      thermostat
                    </span>
                    <span>Suhu</span>
                  </div>
                  <span className="text-[12px] font-bold text-on-surface">
                    {room.temp.toFixed(1)}°C
                  </span>
                </div>
                <div className="flex items-center justify-between text-on-surface">
                  <div className="flex items-center gap-1 text-on-surface-variant text-[11px]">
                    <span className="material-symbols-outlined text-[15px] text-secondary">
                      humidity_mid
                    </span>
                    <span>RH</span>
                  </div>
                  <span className="text-[12px] font-bold text-on-surface">{room.humidity}%</span>
                </div>
              </div>
              <div className="mt-3 pt-1.5 bg-surface-container-low rounded-lg px-2 py-1 text-center">
                <span className="text-[10px] font-medium text-on-surface-variant">
                  Ventilasi stabil ({room.code})
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 5. Aktivitas & Log Perangkat Terkini */}
      <section className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <h3 className="text-[20px] font-semibold text-on-surface tracking-tight">
              Aktivitas &amp; Log Perangkat
            </h3>
            <p className="text-[13px] text-on-surface-variant">Peristiwa Terkini Real-Time</p>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('notifikasi')}
            className="text-[11px] font-semibold text-primary-container flex items-center gap-0.5 hover:underline cursor-pointer"
          >
            <span>Lihat Log</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-2.5">
          {/* Log 1 */}
          <div className="flex items-start gap-3.5 rounded-xl bg-surface-container-lowest p-3.5 shadow-sm">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-tertiary/10 text-tertiary">
              <span className="material-symbols-outlined text-[22px]">check_circle</span>
            </div>
            <div className="flex flex-col flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-[14px] font-bold text-on-surface truncate">
                  Pompa air otomatis selesai mengisi toren
                </h4>
                <span className="text-[10px] text-on-surface-variant flex-shrink-0 font-medium">
                  8 mnt lalu
                </span>
              </div>
              <p className="text-[13px] text-on-surface-variant mt-0.5 leading-snug">
                Level air telah mencapai kapasitas aman {tankLevelPercent}%. Pompa kembali ke mode
                siaga.
              </p>
            </div>
          </div>

          {/* Log 2 */}
          <div className="flex items-start gap-3.5 rounded-xl bg-surface-container-lowest p-3.5 shadow-sm">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary-container/10 text-primary-container">
              <span className="material-symbols-outlined text-[22px]">build</span>
            </div>
            <div className="flex flex-col flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-[14px] font-bold text-on-surface truncate">
                  Pemeriksaan berkala sensor pipa normal
                </h4>
                <span className="text-[10px] text-on-surface-variant flex-shrink-0 font-medium">
                  24 mnt lalu
                </span>
              </div>
              <p className="text-[13px] text-on-surface-variant mt-0.5 leading-snug">
                Tekanan pada pipa utama dan percabangan dapur menunjukkan debit 0 L/min tanpa
                rembesan.
              </p>
            </div>
          </div>

          {/* Log 3 (reflects latest MQTT log if updated) */}
          <div className="flex items-start gap-3.5 rounded-xl bg-surface-container-lowest p-3.5 shadow-sm">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
              <span className="material-symbols-outlined text-[22px]">lock</span>
            </div>
            <div className="flex flex-col flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-[14px] font-bold text-on-surface truncate">
                  {mqttLogs[0]?.title || 'Pintu utama dan belakang terkunci aman'}
                </h4>
                <span className="text-[10px] text-on-surface-variant flex-shrink-0 font-medium">
                  {mqttLogs[0]?.time || '1 jam lalu'}
                </span>
              </div>
              <p className="text-[13px] text-on-surface-variant mt-0.5 leading-snug">
                {mqttLogs[0]?.trigger ||
                  "Sistem solenoid lock mengonfirmasi status 'LOCKED' via MQTT."}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
