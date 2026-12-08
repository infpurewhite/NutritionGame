import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mountain,
  Wind,
  Droplets,
  Activity,
  ArrowUp,
  ArrowDown,
  Navigation,
  ChevronDown,
  ChevronUp,
  Flame,
  ShieldAlert,
  Sparkles,
  Zap,
  Lock,
} from 'lucide-react';
import { useAdaptiveDifficulty } from '../hooks/useAdaptiveDifficulty';
import { retroAudio } from '../utils/retroAudio';
import { haptics } from '../utils/haptics';

export interface RetroAltimeterHUDProps {
  currentAltitude: number;
  activeSectorName?: string;
  avatarEmoji?: string;
  avatarName?: string;
  onJumpToSummit?: () => void;
  onJumpToAvatar?: () => void;
  onJumpToBase?: () => void;
  isSummitUnlocked?: boolean;
  stamina?: number;
  streakMultiplier?: number;
  completedMissionsCount?: number;
  totalMissionsCount?: number;
  onOpenLiveOps?: () => void;
  onReplenishStamina?: () => void;
  className?: string;
}

export const RetroAltimeterHUD: React.FC<RetroAltimeterHUDProps> = ({
  currentAltitude,
  activeSectorName,
  avatarEmoji = '🐻',
  avatarName = 'Chasqui',
  onJumpToSummit,
  onJumpToAvatar,
  onJumpToBase,
  isSummitUnlocked = false,
  stamina = 100,
  streakMultiplier = 1.0,
  completedMissionsCount = 0,
  totalMissionsCount = 3,
  onOpenLiveOps,
  onReplenishStamina,
  className = '',
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const difficultyState = useAdaptiveDifficulty(currentAltitude);
  const { barometrics, tier, tierName, tierSubtitle, accentColor, triviaDifficulty } =
    difficultyState;

  // Percentage for the thermometer column (140m = 0%, 3812m = 100%)
  const minAlt = 140;
  const maxAlt = 3812;
  const altitudePercent = Math.min(
    100,
    Math.max(0, ((currentAltitude - minAlt) / (maxAlt - minAlt)) * 100)
  );

  // Biological hypoxia classification based on simulated pO2
  const getHypoxiaStatus = (pO2: number) => {
    if (pO2 >= 135) return { label: 'Normoxia Plena', color: 'text-emerald-400', badge: 'bg-emerald-950/80 border-emerald-500/50' };
    if (pO2 >= 115) return { label: 'Hipoxia Leve', color: 'text-cyan-400', badge: 'bg-cyan-950/80 border-cyan-500/50' };
    if (pO2 >= 100) return { label: 'Hipoxia Moderada', color: 'text-amber-400', badge: 'bg-amber-950/80 border-amber-500/50' };
    return { label: 'Hipoxia Severa', color: 'text-rose-400', badge: 'bg-rose-950/80 border-rose-500/50' };
  };

  const hypoxia = getHypoxiaStatus(barometrics.inspiredPO2);

  return (
    <aside
      id="retro-altimeter-hud"
      aria-label="Altímetro y Barómetro Retro"
      className={`select-none transition-all duration-200 ${className}`}
    >
      {/* Outer SMB3 Beveled Chassis */}
      <div className="rounded-2xl bg-[#0c0806]/95 border-4 border-[#3a281e] shadow-[0_8px_0_#1a100a] p-3 text-stone-100 backdrop-blur-md">
        {/* Header Ribbon & Minimize Toggle */}
        <div className="flex items-center justify-between gap-2 border-b-2 border-[#2b1c14] pb-2">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-amber-500 text-stone-950 flex items-center justify-center font-mono font-black text-xs border border-yellow-200">
              ⏏
            </div>
            <div>
              <span className="text-[10px] font-mono font-black uppercase text-amber-400 tracking-wider block leading-tight">
                BARÓMETRO RETRO
              </span>
              <span className="text-[9px] font-mono text-stone-400 leading-none">
                HUD Topológico
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              retroAudio.playStepSound();
              haptics.trigger('light');
              setIsExpanded((prev) => !prev);
            }}
            className="p-1 rounded-lg bg-[#1f150f] hover:bg-[#2e1f16] text-stone-400 hover:text-amber-300 border border-[#3e271a] transition cursor-pointer"
            title={isExpanded ? 'Minimizar HUD' : 'Expandir HUD'}
            aria-label={isExpanded ? 'Minimizar HUD' : 'Expandir HUD'}
          >
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Compact Bar (always visible) */}
        <div className="flex items-center justify-between gap-3 pt-2">
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg sm:text-xl font-mono font-black text-amber-200 tracking-tight">
              {barometrics.altitudeMeters.toLocaleString()}
            </span>
            <span className="text-[10px] font-mono font-bold text-amber-500">msnm</span>
          </div>

          {/* Simulated O2 Pill */}
          <div className={`px-2 py-0.5 rounded-full border text-[10px] font-mono font-bold flex items-center gap-1 ${hypoxia.badge} ${hypoxia.color}`}>
            <Wind className="w-3 h-3 animate-pulse" />
            <span>{barometrics.o2FractionPercent}% O₂</span>
          </div>
        </div>

        {/* LiveOps & Altitudinal Stamina Status Strip */}
        <div className="pt-2 pb-1 space-y-1.5 border-t border-[#291b12] mt-2">
          {/* Stamina / Resistencia Bar */}
          <div className="flex items-center justify-between text-[9.5px] font-mono">
            <div className="flex items-center gap-1">
              <Zap className={`w-3 h-3 ${stamina <= 20 ? 'text-rose-400 animate-bounce' : 'text-amber-400'}`} />
              <span className="font-bold text-stone-300">Resistencia:</span>
              <span className={`font-black ${stamina <= 20 ? 'text-rose-400' : 'text-amber-200'}`}>
                {stamina}%
              </span>
            </div>
            {currentAltitude > 3000 && (
              <span className="text-[8.5px] font-bold px-1 rounded bg-rose-950/80 text-rose-300 border border-rose-600/40 animate-pulse">
                Hipoxia x2.5
              </span>
            )}
          </div>

          <div className="h-1.5 w-full bg-[#1b120c] rounded-full overflow-hidden border border-[#3e2617]">
            <div
              className={`h-full transition-all duration-300 ${
                stamina > 50
                  ? 'bg-gradient-to-r from-amber-500 to-emerald-400'
                  : stamina > 20
                  ? 'bg-amber-500'
                  : 'bg-rose-500 animate-pulse'
              }`}
              style={{ width: `${stamina}%` }}
            />
          </div>

          {/* Interactive LiveOps Mission Badge */}
          {onOpenLiveOps && (
            <button
              onClick={() => {
                retroAudio.playStageEnterSound();
                haptics.trigger('selection');
                onOpenLiveOps();
              }}
              className="w-full mt-1 px-2 py-1.5 rounded-xl bg-gradient-to-r from-[#20140c] via-[#2c1b10] to-[#20140c] hover:border-amber-500/70 border border-amber-600/40 flex items-center justify-between text-[9.5px] font-mono cursor-pointer transition shadow-xs group"
              title="Abrir Misiones del Chasqui y Resistencia en Altura"
            >
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping shrink-0" />
                <span className="text-amber-200 font-bold group-hover:text-amber-100">
                  Misiones: {completedMissionsCount}/{totalMissionsCount}
                </span>
              </div>
              <span className="px-1.5 py-0.2 rounded-md bg-orange-950/90 text-orange-300 border border-orange-500/40 flex items-center gap-0.5 font-black">
                <Flame className="w-2.5 h-2.5 fill-orange-400 text-orange-400" />
                <span>x{streakMultiplier}</span>
              </span>
            </button>
          )}
        </div>

        {/* Expandable Technical Panel */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="overflow-hidden pt-3 space-y-3"
            >
              {/* Thermometer Column Layout */}
              <div className="flex items-stretch gap-2.5 bg-[#140e0a] p-2.5 rounded-xl border-2 border-[#2b1c14]">
                {/* Vertical Pixel Mercury Column */}
                <div className="w-4 bg-[#1f140e] rounded-full border-2 border-[#4a2e1c] p-0.5 relative flex flex-col justify-end overflow-hidden shadow-inner shrink-0">
                  {/* Mercury Fluid Filling from Bottom */}
                  <motion.div
                    className="w-full rounded-full transition-all duration-300"
                    style={{
                      height: `${altitudePercent}%`,
                      background:
                        tier === 'summit'
                          ? 'linear-gradient(to top, #f59e0b, #e11d48)'
                          : tier === 'intermediate'
                          ? 'linear-gradient(to top, #10b981, #f59e0b)'
                          : 'linear-gradient(to top, #064e3b, #10b981)',
                    }}
                  />
                  {/* Tick Marks */}
                  <div className="absolute inset-0 flex flex-col justify-between py-1 pointer-events-none opacity-40">
                    <div className="w-full h-0.5 bg-white/70" />
                    <div className="w-full h-0.5 bg-white/70" />
                    <div className="w-full h-0.5 bg-white/70" />
                    <div className="w-full h-0.5 bg-white/70" />
                  </div>
                </div>

                {/* Orographic Details */}
                <div className="flex-1 min-w-0 space-y-1 text-[11px] font-mono">
                  {/* Active Sector Name */}
                  {activeSectorName && (
                    <div className="truncate text-amber-100 font-bold text-xs">
                      📍 {activeSectorName}
                    </div>
                  )}

                  {/* pO2 Gauge */}
                  <div className="flex items-center justify-between text-[10px] text-stone-300">
                    <span className="text-stone-400">Presión pO₂:</span>
                    <span className="font-bold text-amber-200">
                      {barometrics.inspiredPO2} mmHg
                    </span>
                  </div>

                  {/* Atmospheric Pressure */}
                  <div className="flex items-center justify-between text-[10px] text-stone-300">
                    <span className="text-stone-400">Presión Pb:</span>
                    <span className="font-bold text-stone-200">
                      {barometrics.pbMmHg} mmHg
                    </span>
                  </div>

                  {/* Hypoxia Condition */}
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-stone-400">Estado Celular:</span>
                    <span className={`font-bold ${hypoxia.color}`}>
                      {hypoxia.label}
                    </span>
                  </div>
                </div>
              </div>

              {/* Adaptive Friction Tier Badge */}
              <div
                className="p-2 rounded-xl border-2 text-[10px] font-mono space-y-0.5"
                style={{
                  borderColor: `${accentColor}55`,
                  backgroundColor: `${accentColor}15`,
                }}
              >
                <div className="flex items-center justify-between font-black uppercase" style={{ color: accentColor }}>
                  <span>{tierName}</span>
                  <span className="text-[9px] px-1.5 py-0.2 rounded bg-black/40 border border-white/10">
                    {triviaDifficulty.toUpperCase()}
                  </span>
                </div>
                <div className="text-stone-300 text-[9px] leading-tight">
                  {tierSubtitle}
                </div>
              </div>

              {/* Quick Jump Buttons */}
              <div className="grid grid-cols-3 gap-1 pt-1">
                <button
                  onClick={() => {
                    if (!isSummitUnlocked) {
                      retroAudio.playErrorSound();
                      haptics.trigger('warning');
                      return;
                    }
                    retroAudio.playStepSound();
                    haptics.trigger('light');
                    if (onJumpToSummit) onJumpToSummit();
                  }}
                  disabled={!isSummitUnlocked}
                  className={`px-2 py-1.5 rounded-lg border text-[9px] font-mono font-bold flex flex-col items-center gap-0.5 transition ${
                    isSummitUnlocked
                      ? 'bg-[#20150e] hover:bg-[#2c1d14] text-amber-300 hover:text-amber-200 border-[#422919] cursor-pointer active:scale-95'
                      : 'bg-[#150e09] text-stone-600 border-stone-800/80 cursor-not-allowed opacity-50'
                  }`}
                  title={
                    isSummitUnlocked
                      ? 'Subir a la Cumbre (Altiplano 3.812m)'
                      : 'Cumbre Bloqueada: Conquista los pisos ecológicos previos en el Guardián Epistémico para desbloquear'
                  }
                >
                  {isSummitUnlocked ? (
                    <ArrowUp className="w-3 h-3 text-amber-400" />
                  ) : (
                    <Lock className="w-3 h-3 text-stone-500" />
                  )}
                  <span>Cumbre</span>
                </button>

                <button
                  onClick={() => {
                    retroAudio.playStepSound();
                    haptics.trigger('selection');
                    if (onJumpToAvatar) onJumpToAvatar();
                  }}
                  className="px-2 py-1.5 rounded-lg bg-[#251810] hover:bg-[#332116] text-amber-200 border-2 border-amber-500/60 text-[9px] font-mono font-black flex flex-col items-center gap-0.5 cursor-pointer transition active:scale-95 shadow-sm"
                  title="Centrar en el Avatar"
                >
                  <span className="text-xs leading-none">{avatarEmoji}</span>
                  <span>Avatar</span>
                </button>

                <button
                  onClick={() => {
                    retroAudio.playStepSound();
                    haptics.trigger('light');
                    if (onJumpToBase) onJumpToBase();
                  }}
                  className="px-2 py-1.5 rounded-lg bg-[#20150e] hover:bg-[#2c1d14] text-emerald-300 hover:text-emerald-200 border border-[#422919] text-[9px] font-mono font-bold flex flex-col items-center gap-0.5 cursor-pointer transition active:scale-95"
                  title="Bajar a la Base (Amazonía 140m)"
                >
                  <ArrowDown className="w-3 h-3 text-emerald-400" />
                  <span>Base</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </aside>
  );
};

export default RetroAltimeterHUD;
