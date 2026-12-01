import React from 'react';
import { useRumara } from '../context/RumaraContext';
import { TabId } from '../types/rumara';

interface NavItem {
  id: TabId;
  label: string;
  icon: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'beranda', label: 'Beranda', icon: 'home' },
  { id: 'monitor', label: 'Monitor', icon: 'query_stats' },
  { id: 'peta', label: 'Peta', icon: 'map' },
  { id: 'kualitas', label: 'Kualitas', icon: 'water_drop' },
  { id: 'pipa', label: 'Pipa', icon: 'plumbing' },
  { id: 'otomasi', label: 'Otomasi', icon: 'toggle_on' },
  { id: 'denah', label: 'Denah', icon: 'floor_lamp' },
  { id: 'notifikasi', label: 'Notifikasi', icon: 'notifications' },
];

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, unreadCount, simulationScenario, user } = useRumara();

  return (
    <>
      {/* Mobile / Tablet Fixed Bottom Tab Bar */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 pb-safe bg-surface/95 backdrop-blur-xl shadow-[0_-2px_12px_rgba(20,26,60,0.06)] border-t border-surface-container-high/60"
        aria-label="Navigasi utama"
      >
        <div className="flex items-center h-16 px-1 overflow-x-auto no-scrollbar justify-between gap-0.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center min-w-[48px] flex-1 h-14 py-1 px-1 rounded-xl transition-all cursor-pointer shrink-0 ${
                  isActive
                    ? 'text-primary-container font-bold bg-primary-fixed/40'
                    : 'text-on-surface-variant hover:text-on-surface font-medium'
                }`}
              >
                <div className="relative flex items-center justify-center">
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      isActive ? 'material-symbols-filled' : ''
                    }`}
                  >
                    {item.icon}
                  </span>
                  {item.id === 'notifikasi' && unreadCount > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-error text-on-error text-[9px] font-bold flex items-center justify-center shadow-sm">
                      {unreadCount}
                    </span>
                  )}
                </div>
                <span className="text-[10px] leading-tight truncate mt-0.5">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Desktop Left Navigation Rail (lg+) */}
      <aside
        className="hidden lg:flex fixed top-0 left-0 bottom-0 w-64 bg-surface-container-lowest border-r border-surface-container-high z-50 flex-col justify-between p-4"
        aria-label="Navigasi desktop"
      >
        <div className="flex flex-col gap-6">
          {/* Brand Block */}
          <button
            type="button"
            onClick={() => setActiveTab('beranda')}
            className="flex items-center gap-3 p-2 rounded-xl text-left hover:bg-surface-container-low transition-colors cursor-pointer"
          >
            <div className="relative flex-shrink-0 w-11 h-11 rounded-xl bg-gradient-to-br from-primary-container to-secondary flex items-center justify-center shadow-md">
              <svg className="w-6 h-6 text-on-primary fill-current" viewBox="0 0 24 24">
                <path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3z" />
              </svg>
              <span className="material-symbols-outlined text-surface-container-lowest text-[13px] absolute -top-0.5 -right-0.5">
                sensors
              </span>
              {simulationScenario === 'leak' && (
                <span className="absolute bottom-1 right-1 w-2 h-2 rounded-full bg-error ring-1 ring-white" />
              )}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-lg font-extrabold tracking-tight text-on-surface leading-none">
                RUMARA LIVING
              </span>
              <span className="text-[10px] tracking-wide text-on-surface-variant font-semibold uppercase mt-1 truncate">
                Terrawang · Widyatama
              </span>
            </div>
          </button>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition-all cursor-pointer ${
                    isActive
                      ? 'bg-primary-container text-on-primary font-bold shadow-sm'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface font-semibold'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`material-symbols-outlined text-[20px] ${
                        isActive ? 'material-symbols-filled' : ''
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </div>
                  {item.id === 'notifikasi' && unreadCount > 0 && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        isActive ? 'bg-on-primary text-primary-container' : 'bg-error text-on-error'
                      }`}
                    >
                      {unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Gateway Status Footer */}
        <div className="p-3.5 rounded-xl bg-surface-container-low flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-on-surface uppercase tracking-wider">
              Gateway ESP32
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-tertiary">
              <span className="w-1.5 h-1.5 rounded-full bg-tertiary-container animate-pulse" />
              TLS Aktif
            </span>
          </div>
          <p className="text-[11px] text-on-surface-variant leading-snug">
            Node {user.esp32NodeId} tersinkronisasi via broker MQTT · Latensi 38 ms
          </p>
        </div>
      </aside>
    </>
  );
};
