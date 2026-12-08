import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  Trophy,
  Target,
  X,
  Zap,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Award,
} from 'lucide-react';
import { CelebrationData } from '../types/nutrition';
import { ActiveTab } from './Navbar';

interface CelebrationToastDialogProps {
  celebration: CelebrationData | null;
  onClose: () => void;
  onNavigate?: (tab: ActiveTab) => void;
}

export const CelebrationToastDialog: React.FC<CelebrationToastDialogProps> = ({
  celebration,
  onClose,
  onNavigate,
}) => {
  const [progress, setProgress] = useState(100);
  const [isPaused, setIsPaused] = useState(false);
  const duration = 7000; // 7 seconds auto-dismiss

  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const isPausedRef = useRef(isPaused);
  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  // Fire festive celebratory confetti bursts
  useEffect(() => {
    if (!celebration) return;

    try {
      // 1. Center colorful burst
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.55 },
        colors: ['#f59e0b', '#10b981', '#f43f5e', '#38bdf8', '#a855f7'],
        disableForReducedMotion: true,
      });

      // 2. Delayed left & right cannons for maximum festive celebration
      const timerLeft = window.setTimeout(() => {
        confetti({
          particleCount: 45,
          angle: 60,
          spread: 55,
          origin: { x: 0.1, y: 0.65 },
          colors: ['#f59e0b', '#fbbf24', '#f43f5e', '#ec4899'],
          disableForReducedMotion: true,
        });
      }, 180);

      const timerRight = window.setTimeout(() => {
        confetti({
          particleCount: 45,
          angle: 120,
          spread: 55,
          origin: { x: 0.9, y: 0.65 },
          colors: ['#10b981', '#34d399', '#38bdf8', '#6366f1'],
          disableForReducedMotion: true,
        });
      }, 360);

      return () => {
        clearTimeout(timerLeft);
        clearTimeout(timerRight);
      };
    } catch {
      // ignore
    }
  }, [celebration]);

  // Auto-dismiss countdown with pause-on-hover (safe timer decoupled from state updater)
  useEffect(() => {
    if (!celebration) {
      setProgress(100);
      return;
    }

    setProgress(100);
    const stepIntervalMs = 50;
    let elapsedMs = 0;

    const intervalId = window.setInterval(() => {
      if (isPausedRef.current) return;

      elapsedMs += stepIntervalMs;
      const remainingPct = Math.max(0, 100 - (elapsedMs / duration) * 100);
      setProgress(remainingPct);

      if (elapsedMs >= duration) {
        window.clearInterval(intervalId);
        // Dispatch onClose asynchronously outside of React's state transition
        window.setTimeout(() => {
          onCloseRef.current();
        }, 0);
      }
    }, stepIntervalMs);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [celebration]);

  // Handle keyboard ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleAction = () => {
    if (celebration?.actionTab && onNavigate) {
      onNavigate(celebration.actionTab as ActiveTab);
    }
    onClose();
  };

  const isChallenge = celebration?.type === 'challenge_completed';

  return (
    <AnimatePresence>
      {celebration && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm pointer-events-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="celebration-title"
        >
          {/* Backdrop click to dismiss */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 cursor-pointer"
          />

          {/* Modal / Toast Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative w-full max-w-lg rounded-3xl bg-[#171310] border border-amber-500/50 shadow-2xl shadow-amber-950/40 text-left overflow-hidden z-10 text-stone-100 ring-1 ring-amber-500/30"
          >
            {/* Top Aguayo Ribbon Celebration Band */}
            <div className="w-full h-2 aguayo-ribbon" />

            {/* Glowing Ambient Background Spotlights */}
            <div className="absolute -top-24 -left-20 w-44 h-44 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-20 w-44 h-44 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

            <div className="p-5 sm:p-6 space-y-4">
              {/* Header: Type Badge, Close button */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider shadow-sm ${
                      isChallenge
                        ? 'bg-amber-500/20 border border-amber-500/50 text-amber-300'
                        : 'bg-emerald-500/20 border border-emerald-500/50 text-emerald-300'
                    }`}
                  >
                    {isChallenge ? (
                      <Target className="w-3.5 h-3.5 text-amber-400" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                    )}
                    <span>{celebration.title}</span>
                  </span>

                  {celebration.categoryLabel && (
                    <span className="hidden sm:inline-block text-[11px] text-stone-400 bg-stone-900 border border-stone-800 px-2 py-0.5 rounded-md">
                      {celebration.categoryLabel}
                    </span>
                  )}
                </div>

                {/* Dismiss X */}
                <button
                  type="button"
                  id="celebration-close-btn"
                  onClick={onClose}
                  className="p-1.5 rounded-full bg-stone-900/80 hover:bg-stone-800 text-stone-400 hover:text-stone-100 transition cursor-pointer"
                  aria-label="Cerrar confirmación"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Main Trophy & Title Section */}
              <div className="flex items-start gap-4">
                {/* Celebratory Icon Avatar with Pulsing Halo */}
                <div className="relative shrink-0">
                  <div
                    className={`flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl shadow-xl ${
                      isChallenge
                        ? 'bg-gradient-to-tr from-amber-600 to-orange-500 text-stone-950 shadow-amber-950/60 ring-2 ring-amber-400/40'
                        : 'bg-gradient-to-tr from-emerald-600 via-teal-600 to-amber-500 text-stone-950 shadow-emerald-950/60 ring-2 ring-emerald-400/40'
                    }`}
                  >
                    {celebration.emoji ? (
                      <span className="text-3xl select-none">{celebration.emoji}</span>
                    ) : isChallenge ? (
                      <Trophy className="w-8 h-8 stroke-[2.2]" />
                    ) : (
                      <Sparkles className="w-8 h-8 stroke-[2.2]" />
                    )}
                  </div>

                  {/* Animated check bubble */}
                  <div className="absolute -bottom-1 -right-1 p-1 rounded-full bg-amber-400 text-stone-950 shadow-md">
                    <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                </div>

                {/* Subtitle & Reward */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3
                      id="celebration-title"
                      className="text-lg sm:text-xl font-black text-stone-100 font-serif leading-tight"
                    >
                      {celebration.subtitle}
                    </h3>
                  </div>

                  {/* XP Reward Pill */}
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-gradient-to-r from-amber-500/30 to-orange-500/20 border border-amber-500/50 text-amber-300 font-black text-xs shadow-sm">
                      <Zap className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      +{celebration.xpReward} Puntos XP
                    </span>

                    <span className="text-[11px] text-stone-400 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-emerald-400" />
                      Sabiduría Andina
                    </span>
                  </div>
                </div>
              </div>

              {/* Positive Reinforcement & Nutritional Highlight Card */}
              <div className="rounded-2xl bg-[#1f1914] border border-[#352820] p-3.5 space-y-2">
                {celebration.detailHighlight && (
                  <div className="flex items-start gap-2 text-xs font-semibold text-amber-200">
                    <Award className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{celebration.detailHighlight}</span>
                  </div>
                )}

                {celebration.biologicalPraise && (
                  <p className="text-xs text-stone-300 leading-relaxed">
                    {celebration.biologicalPraise}
                  </p>
                )}

                {celebration.culturalNote && (
                  <p className="text-[11px] text-stone-400 border-t border-[#2e231b] pt-2 italic">
                    💡 {celebration.culturalNote}
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-1">
                <button
                  type="button"
                  id="celebration-primary-btn"
                  onClick={onClose}
                  className="w-full sm:flex-1 min-h-[44px] py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-stone-950 font-black text-xs tracking-wide shadow-lg shadow-amber-950/40 transition active:scale-[0.98] cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>¡Excelente, Continuar!</span>
                </button>

                {celebration.actionTab && celebration.actionLabel && onNavigate && (
                  <button
                    type="button"
                    id="celebration-action-btn"
                    onClick={handleAction}
                    className="w-full sm:w-auto min-h-[44px] py-2.5 px-4 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-200 font-bold text-xs transition cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>{celebration.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Auto-Dismiss Timer Progress Line */}
            <div className="w-full bg-stone-900 h-1 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
