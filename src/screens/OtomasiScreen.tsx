import React, { useState } from 'react';
import { useRumara } from '../context/RumaraContext';
import { SmartScenarioId } from '../types/rumara';

export const OtomasiScreen: React.FC = () => {
  const {
    relays,
    toggleRelay,
    locks,
    unlockDoorTemporarily,
    lockDoorImmediately,
    activeScenario,
    activateSmartScenario,
    s03ValveClosed,
    mainValveOpen,
    resetValveS03,
    schedules,
    toggleSchedule,
    addSchedule,
    mqttLogs,
  } = useRumara();

  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const activeRelayCount = relays.filter((r) => r.isOn).length;

  const scenarios: Array<{
    id: SmartScenarioId;
    title: string;
    desc: string;
    icon: string;
    isEmergency?: boolean;
  }> = [
    {
      id: 'home',
      title: 'Pulang ke Rumah',
      desc: 'Nyalakan lampu utama & buka kunci pintu',
      icon: 'door_front',
    },
    {
      id: 'sleep',
      title: 'Tidur Nyenyak',
      desc: 'Lampu redup & gembok seluruh perimeter',
      icon: 'bedtime',
    },
    {
      id: 'away',
      title: 'Tinggalkan Rumah',
      desc: 'Kunci total, matikan lampu & valve safety',
      icon: 'lock',
    },
    {
      id: 'emergency',
      title: 'Isolasi Pipa Air',
      desc: 'Tutup semua solenoid katup seketika',
      icon: 'faucet',
      isEmergency: true,
    },
  ];

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addSchedule(newTitle.trim(), newDesc.trim() || 'Aktif otomatis setiap hari via ESP32');
    setNewTitle('');
    setNewDesc('');
    setShowAddModal(false);
  };

  const logTitleColor = (tone: string) => {
    if (tone === 'error') return 'text-error';
    if (tone === 'primary') return 'text-primary';
    if (tone === 'tertiary') return 'text-tertiary-container';
    return 'text-on-surface';
  };

  return (
    <div className="flex flex-col w-full gap-6">
      {/* SUB-BAR & REAL-TIME MQTT TELEMETRY STATUS */}
      <section className="flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-high text-on-primary-fixed-variant text-[11px] font-semibold tracking-wide uppercase">
            <span className="material-symbols-outlined text-[14px]">tune</span>
            Smart Relay &amp; Actuator
          </span>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest text-tertiary shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary-fixed-dim opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-tertiary-container" />
            </span>
            <span className="text-[11px] font-bold tracking-tight text-on-surface">
              ESP32-Relay #01 <span className="text-on-surface-variant font-normal">• 18ms MQTT</span>
            </span>
          </div>
        </div>

        <div className="flex flex-col">
          <h1 className="text-[24px] leading-8 text-on-surface tracking-tight font-bold">
            Automation Center
          </h1>
          <p className="text-[13px] text-on-surface-variant leading-relaxed">
            Kendali saklar, katup air otomatis, dan otomasi skenario hunian secara real-time.
          </p>
        </div>
      </section>

      {/* QUICK SCENARIOS (2x2 mobile, 4-col desktop) */}
      <section className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-primary-container text-[18px]">
              auto_fix_high
            </span>
            <span className="text-[14px] text-on-surface font-bold">Skenario Hunian Pintar</span>
          </div>
          <span className="text-[11px] text-primary font-semibold">4 Preset Terdaftar</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {scenarios.map((sc) => {
            const isActive = activeScenario === sc.id;
            if (sc.isEmergency) {
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => activateSmartScenario(sc.id)}
                  className={`group relative flex flex-col justify-between p-3.5 rounded-xl text-left shadow-sm active:scale-[0.98] transition-all cursor-pointer ${
                    isActive
                      ? 'bg-error text-on-error ring-2 ring-error/40'
                      : 'bg-error-container text-on-error-container hover:brightness-95'
                  }`}
                >
                  <div className="flex items-start justify-between w-full mb-3">
                    <div className="w-9 h-9 rounded-lg bg-on-error text-error flex items-center justify-center shadow-sm">
                      <span className="material-symbols-outlined text-[20px]">{sc.icon}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-error text-on-error text-[10px] font-bold">
                      {isActive ? 'Aktif' : 'Darurat'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[14px] leading-tight font-bold block truncate">
                      {sc.title}
                    </span>
                    <p className="text-[11px] opacity-85 line-clamp-2 mt-0.5">{sc.desc}</p>
                  </div>
                </button>
              );
            }

            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => activateSmartScenario(sc.id)}
                className={`group relative flex flex-col justify-between p-3.5 rounded-xl text-left active:scale-[0.98] transition-all cursor-pointer ${
                  isActive
                    ? 'bg-primary-container text-on-primary shadow-md'
                    : 'bg-surface-container-lowest text-on-surface shadow-sm hover:shadow-md'
                }`}
              >
                <div className="flex items-start justify-between w-full mb-3">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shadow-sm ${
                      isActive
                        ? 'bg-surface-container-lowest/20 text-on-primary backdrop-blur-sm'
                        : sc.id === 'away'
                          ? 'bg-secondary-fixed text-secondary'
                          : 'bg-primary-fixed text-primary-container'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[20px]">{sc.icon}</span>
                  </div>
                  {isActive ? (
                    <span className="px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold inline-flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-tertiary-container animate-pulse" />
                      Aktif
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-[10px] font-semibold">
                      Siap
                    </span>
                  )}
                </div>
                <div>
                  <span
                    className={`text-[14px] leading-tight font-bold block truncate ${
                      isActive ? 'text-on-primary' : 'text-on-surface'
                    }`}
                  >
                    {sc.title}
                  </span>
                  <p
                    className={`text-[11px] line-clamp-2 mt-0.5 ${
                      isActive ? 'text-on-primary-container' : 'text-on-surface-variant'
                    }`}
                  >
                    {sc.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Desktop Split: Relays + Locks/Valves */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* DEVICE SWITCH CONTROLS: LIGHTS & ELECTRICAL */}
        <section className="lg:col-span-6 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-primary text-[18px]">lightbulb</span>
              <h2 className="text-[14px] text-on-surface font-bold">
                Pencahayaan &amp; Listrik (Relay R01-R06)
              </h2>
            </div>
            <span className="text-[11px] text-on-surface-variant tabular-nums">
              {activeRelayCount} Perangkat Aktif
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2">
            {relays.map((relay) => (
              <div
                key={relay.id}
                className={`flex items-center justify-between p-3.5 rounded-xl bg-surface-container-lowest shadow-sm transition-opacity ${
                  relay.isOn ? '' : 'opacity-90'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                      relay.isOn
                        ? 'bg-primary-container text-on-primary shadow-sm'
                        : 'bg-surface-container text-on-surface-variant'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[20px]">{relay.iconName}</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[14px] font-bold text-on-surface truncate">
                        {relay.name}
                      </span>
                      {relay.isAutoLdr && (
                        <span className="px-1.5 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed text-[9px] font-bold shrink-0">
                          LDR AUTO
                        </span>
                      )}
                    </div>
                    <span className="text-[12px] text-on-surface-variant truncate">
                      {relay.detail}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={relay.isOn}
                  aria-label={`Toggle ${relay.code}`}
                  onClick={() => toggleRelay(relay.id)}
                  className={`relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer rounded-full p-0.5 transition-colors duration-200 ease-in-out focus:outline-none ${
                    relay.isOn ? 'bg-primary-container' : 'bg-surface-container-highest'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-surface-container-lowest shadow-md transition duration-200 ease-in-out ${
                      relay.isOn ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* DEVICE CONTROLS: ACCESS SECURITY & SOLENOID VALVES */}
        <section className="lg:col-span-6 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-secondary text-[18px]">shield</span>
              <h2 className="text-[14px] text-on-surface font-bold">
                Keamanan Akses &amp; Katup Solenoid
              </h2>
            </div>
            <span className="text-[11px] text-tertiary font-bold">
              {locks.every((l) => l.locked) ? 'Aman' : 'Akses Terbuka'}
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            {locks.map((lock) => (
              <div
                key={lock.id}
                className="p-3.5 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-sm shrink-0 ${
                        lock.locked
                          ? 'bg-tertiary-container text-on-tertiary'
                          : 'bg-primary-container text-on-primary'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {lock.locked ? 'lock' : 'lock_open'}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <span className="text-[14px] font-bold text-on-surface block leading-tight truncate">
                        {lock.name}
                      </span>
                      <span className="text-[11px] text-on-surface-variant truncate block">
                        {lock.subtitle}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 shrink-0 tabular-nums ${
                      lock.locked
                        ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                        : 'bg-primary-fixed text-on-primary-fixed'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[13px]">verified_user</span>
                    {lock.locked ? 'TERKUNCI' : `TERBUKA (${lock.unlockCountdown}d)`}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => unlockDoorTemporarily(lock.id)}
                    className="py-2 px-3 rounded-lg bg-surface-container text-on-surface text-[12px] font-semibold text-center hover:bg-surface-container-high transition-colors min-h-[40px] cursor-pointer"
                  >
                    Buka Kunci (30d)
                  </button>
                  <button
                    type="button"
                    onClick={() => lockDoorImmediately(lock.id)}
                    className="py-2 px-3 rounded-lg bg-primary text-on-primary text-[12px] font-bold text-center shadow-sm hover:bg-primary-container transition-colors min-h-[40px] cursor-pointer"
                  >
                    Kunci Rapat
                  </button>
                </div>
              </div>
            ))}

            {/* Katup Solenoid Pipa Utama Depan */}
            <div className="p-3.5 rounded-xl bg-surface-container-lowest shadow-sm flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-primary-fixed text-primary-container flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-[20px]">water_bottle</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[14px] font-bold text-on-surface truncate">
                    Katup Pipa Utama Depan
                  </span>
                  <span className="text-[12px] text-on-surface-variant truncate">
                    Solenoid S01 • Aliran Normal PDAM
                  </span>
                </div>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 flex-shrink-0 ${
                  mainValveOpen
                    ? 'bg-surface-container text-primary'
                    : 'bg-error-container text-on-error-container'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    mainValveOpen ? 'bg-tertiary' : 'bg-error'
                  }`}
                />
                {mainValveOpen ? 'TERBUKA' : 'TERTUTUP'}
              </span>
            </div>

            {/* Solenoid Area Cuci S03 */}
            <div
              className={`p-3.5 rounded-xl shadow-sm flex flex-col gap-2 ${
                s03ValveClosed ? 'bg-error-container/30' : 'bg-surface-container-lowest'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm ${
                      s03ValveClosed
                        ? 'bg-error text-on-error'
                        : 'bg-tertiary-container text-on-tertiary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {s03ValveClosed ? 'water_damage' : 'check_circle'}
                    </span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span
                      className={`text-[14px] font-bold truncate ${
                        s03ValveClosed ? 'text-on-error-container' : 'text-on-surface'
                      }`}
                    >
                      Solenoid Area Cuci (S03)
                    </span>
                    <span className="text-[11px] text-on-surface-variant truncate">
                      {s03ValveClosed
                        ? 'Proteksi Kebocoran Aktif Otomatis'
                        : 'Aliran Normal Terkendali'}
                    </span>
                  </div>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 flex-shrink-0 ${
                    s03ValveClosed
                      ? 'bg-error text-on-error'
                      : 'bg-tertiary-fixed text-on-tertiary-fixed'
                  }`}
                >
                  <span className="material-symbols-outlined text-[12px]">
                    {s03ValveClosed ? 'warning' : 'verified'}
                  </span>
                  {s03ValveClosed ? 'TERTUTUP' : 'TERBUKA'}
                </span>
              </div>
              {s03ValveClosed && (
                <div className="flex items-center justify-between pt-1 gap-2">
                  <span className="text-[11px] text-on-surface-variant flex items-center gap-1">
                    <span className="material-symbols-outlined text-[13px] text-error">info</span>
                    Dipicu sensor genangan air pukul 10:41 WIB
                  </span>
                  <button
                    type="button"
                    onClick={resetValveS03}
                    className="px-3 py-1.5 rounded-md bg-surface-container-lowest text-primary-container text-[11px] font-bold shadow-sm hover:bg-surface-container cursor-pointer shrink-0"
                  >
                    Reset Katup
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Bottom Desktop Split: Jadwal Otomasi + Live MQTT Log */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* ACTIVE AUTOMATION SCHEDULES */}
        <section className="lg:col-span-6 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-primary text-[18px]">schedule</span>
              <h2 className="text-[14px] text-on-surface font-bold">Jadwal Otomasi Berjalan</h2>
            </div>
            <span className="text-[11px] text-tertiary font-bold tabular-nums">
              {schedules.filter((s) => s.active).length} Aktif
            </span>
          </div>

          <div className="flex flex-col gap-2">
            {schedules.map((sch) => (
              <div
                key={sch.id}
                className="p-3.5 rounded-xl bg-surface-container-lowest shadow-sm flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      sch.accentType === 'secondary'
                        ? 'bg-secondary-fixed text-on-secondary-fixed-variant'
                        : 'bg-primary-fixed text-primary-container'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">{sch.iconName}</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[13px] font-bold text-on-surface truncate">
                      {sch.title}
                    </span>
                    <span className="text-[11px] text-on-surface-variant truncate">
                      {sch.description}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleSchedule(sch.id)}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold flex-shrink-0 cursor-pointer transition-colors ${
                    sch.active
                      ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                      : 'bg-surface-container text-on-surface-variant'
                  }`}
                >
                  {sch.active ? 'Aktif' : 'Nonaktif'}
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="w-full mt-1 py-3 px-4 rounded-xl bg-surface-container-high text-primary-container hover:bg-surface-container-highest transition-all flex items-center justify-center gap-2 text-[14px] font-bold shadow-sm active:scale-[0.99] cursor-pointer min-h-[46px]"
            >
              <span className="material-symbols-outlined text-[20px]">add_circle</span>
              <span>Tambah Rutinitas Otomasi Baru</span>
            </button>
          </div>
        </section>

        {/* REAL-TIME COMMAND EXECUTION LOG */}
        <section className="lg:col-span-6 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
                terminal
              </span>
              <h2 className="text-[14px] text-on-surface font-bold">
                Log Eksekusi Perintah MQTT Terakhir
              </h2>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-tertiary font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
              <span>Live Stream</span>
            </div>
          </div>

          <div className="rounded-xl bg-surface-container-lowest shadow-sm p-3.5 flex flex-col divide-y divide-surface-container">
            {mqttLogs.slice(0, 5).map((log) => (
              <div key={log.id} className="py-2.5 first:pt-0 last:pb-0 flex items-start gap-3">
                <span className="text-[10px] font-mono text-on-surface-variant pt-0.5 whitespace-nowrap tabular-nums">
                  {log.time}
                </span>
                <div className="flex flex-col min-w-0">
                  <span
                    className={`text-[12px] font-bold leading-tight ${logTitleColor(log.tone)}`}
                  >
                    {log.title}
                  </span>
                  <span className="text-[11px] text-on-surface-variant mt-0.5">{log.trigger}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Hardware Spec Footer Badge */}
      <footer className="mt-1 p-4 rounded-xl bg-surface-container-low text-center flex flex-col items-center gap-1.5">
        <div className="flex items-center gap-1.5 text-on-surface-variant">
          <span className="material-symbols-outlined text-[16px]">developer_board</span>
          <span className="text-[12px] font-bold text-on-surface">
            ESP32 8-Channel Relay Module Architecture
          </span>
        </div>
        <p className="text-[11px] text-on-surface-variant leading-relaxed max-w-md">
          RS485 Industrial Bus / Realtime MQTT Broker • Riset R&amp;D Widyatama University TerraWang
          Team
        </p>
        <div className="flex items-center gap-3 mt-1 text-[10px] text-on-surface-variant font-semibold">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-tertiary" /> Firmware v2.4.12
          </span>
          <span>•</span>
          <span>Node ID: RUMARA-RELAY-01</span>
        </div>
      </footer>

      {/* Add Schedule Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-4">
          <form
            onSubmit={handleAddSubmit}
            className="w-full max-w-md rounded-2xl bg-surface-container-lowest p-5 shadow-2xl flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-bold text-on-surface">Tambah Rutinitas Otomasi</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-lg hover:bg-surface-container text-on-surface-variant cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-on-surface" htmlFor="sch-title">
                Nama Rutinitas
              </label>
              <input
                id="sch-title"
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Contoh: Siram Tanaman Otomatis Pagi"
                className="h-11 px-3.5 rounded-xl bg-surface-container-low text-on-surface text-[14px] focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-on-surface" htmlFor="sch-desc">
                Pemicu &amp; Jadwal
              </label>
              <input
                id="sch-desc"
                type="text"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Contoh: ON 06:30 • Durasi 10 menit"
                className="h-11 px-3.5 rounded-xl bg-surface-container-low text-on-surface text-[14px] focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="flex-1 h-11 rounded-xl bg-surface-container text-on-surface font-semibold text-[13px] cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="flex-1 h-11 rounded-xl bg-primary-container text-on-primary font-bold text-[13px] shadow-sm cursor-pointer"
              >
                Simpan Rutinitas
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
