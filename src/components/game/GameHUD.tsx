import React from 'react';
import { Volume2, VolumeX, Flame, Mountain, Sparkles } from 'lucide-react';
import { useNutritionGame } from '../../context/NutritionGameContext';
import { AndeanAvatarBadge } from '../AndeanAvatarBadge';
import { retroAudio } from '../../utils/retroAudio';
import { haptics } from '../../utils/haptics';

export interface GameHUDProps {
  currentAltitude?: number;
  currentRegionName?: string;
  onOpenSettings?: () => void;
  onOpenProfile?: () => void;
}

export const GameHUD: React.FC<GameHUDProps> = ({
  currentAltitude = 3640,
  currentRegionName = 'Altiplano',
  onOpenSettings,
  onOpenProfile,
}) => {
  const { state } = useNutritionGame();
  const [soundEnabled, setSoundEnabled] = React.useState<boolean>(() => retroAudio.isEnabled());

  const toggleSound = () => {
    const next = !soundEnabled;
    retroAudio.setEnabled(next);
    setSoundEnabled(next);
    if (next) {
      retroAudio.playStepSound();
      haptics.trigger('light');
    }
  };

  const xpProgressPercent = Math.min((state.xp % 500) / 5, 100);

  return (
    <header className="w-full bg-[#110e0c]/95 backdrop-blur-md border-b border-stone-800/80 px-3 pb-2 pt-[env(safe-area-inset-top,0.5rem)] z-30 select-none rounded-xl">
      <div className="w-full flex items-center justify-between gap-2.5">
        {/* Left: Avatar & Player Level */}
        <button
          onClick={onOpenProfile}
          className="flex items-center gap-2 text-left focus:outline-none group rounded-xl transition-transform active:scale-95 shrink-0 cursor-pointer"
          title="Ver Perfil Andino"
        >
          <AndeanAvatarBadge
            avatarId={state.avatarId}
            size="xs"
            showBorder
            className="ring-1 ring-amber-500/40 group-hover:ring-amber-400 transition-all"
          />
          <div className="flex flex-col min-w-0">
            <span className="text-[11px] font-bold text-stone-200 group-hover:text-amber-300 transition-colors truncate max-w-[78px]">
              {state.playerName}
            </span>
            <div className="flex items-center gap-1 text-[10px] text-stone-400">
              <span className="text-amber-400 font-semibold font-mono">Nv.{state.level}</span>
            </div>
          </div>
        </button>

        {/* Center: XP Bar & Dynamic Altitude Gauge */}
        <div className="flex-1 max-w-xs sm:max-w-md flex flex-col gap-1 items-center">
          <div className="w-full flex items-center justify-between text-[11px] text-stone-400 font-mono">
            <div className="flex items-center gap-1.5">
              <Mountain className="w-3 h-3 text-emerald-400" />
              <span className="text-stone-300 font-bold">{currentAltitude} m</span>
              <span aria-hidden="true" className="text-stone-600">·</span>
              <span className="hidden md:inline text-stone-400">{currentRegionName}</span>
            </div>
            <div className="flex items-center gap-1 text-amber-300 font-semibold">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>{state.xp} XP</span>
            </div>
          </div>
          <div className="w-full h-1.5 bg-stone-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-amber-500 rounded-full transition-all duration-300"
              style={{ width: `${xpProgressPercent}%` }}
            />
          </div>
        </div>

        {/* Right: Streak & Sound Audio Control */}
        <div className="flex items-center gap-2">
          {/* Daily Streak Indicator */}
          <div
            className="flex items-center gap-1 px-2.5 py-1 bg-stone-900 border border-amber-900/30 rounded-lg text-amber-400 text-xs font-mono font-bold"
            title="Racha de Días Activos"
          >
            <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500 animate-pulse" />
            <span>{state.currentStreak}d</span>
          </div>

          {/* Sound Mute/Unmute Quick Toggle */}
          <button
            onClick={toggleSound}
            className="p-2 rounded-lg bg-stone-900 border border-stone-800 text-stone-400 hover:text-stone-200 transition-colors active:scale-95"
            aria-label={soundEnabled ? 'Silenciar Efectos de Sonido' : 'Activar Sonido'}
            title={soundEnabled ? 'Sonido Activado' : 'Sonido Silenciado'}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <VolumeX className="w-4 h-4 text-stone-500" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
