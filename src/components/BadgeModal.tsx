import React from 'react';
import { Award, X, Sparkles, Share2 } from 'lucide-react';
import { GamificationBadge } from '../types/nutrition';

interface BadgeModalProps {
  badge: GamificationBadge | null;
  onClose: () => void;
}

export const BadgeModal: React.FC<BadgeModalProps> = ({ badge, onClose }) => {
  if (!badge) return null;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `¡Desbloqueé la medalla ${badge.title} en NutriAndina Bolivia!`,
        text: `Aprendiendo nutrición adaptada a la genética andina: ${badge.description}`,
        url: window.location.href,
      }).catch(() => {});
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-md rounded-3xl bg-stone-900 border border-amber-500/40 p-6 sm:p-8 text-center shadow-2xl relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-orange-500/20 rounded-full blur-3xl pointer-events-none" />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-stone-400 hover:text-stone-100 rounded-full hover:bg-stone-800 transition"
          aria-label="Cerrar modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-tr from-amber-600 to-orange-500 text-stone-950 shadow-xl shadow-amber-500/20 ring-4 ring-amber-400/30">
          <Award className="w-12 h-12 stroke-[2.2]" />
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>¡Nuevo Logro Andino Desbloqueado!</span>
        </div>

        <h3 className="text-xl sm:text-2xl font-black text-stone-100 font-serif tracking-tight mt-1">
          {badge.title}
        </h3>

        <p className="text-sm text-stone-300 mt-2 leading-relaxed max-w-xs mx-auto">
          {badge.description}
        </p>

        <div className="mt-5 p-3 rounded-2xl bg-stone-950/60 border border-stone-800 flex items-center justify-around text-xs">
          <div>
            <span className="text-stone-400 block">Recompensa</span>
            <span className="font-bold text-amber-400 text-sm">+{badge.xpReward} Puntos XP</span>
          </div>
          <div className="h-6 w-px bg-stone-800" />
          <div>
            <span className="text-stone-400 block">Categoría</span>
            <span className="font-bold text-stone-200 capitalize text-sm">{badge.category}</span>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3">
          {typeof navigator !== 'undefined' && 'share' in navigator && (
            <button
              onClick={handleShare}
              className="flex items-center justify-center gap-2 rounded-xl border border-stone-700 bg-stone-800/80 px-4 py-3 text-xs font-semibold text-stone-200 hover:bg-stone-700 transition"
              title="Compartir logro"
            >
              <Share2 className="w-4 h-4 text-amber-400" />
              <span>Compartir</span>
            </button>
          )}
          <button
            onClick={onClose}
            className="flex-1 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 py-3 text-xs font-bold text-white shadow-lg hover:from-amber-500 hover:to-orange-500 transition active:scale-95"
          >
            Continuar Aprendiendo
          </button>
        </div>
      </div>
    </div>
  );
};
