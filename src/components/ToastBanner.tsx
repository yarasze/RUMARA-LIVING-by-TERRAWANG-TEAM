import React from 'react';
import { useRumara } from '../context/RumaraContext';

export const ToastBanner: React.FC = () => {
  const { toast, dismissToast } = useRumara();
  if (!toast) return null;

  const toneStyles = {
    info: 'bg-inverse-surface text-inverse-on-surface',
    success: 'bg-tertiary-container text-on-tertiary',
    warning: 'bg-[#78350f] text-white',
    error: 'bg-error text-on-error',
  };

  const toneIcons = {
    info: 'sensors',
    success: 'check_circle',
    warning: 'warning',
    error: 'crisis_alert',
  };

  return (
    <div className="fixed bottom-20 lg:bottom-6 left-4 right-4 lg:left-auto lg:right-6 lg:w-96 z-50 pointer-events-auto">
      <div
        role="status"
        className={`p-3.5 rounded-xl shadow-xl flex items-start gap-3 transition-all ${toneStyles[toast.tone]}`}
      >
        <span className="material-symbols-outlined text-[22px] shrink-0 mt-0.5">
          {toneIcons[toast.tone]}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold leading-snug">{toast.title}</p>
          {toast.subtitle && (
            <p className="text-[11px] opacity-90 leading-snug mt-0.5">{toast.subtitle}</p>
          )}
        </div>
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Tutup notifikasi"
          className="p-1 rounded-lg hover:bg-white/15 transition-colors shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[16px]">close</span>
        </button>
      </div>
    </div>
  );
};
