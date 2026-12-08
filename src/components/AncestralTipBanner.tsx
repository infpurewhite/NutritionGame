import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronDown,
  ChevronUp,
  Share2,
  Check,
  ArrowRight,
  BookOpen,
  X,
  Compass,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { getDailyAncestralTip } from '../data/ancestralTips';
import { ActiveTab } from './Navbar';
import { haptics } from '../utils/haptics';
import { OPEN_ANCESTRAL_TIP_EVENT } from '../utils/ancestralTipEvents';

interface AncestralTipBannerProps {
  onNavigateTab?: (tab: ActiveTab) => void;
}

export const AncestralTipBanner: React.FC<AncestralTipBannerProps> = ({ onNavigateTab }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  // Compute strictly ONE daily tip based on the calendar date (no offset, no regeneration)
  const { tip, dateKey, formattedDate } = useMemo(() => {
    return getDailyAncestralTip();
  }, []);

  // Initialize visibility state: auto-open if not read today
  const [isOpen, setIsOpen] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(`nutriandina_tip_read_${dateKey}`);
      return saved !== 'true';
    } catch {
      return true;
    }
  });

  // Listen for global open event (e.g. from Navbar or settings)
  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      haptics.trigger('selection');
    };

    window.addEventListener(OPEN_ANCESTRAL_TIP_EVENT, handleOpen);
    return () => {
      window.removeEventListener(OPEN_ANCESTRAL_TIP_EVENT, handleOpen);
    };
  }, []);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleClose = () => {
    haptics.trigger('light');
    setIsOpen(false);
    try {
      localStorage.setItem(`nutriandina_tip_read_${dateKey}`, 'true');
    } catch {
      // ignore
    }
  };

  const handleCopy = () => {
    haptics.trigger('medium');
    const textToCopy = `🌾 Sabiduría Andina del Día (${formattedDate}): ${tip.title}\n\n"${tip.summary}"\n\n💡 Beneficio biológico: ${tip.biologicalInsight}\n🏛️ Tradición: ${tip.ancestralTradition}\n\n- NutriAndina Bolivia`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const categoryColorClass =
    tip.category === 'oxigenacion'
      ? 'border-amber-500/40 bg-amber-500/10 text-amber-300'
      : tip.category === 'microbioma'
      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
      : tip.category === 'glucemia'
      ? 'border-sky-500/40 bg-sky-500/10 text-sky-300'
      : tip.category === 'longevidad'
      ? 'border-purple-500/40 bg-purple-500/10 text-purple-300'
      : 'border-orange-500/40 bg-orange-500/10 text-orange-300';

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-3 sm:p-4 pointer-events-auto overscroll-contain"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ancestral-tip-title"
        >
          {/* Top-layer Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs z-[100]"
          />

          {/* Push-Up Card emerging from bottom */}
          <motion.div
            key="ancestral-tip-pushup"
            initial={{ opacity: 0, y: 80, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 80, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            className="relative z-[101] w-full max-w-lg md:max-w-xl mx-auto rounded-3xl bg-[#14100d] border-2 border-amber-500/50 shadow-[0_20px_60px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col my-auto max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Aguayo accent ribbon */}
            <div className="h-1.5 aguayo-ribbon w-full shrink-0" />

            {/* Subtle Drag / Push-Up indicator for mobile */}
            <div className="sm:hidden w-full flex justify-center pt-2 pb-0.5">
              <div className="w-10 h-1 bg-stone-700/80 rounded-full" />
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto">
              {/* Header: Badge, Date, Share & Close button */}
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5 flex-wrap min-w-0">
                  <div className="w-10 h-10 rounded-2xl overflow-hidden border border-amber-500/50 bg-[#241c16] flex items-center justify-center shrink-0 shadow-md shadow-amber-950/50">
                    <img
                      src="/assets/avatars/avatar_capibara.svg"
                      alt="Capibara andino"
                      className="w-full h-full object-cover scale-110"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <span className="text-[10.5px] font-black uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-amber-400" />
                      Consejo del Día
                    </span>
                    <span className="text-[11px] text-stone-300 capitalize block leading-tight">
                      {formattedDate}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    id="copy-ancestral-tip-btn"
                    onClick={handleCopy}
                    className="p-2 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-stone-900/90 hover:bg-stone-800 border border-stone-800 text-stone-300 hover:text-stone-100 transition cursor-pointer touch-manipulation focus-visible:ring-2 focus-visible:ring-amber-400"
                    title="Copiar consejo"
                    aria-label="Copiar consejo"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Share2 className="w-4 h-4" />
                    )}
                  </button>

                  <button
                    type="button"
                    id="close-ancestral-tip-btn"
                    onClick={handleClose}
                    className="p-2 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-stone-900/90 hover:bg-stone-800 border border-stone-800 text-stone-300 hover:text-stone-100 transition cursor-pointer touch-manipulation focus-visible:ring-2 focus-visible:ring-amber-400"
                    title="Cerrar consejo del día"
                    aria-label="Cerrar consejo del día"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Tip Title and Focus Pill */}
              <div className="mb-2.5">
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${categoryColorClass}`}>
                    {tip.superfoodFocus}
                  </span>
                  <span className="text-[10px] text-stone-400 font-serif italic">
                    {tip.subtitle}
                  </span>
                </div>
                <h3 id="ancestral-tip-title" className="text-base sm:text-lg font-bold text-stone-100 font-serif leading-snug">
                  {tip.title}
                </h3>
              </div>

              {/* Summary */}
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed mb-3.5 bg-stone-900/50 p-3 rounded-2xl border border-stone-800/80">
                "{tip.summary}"
              </p>

              {/* Expandable Deep Wisdom Section (Accordion) */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden mb-3.5"
                  >
                    <div className="pt-2 border-t border-stone-800/80 space-y-2.5 text-xs">
                      {/* Biological Insight */}
                      <div className="rounded-2xl bg-[#1a1410] border border-amber-600/30 p-3 space-y-1">
                        <div className="flex items-center gap-1.5 font-bold text-amber-300 text-[11.5px]">
                          <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span>Mecanismo Biológico</span>
                        </div>
                        <p className="text-stone-300 text-[11px] leading-relaxed">
                          {tip.biologicalInsight}
                        </p>
                      </div>

                      {/* Ancestral Tradition */}
                      <div className="rounded-2xl bg-[#141b16] border border-emerald-600/30 p-3 space-y-1">
                        <div className="flex items-center gap-1.5 font-bold text-emerald-300 text-[11.5px]">
                          <Compass className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Tradición Andina ({tip.region})</span>
                        </div>
                        <p className="text-stone-300 text-[11px] leading-relaxed">
                          {tip.ancestralTradition}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Bottom Action Bar: Expand Toggle & Read/Dismiss Button */}
              <div className="pt-3 border-t border-stone-800/80 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  id="toggle-tip-details-btn"
                  onClick={() => {
                    haptics.trigger('light');
                    setIsExpanded(!isExpanded);
                  }}
                  className="text-xs font-semibold text-amber-400 hover:text-amber-300 inline-flex items-center gap-1.5 cursor-pointer transition py-1.5 touch-manipulation focus-visible:ring-2 focus-visible:ring-amber-400"
                  aria-expanded={isExpanded}
                >
                  <BookOpen className="w-4 h-4 text-amber-400" />
                  <span>{isExpanded ? 'Menos detalles' : 'Explicación científica'}</span>
                  {isExpanded ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>

                <div className="flex items-center gap-2">
                  {tip.actionTab && tip.actionLabel && onNavigateTab && (
                    <button
                      type="button"
                      onClick={() => {
                        haptics.trigger('selection');
                        onNavigateTab(tip.actionTab as ActiveTab);
                        handleClose();
                      }}
                      className="text-xs font-bold text-amber-300 hover:text-amber-200 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 px-3 py-2 rounded-xl inline-flex items-center gap-1.5 cursor-pointer transition touch-manipulation focus-visible:ring-2 focus-visible:ring-amber-400"
                    >
                      <span>{tip.actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}

                  <button
                    type="button"
                    id="dismiss-pushup-btn"
                    onClick={handleClose}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-xs font-bold text-stone-950 transition cursor-pointer flex items-center gap-1.5 shadow-md shadow-amber-950/60 touch-manipulation focus-visible:ring-2 focus-visible:ring-amber-400 active:scale-95"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>Entendido</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
