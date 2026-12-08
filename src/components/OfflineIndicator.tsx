import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      id="offline-banner"
      role="status"
      className="mx-3 mb-1.5 z-30 shrink-0 flex items-center gap-2 rounded-xl bg-amber-950/95 border border-amber-500/40 px-3 py-1.5 text-[11px] font-medium text-amber-100 shadow-lg backdrop-blur-md"
    >
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
      </span>
      <WifiOff className="w-3.5 h-3.5 text-amber-300 shrink-0" />
      <p className="truncate">
        <span className="font-bold text-stone-100">Modo Offline:</span> Progreso guardado en memoria local.
      </p>
    </div>
  );
};
