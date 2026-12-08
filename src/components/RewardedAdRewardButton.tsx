import React, { useState } from 'react';
import { Sparkles, CheckCircle2, Film } from 'lucide-react';
import { RewardedAdModal } from './RewardedAdModal';
import { useNutritionGame } from '../context/NutritionGameContext';

interface RewardedAdRewardButtonProps {
  baseXP: number;
  contextTitle?: string;
  className?: string;
  onRewardGranted?: (bonusXP: number) => void;
}

export const RewardedAdRewardButton: React.FC<RewardedAdRewardButtonProps> = ({
  baseXP,
  contextTitle = 'Recompensa Andina',
  className = '',
  onRewardGranted,
}) => {
  const { addXP } = useNutritionGame();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isClaimed, setIsClaimed] = useState(false);

  const handleClaimDoubleXP = (bonusAmount: number) => {
    addXP(bonusAmount, `🎥 Doble XP (${contextTitle})`);
    setIsClaimed(true);
    if (onRewardGranted) {
      onRewardGranted(bonusAmount);
    }
  };

  if (isClaimed) {
    return (
      <div
        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-950/60 border border-emerald-500/50 text-emerald-300 text-xs font-bold shadow-md ${className}`}
      >
        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
        <span>¡Doble XP Reclamado! (+{baseXP} XP)</span>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        id="opt-in-rewarded-ad-btn"
        onClick={() => setIsModalOpen(true)}
        className={`group relative overflow-hidden inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 hover:from-amber-400 hover:via-orange-400 hover:to-rose-500 text-stone-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-orange-950/50 border border-amber-300/60 transition active:scale-95 cursor-pointer touch-manipulation min-h-[44px] ${className}`}
        title="Ver anuncio ético voluntario de 4 segundos para duplicar tu XP"
        aria-label="Ver anuncio voluntario para Doble XP"
      >
        {/* Animated shine effect */}
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />

        <div className="p-1 rounded-lg bg-black/20 text-stone-950 shrink-0">
          <Film className="w-3.5 h-3.5 fill-current" />
        </div>

        <span className="font-extrabold flex items-center gap-1">
          <span>🎥 Doble XP</span>
          <span className="bg-stone-950 text-amber-300 text-[10px] px-1.5 py-0.2 rounded-md font-mono font-bold shadow-sm">
            +{baseXP} XP
          </span>
        </span>

        <span className="text-[9.5px] font-bold text-stone-900 bg-amber-200/90 px-1.5 py-0.5 rounded border border-stone-950/20 uppercase tracking-tight">
          Ver Anuncio
        </span>
      </button>

      {/* High-Fidelity Ethical Rewarded Ad Dialog */}
      <RewardedAdModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        baseXP={baseXP}
        onClaimDoubleXP={handleClaimDoubleXP}
        contextTitle={contextTitle}
      />
    </>
  );
};
