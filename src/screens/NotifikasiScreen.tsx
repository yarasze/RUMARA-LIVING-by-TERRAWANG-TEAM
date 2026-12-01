import React, { useState } from 'react';
import { useRumara } from '../context/RumaraContext';

type NotifFilter = 'all' | 'critical' | 'warning' | 'info';

export const NotifikasiScreen: React.FC = () => {
  const {
    notifications,
    unreadCount,
    markAllNotificationsRead,
    clearYesterdayNotifications,
    dismissNotification,
    closeEmergencyValveS03,
    s03ValveClosed,
    startWaterPump,
    pumpRunning,
    setActiveTab,
    setSelectedSensorId,
    showToast,
  } = useRumara();

  const [filter, setFilter] = useState<NotifFilter>('all');

  const activeItems = notifications.filter((n) => !n.dismissed);
  const filteredItems =
    filter === 'all' ? activeItems : activeItems.filter((n) => n.severity === filter);

  const countAll = activeItems.length;
  const countCritical = activeItems.filter((n) => n.severity === 'critical').length;
  const countWarning = activeItems.filter((n) => n.severity === 'warning').length;
  const countInfo = activeItems.filter((n) => n.severity === 'info').length;

  const urgentGroup = filteredItems.filter((n) => n.group === 'urgent');
  const earlierGroup = filteredItems.filter((n) => n.group === 'earlier');
  const yesterdayGroup = filteredItems.filter((n) => n.group === 'yesterday');

  const goToFloorplanSensor = (sensorId: 'S03' | 'S01' | 'S02' | 'S04' | 'S05' = 'S03') => {
    setSelectedSensorId(sensorId);
    setActiveTab('peta');
  };

  return (
    <div className="flex flex-col w-full gap-5">
      {/* Top Ambient Glow */}
      <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-error/40 via-secondary-container/30 to-primary/40 opacity-75" />

      {/* SUB-HEADER / PAGE TITLE */}
      <div className="flex flex-col gap-2">
        <div className="inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-full bg-primary-fixed/60 text-on-primary-fixed-variant">
          <span className="material-symbols-outlined text-[14px]">sensors</span>
          <span className="text-[11px] font-bold uppercase tracking-wider">
            Sistem Diagnostik &amp; Telemetri Terpusat
          </span>
        </div>
        <div className="flex flex-col">
          <h1 className="text-[24px] leading-8 text-on-surface font-extrabold tracking-tight">
            Pusat Notifikasi &amp; Peringatan
          </h1>
          <p className="text-[13px] text-on-surface-variant mt-1 leading-relaxed">
            Pemantauan insiden real-time, anomali sensor, dan log pemeliharaan hunian secara
            terpadu.
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex items-center gap-2 pt-1 max-w-md">
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="flex-1 flex items-center justify-center gap-1.5 h-10 px-3 rounded-lg bg-surface-container-high text-primary hover:bg-surface-variant transition-colors shadow-sm cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">done_all</span>
            <span className="text-[12px] font-bold">
              {unreadCount === 0 ? 'Semua Telah Dibaca' : 'Tandai Semua Dibaca'}
            </span>
          </button>
          <button
            type="button"
            onClick={clearYesterdayNotifications}
            className="flex items-center justify-center h-10 px-3.5 rounded-lg bg-surface-container-low text-on-surface-variant hover:text-error hover:bg-error-container transition-colors shadow-sm cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">delete_sweep</span>
            <span className="text-[12px] font-semibold ml-1">Bersihkan</span>
          </button>
        </div>
      </div>

      {/* UNREAD CRITICAL SUMMARY BANNER */}
      {unreadCount > 0 && (
        <div className="relative overflow-hidden rounded-xl bg-error-container/40 p-4 shadow-sm flex flex-col gap-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-error text-on-error flex items-center justify-center flex-shrink-0 animate-pulse">
                <span className="material-symbols-outlined text-[20px]">crisis_alert</span>
              </div>
              <div>
                <div className="text-[14px] font-bold text-on-surface tabular-nums">
                  {unreadCount} Notifikasi Belum Dibaca
                </div>
                <div className="text-[11px] text-on-error-container font-semibold">
                  Tindakan darurat diperlukan
                </div>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-error text-on-error text-[10px] font-bold tracking-wide uppercase shrink-0">
              PERLU TINDAKAN
            </span>
          </div>
          <p className="text-[13px] text-on-surface-variant leading-snug">
            Anomali pada jalur fluida dan sensor gas membutuhkan respons segera dari penghuni untuk
            mencegah risiko lanjutan.
          </p>
          <button
            type="button"
            onClick={() => goToFloorplanSensor('S03')}
            className="inline-flex items-center justify-center gap-2 w-full sm:w-fit sm:px-5 h-11 rounded-lg bg-error text-on-error text-[12px] font-bold hover:brightness-110 active:scale-[0.99] transition-all shadow-md cursor-pointer"
          >
            <span>Tinjau di Peta Denah Interaktif</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </div>
      )}

      {/* FILTER PILLS */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 tabular-nums">
        {[
          { key: 'all' as const, label: 'Semua', count: countAll, dot: null, badgeCls: 'bg-surface-container-lowest text-primary' },
          { key: 'critical' as const, label: 'Kritis', count: countCritical, dot: 'bg-error', badgeCls: 'bg-error-container text-on-error-container' },
          { key: 'warning' as const, label: 'Peringatan', count: countWarning, dot: 'bg-secondary-container', badgeCls: 'bg-surface-variant text-on-surface-variant' },
          { key: 'info' as const, label: 'Informasi', count: countInfo, dot: 'bg-primary', badgeCls: 'bg-primary-fixed text-on-primary-fixed' },
        ].map((pill) => {
          const active = filter === pill.key;
          return (
            <button
              key={pill.key}
              type="button"
              onClick={() => setFilter(pill.key)}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-bold flex-shrink-0 shadow-sm flex items-center gap-1.5 transition-all cursor-pointer ${
                active
                  ? 'bg-primary-container text-on-primary'
                  : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              {pill.dot && <span className={`w-2 h-2 rounded-full ${pill.dot}`} />}
              <span>{pill.label}</span>
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${pill.badgeCls}`}>
                {pill.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* NOTIFICATION LIST */}
      <div className="flex flex-col gap-6">
        {filteredItems.length === 0 && (
          <div className="p-8 rounded-2xl bg-surface-container-lowest text-center flex flex-col items-center gap-2 shadow-sm">
            <span className="material-symbols-outlined text-[36px] text-tertiary">
              notifications_paused
            </span>
            <p className="text-[15px] font-bold text-on-surface">
              Tidak ada notifikasi pada kategori ini
            </p>
            <p className="text-[13px] text-on-surface-variant">
              Seluruh sensor ESP32 tetap memantau properti secara real-time.
            </p>
          </div>
        )}

        {/* GROUP 1: URGENT */}
        {urgentGroup.length > 0 && (
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-error opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-error" />
                </span>
                <h2 className="text-[14px] font-bold text-on-surface tracking-tight uppercase">
                  Hari Ini — Perlu Tindakan Segera
                </h2>
              </div>
              <span className="text-[11px] text-error font-bold tabular-nums">
                {urgentGroup.length} Isu Aktif
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {urgentGroup.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl bg-surface-container-lowest p-4 shadow-md flex flex-col justify-between gap-3"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-full bg-error text-on-error text-[10px] font-extrabold tracking-wide">
                          {item.badgeLabel}
                        </span>
                        {item.secondaryBadge && (
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              item.id === 'notif-2'
                                ? 'bg-secondary text-on-secondary'
                                : 'bg-secondary-container/20 text-secondary-container'
                            }`}
                          >
                            {item.secondaryBadge}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-on-surface-variant flex items-center gap-1 flex-shrink-0">
                        <span className="material-symbols-outlined text-[14px]">schedule</span>
                        <span>{item.timeLabel}</span>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container text-on-surface-variant text-[11px] font-medium">
                      <span
                        className={`material-symbols-outlined text-[15px] ${
                          item.id === 'notif-2' ? 'text-secondary' : 'text-primary'
                        }`}
                      >
                        {item.sensorIcon}
                      </span>
                      <span className="truncate">
                        Sensor: <strong>{item.sensorHighlight}</strong> {item.sensorLabel}
                      </span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        {item.titleIcon && (
                          <span
                            className={`material-symbols-outlined text-[20px] flex-shrink-0 ${
                              item.id === 'notif-2' ? 'text-secondary' : 'text-error'
                            }`}
                          >
                            {item.titleIcon}
                          </span>
                        )}
                        <h3 className="text-[18px] font-bold text-on-surface leading-tight">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-[13px] text-on-surface-variant leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {item.hasSparkline && (
                      <div className="p-2.5 rounded-lg bg-error-container/30 flex items-center justify-between gap-3">
                        <div className="flex flex-col tabular-nums">
                          <span className="text-[10px] text-on-surface-variant uppercase font-semibold">
                            Anomali Fluktuasi Aliran
                          </span>
                          <span className="text-[20px] font-extrabold text-error">
                            14.8 <span className="text-xs font-normal">L/min</span>
                          </span>
                        </div>
                        <svg className="w-32 h-9 text-error" fill="none" viewBox="0 0 120 30">
                          <path
                            d="M0 25 L20 23 L40 24 L55 20 L70 8 L85 10 L100 4 L120 2"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2.5"
                          />
                          <circle cx="120" cy="2" fill="currentColor" r="3" />
                        </svg>
                      </div>
                    )}

                    {item.hasInterlockBox && (
                      <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-surface-container-low text-on-surface">
                        <span className="material-symbols-outlined text-tertiary text-[20px]">
                          check_circle
                        </span>
                        <div className="flex flex-col">
                          <span className="text-[11px] font-bold text-on-surface">
                            Katup Gas Dapur: TERPUTUS (Aman)
                          </span>
                          <span className="text-[11px] text-on-surface-variant">
                            Solenoid SV-G1 terputus via hardware safety loop
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  {item.id === 'notif-1' ? (
                    <div className="flex flex-col gap-2 pt-1">
                      <button
                        type="button"
                        disabled={item.valveClosed && s03ValveClosed}
                        onClick={closeEmergencyValveS03}
                        className={`flex items-center justify-center gap-2 w-full h-11 rounded-lg font-bold text-[12px] shadow-md transition-all cursor-pointer ${
                          item.valveClosed
                            ? 'bg-tertiary-container text-on-tertiary'
                            : 'bg-error text-on-error hover:bg-error/90'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          {item.valveClosed ? 'check_circle' : 'valve'}
                        </span>
                        <span>
                          {item.valveClosed
                            ? 'Katup Solenoid Ditutup (Aman)'
                            : 'Tutup Katup Solenoid Darurat'}
                        </span>
                      </button>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => goToFloorplanSensor('S03')}
                          className="flex-1 flex items-center justify-center gap-1.5 h-10 rounded-lg bg-surface-container-high text-primary text-[12px] font-semibold hover:bg-surface-variant transition-colors cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[16px]">map</span>
                          <span>Lihat di Denah</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => dismissNotification(item.id)}
                          className="h-10 px-3.5 rounded-lg bg-surface-container-low text-on-surface-variant text-[12px] font-medium hover:text-on-surface transition-colors cursor-pointer"
                        >
                          Abaikan
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          showToast(
                            'Status Katup Gas SV-G1: TERPUTUS',
                            'Hardware safety loop terkonfirmasi aman via MQTT',
                            'success'
                          )
                        }
                        className="flex-1 flex items-center justify-center gap-1.5 h-10 rounded-lg bg-secondary-container text-on-secondary-container text-[12px] font-bold shadow hover:brightness-110 transition-all cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">verified_user</span>
                        <span>Cek Status Katup</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => goToFloorplanSensor('S01')}
                        className="flex items-center justify-center gap-1 h-10 px-3.5 rounded-lg bg-surface-container-high text-primary text-[12px] font-semibold hover:bg-surface-variant transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">explore</span>
                        <span>Denah</span>
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {/* GROUP 2: EARLIER TODAY */}
        {earlierGroup.length > 0 && (
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary-container" />
                <h2 className="text-[14px] font-bold text-on-surface tracking-tight uppercase">
                  Hari Ini — Riwayat Siklus Pagi
                </h2>
              </div>
              <span className="text-[11px] text-on-surface-variant tabular-nums">
                {earlierGroup.length} Peristiwa
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
              {earlierGroup.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl bg-surface-container-lowest p-4 shadow-sm flex flex-col justify-between gap-3"
                >
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            item.severity === 'critical'
                              ? 'bg-error-container text-on-error-container'
                              : 'bg-secondary-container/20 text-secondary'
                          }`}
                        >
                          {item.badgeLabel}
                        </span>
                        {item.secondaryBadge && (
                          <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-tertiary text-[10px] font-bold flex items-center gap-0.5">
                            <span className="material-symbols-outlined text-[12px]">task_alt</span>
                            {item.secondaryBadge}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-on-surface-variant flex items-center gap-1 shrink-0">
                        <span className="material-symbols-outlined text-[14px]">schedule</span>
                        <span>{item.timeLabel}</span>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container text-on-surface-variant text-[11px]">
                      <span className="material-symbols-outlined text-[15px] text-primary">
                        {item.sensorIcon}
                      </span>
                      <span className="truncate">
                        Sensor: <strong>{item.sensorHighlight}</strong> {item.sensorLabel}
                      </span>
                    </div>

                    <h3 className="text-[17px] font-bold text-on-surface leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-[13px] text-on-surface-variant leading-relaxed">
                      {item.description}
                    </p>

                    {item.hasTankProgress && (
                      <div className="flex flex-col gap-1 bg-surface-container-low p-2.5 rounded-lg tabular-nums">
                        <div className="flex justify-between items-center text-[11px]">
                          <span className="text-on-surface-variant">Volume Cadangan Toren</span>
                          <span className="font-bold text-secondary">
                            {pumpRunning ? '78% (Mengisi)' : '21% (210 Liter / 1000L)'}
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
                          <div
                            className="h-full bg-secondary-container rounded-full transition-all"
                            style={{ width: pumpRunning ? '78%' : '21%' }}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {item.hasTankProgress && (
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={startWaterPump}
                        className="flex-1 flex items-center justify-center gap-1.5 h-10 rounded-lg bg-primary-container text-on-primary text-[12px] font-bold shadow hover:brightness-110 transition-all cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">water_pump</span>
                        <span>{pumpRunning ? 'Pompa Aktif (Mengisi)' : 'Nyalakan Pompa Sekarang'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => goToFloorplanSensor('S04')}
                        aria-label="Buka denah"
                        className="flex items-center justify-center h-10 px-3 rounded-lg bg-surface-container-high text-primary font-semibold hover:bg-surface-variant transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">map</span>
                      </button>
                    </div>
                  )}

                  {item.hasExhaustStatus && (
                    <div className="flex items-center justify-between pt-1">
                      <div className="inline-flex items-center gap-1.5 text-tertiary text-[11px] font-bold">
                        <span className="material-symbols-outlined text-[16px]">mode_fan</span>
                        <span>Exhaust Fan Beroperasi (100%)</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab('denah')}
                        className="flex items-center gap-1 text-primary text-[12px] font-bold hover:underline cursor-pointer"
                      >
                        <span>Lihat Denah</span>
                        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                      </button>
                    </div>
                  )}

                  {item.hasVoltageButton && (
                    <button
                      type="button"
                      onClick={() => setActiveTab('monitor')}
                      className="flex items-center justify-center gap-1.5 w-full h-10 rounded-lg bg-surface-container text-on-surface text-[12px] font-semibold hover:bg-surface-container-high transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">query_stats</span>
                      <span>Detail Riwayat Tegangan</span>
                    </button>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {/* GROUP 3: YESTERDAY & ARCHIVE */}
        {yesterdayGroup.length > 0 && (
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-outline-variant" />
                <h2 className="text-[14px] font-bold text-on-surface tracking-tight uppercase">
                  Kemarin &amp; Arsip 24 Jam Terakhir
                </h2>
              </div>
              <span className="text-[11px] text-on-surface-variant tabular-nums">
                {yesterdayGroup.length} Log Terverifikasi
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
              {yesterdayGroup.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl bg-surface-container-lowest p-4 shadow-sm flex flex-col gap-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        item.severity === 'warning'
                          ? 'bg-secondary-container/20 text-secondary'
                          : 'bg-primary-fixed text-on-primary-fixed-variant'
                      }`}
                    >
                      {item.badgeLabel}
                    </span>
                    <span className="text-[11px] text-on-surface-variant">{item.timeLabel}</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container text-on-surface-variant text-[11px]">
                    <span className="material-symbols-outlined text-[15px] text-primary">
                      {item.sensorIcon}
                    </span>
                    <span className="truncate">
                      <strong>{item.sensorHighlight}</strong> {item.sensorLabel}
                    </span>
                  </div>
                  <h3 className="text-[17px] font-bold text-on-surface leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-on-surface-variant leading-relaxed">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* MAINTENANCE TIPS SECTION */}
      <div className="rounded-xl bg-surface-container-low p-4 flex flex-col gap-3 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[22px]">lightbulb</span>
          <h2 className="text-[18px] font-bold text-on-surface">
            Panduan Siaga &amp; Pemeliharaan
          </h2>
        </div>
        <p className="text-[13px] text-on-surface-variant">
          Lakukan tindakan preventif berkala untuk menjaga keandalan perangkat otomasi dan keamanan
          seluruh penghuni Rumara Living.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-2.5 pt-1">
          <div className="p-3 rounded-lg bg-surface-container-lowest flex items-start gap-3 shadow-sm">
            <div className="w-8 h-8 rounded-lg bg-primary-fixed flex items-center justify-center text-primary flex-shrink-0">
              <span className="material-symbols-outlined text-[18px]">bolt</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[12px] font-bold text-on-surface">Kelistrikan Hunian</span>
              <span className="text-[12px] text-on-surface-variant leading-snug">
                Cek saklar MCB utama dan kondisi stabilizer tegangan tiap 6 bulan untuk mencegah
                trip mendadak.
              </span>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-surface-container-lowest flex items-start gap-3 shadow-sm">
            <div className="w-8 h-8 rounded-lg bg-surface-variant flex items-center justify-center text-secondary flex-shrink-0">
              <span className="material-symbols-outlined text-[18px]">water_drop</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[12px] font-bold text-on-surface">Instalasi &amp; Pipa Air</span>
              <span className="text-[12px] text-on-surface-variant leading-snug">
                Rutin periksa kebersihan solenoid valve &amp; kalibrasi sensor pelampung toren air
                setiap triwulan.
              </span>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-surface-container-lowest flex items-start gap-3 shadow-sm">
            <div className="w-8 h-8 rounded-lg bg-error-container flex items-center justify-center text-error flex-shrink-0">
              <span className="material-symbols-outlined text-[18px]">propane</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[12px] font-bold text-on-surface">Sensor Gas Dapur</span>
              <span className="text-[12px] text-on-surface-variant leading-snug">
                Uji responsif probe sensor MQ-2 dengan pemantik tanpa api dan ganti sil regulator
                tabung kompor berkala.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
