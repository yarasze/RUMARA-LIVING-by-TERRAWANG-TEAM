import React, { useState, useRef, useEffect } from 'react';
import { useRumara } from '../context/RumaraContext';

export const AppHeader: React.FC = () => {
  const { user, mqttConnected, logoutToAuth, setActiveTab, simulationScenario } = useRumara();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) {
      document.addEventListener('mousedown', handleOutside);
    }
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [menuOpen]);

  return (
    <header className="fixed top-0 inset-x-0 lg:left-64 z-40 pt-safe bg-surface/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(20,26,60,0.04)]">
      <div className="h-16 px-4 lg:px-8 flex items-center justify-between gap-2 max-w-7xl mx-auto">
        {/* Brand Identity (shown on mobile & tablet; sidebar shows brand on lg+) */}
        <button
          type="button"
          onClick={() => setActiveTab('beranda')}
          className="flex items-center gap-2.5 min-w-0 text-left lg:hidden cursor-pointer"
        >
          <div className="relative flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-primary-container to-secondary flex items-center justify-center shadow-md">
            <svg className="w-5 h-5 text-on-primary fill-current" viewBox="0 0 24 24">
              <path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3z" />
            </svg>
            <span className="material-symbols-outlined text-surface-container-lowest text-[12px] absolute -top-0.5 -right-0.5">
              sensors
            </span>
            {simulationScenario === 'leak' && (
              <span className="absolute bottom-1 right-1 w-2 h-2 rounded-full bg-error ring-1 ring-white" />
            )}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[17px] font-bold tracking-tight text-on-surface truncate leading-tight">
              RUMARA LIVING
            </span>
            <span className="text-[9.5px] leading-3 tracking-wide text-on-surface-variant font-semibold uppercase truncate">
              BY TERRAWANG TEAM · WIDYATAMA UNIVERSITY
            </span>
          </div>
        </button>

        {/* Desktop Context Title */}
        <div className="hidden lg:flex items-center gap-3 min-w-0">
          <span className="text-sm font-bold text-on-surface tracking-tight">
            Smart Home &amp; Building Health Monitoring
          </span>
          <span className="text-outline-variant">·</span>
          <span className="text-xs font-medium text-on-surface-variant">
            Node {user.esp32NodeId} · Stasiun Bandung Barat
          </span>
        </div>

        {/* Right Controls: MQTT Pill & User Profile Menu */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0 relative" ref={menuRef}>
          <div
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full ${
              mqttConnected
                ? 'bg-surface-container text-tertiary'
                : 'bg-error-container text-on-error-container'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                mqttConnected ? 'bg-tertiary-container animate-pulse' : 'bg-error'
              }`}
            />
            <span className="text-[10px] font-semibold hidden sm:inline-block whitespace-nowrap">
              {mqttConnected ? 'MQTT Terhubung' : 'Terputus'}
            </span>
            <span className="text-[10px] font-semibold sm:hidden whitespace-nowrap">MQTT</span>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-full bg-surface-container-high hover:bg-surface-container-highest transition-colors min-h-[40px] cursor-pointer"
            aria-expanded={menuOpen}
            aria-label="Menu akun pengguna"
          >
            <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-on-primary text-[17px]">person</span>
            </div>
            <span className="text-[12px] text-on-surface font-semibold max-w-[68px] truncate">
              {user.shortName}
            </span>
            <span className="material-symbols-outlined text-[15px] text-on-surface-variant">
              expand_more
            </span>
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-12 w-64 rounded-2xl bg-surface-container-lowest shadow-xl border border-outline-variant/40 p-3 z-50 flex flex-col gap-2">
              <div className="px-2 py-1.5 border-b border-surface-container">
                <p className="text-sm font-bold text-on-surface truncate">{user.name}</p>
                <p className="text-[11px] text-on-surface-variant truncate">{user.role}</p>
                <p className="text-[10px] font-mono text-primary mt-1">
                  ESP32 ID: {user.esp32NodeId}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  logoutToAuth('login');
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left text-xs font-semibold text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px] text-primary">login</span>
                <span>Layar Masuk / Ganti Akun</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  logoutToAuth('register');
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left text-xs font-semibold text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px] text-tertiary">chat</span>
                <span>Daftar &amp; Verifikasi WA OTP</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
