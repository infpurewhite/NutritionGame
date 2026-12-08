import React from 'react';

export interface BiomeAtmosphereProps {
  worldIndex: number; // 0: Tierras Bajas (Amazonía), 1: Valles, 2: Altiplano
}

export const BiomeAtmosphere: React.FC<BiomeAtmosphereProps> = ({ worldIndex }) => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10 select-none">
      {worldIndex === 0 && (
        // Tierras Bajas: Tropical canopy mist & warm humidity haze
        <div className="absolute inset-0">
          <div className="absolute -top-1/4 -left-1/4 w-[150%] h-1/2 bg-gradient-to-b from-emerald-500/10 via-emerald-600/5 to-transparent blur-3xl opacity-60 animate-pulse duration-[6000ms]" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-teal-500/5 rounded-full blur-2xl" />
        </div>
      )}

      {worldIndex === 1 && (
        // Valles: Golden sunshine & floating fertile dust
        <div className="absolute inset-0">
          <div className="absolute -top-1/4 left-1/4 w-full h-1/2 bg-gradient-to-b from-amber-500/10 via-amber-600/5 to-transparent blur-3xl opacity-50" />
          <div className="absolute top-1/3 left-10 w-2 h-2 rounded-full bg-amber-400/40 blur-[1px] animate-ping duration-[4000ms]" />
          <div className="absolute top-2/3 right-16 w-1.5 h-1.5 rounded-full bg-amber-300/30 blur-[1px] animate-pulse duration-[3000ms]" />
        </div>
      )}

      {worldIndex === 2 && (
        // Altiplano: Cold crystalline high-altitude wind drift
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-t from-rose-950/20 via-transparent to-cyan-950/20 pointer-events-none" />
          <div className="absolute -top-10 -right-10 w-96 h-96 bg-cyan-400/5 rounded-full blur-3xl" />
          <div className="absolute top-1/4 right-1/4 w-1 h-1 rounded-full bg-white/60 blur-[0.5px] animate-pulse duration-[2000ms]" />
          <div className="absolute bottom-1/3 left-1/5 w-1 h-1 rounded-full bg-cyan-200/50 blur-[0.5px] animate-ping duration-[5000ms]" />
        </div>
      )}
    </div>
  );
};
