import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Compass,
  UtensilsCrossed,
  Sparkles,
  CheckCircle2,
  Gift,
  Flame,
  ArrowRight,
  Clock,
  X,
  Scroll,
  Zap,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useNutritionGame } from '../context/NutritionGameContext';
import {
  DailyQuest,
  getDailyQuests,
  claimQuestReward,
  hasClaimedAllBonus,
  markAllBonusClaimed,
  DAILY_QUESTS_EVENT,
} from '../utils/dailyQuestsManager';
import { retroAudio } from '../utils/retroAudio';
import { haptics } from '../utils/haptics';
import { ActiveTab } from './Navbar';
import { RewardedAdRewardButton } from './RewardedAdRewardButton';

interface ChasquiQuestsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab: (tab: ActiveTab) => void;
}

export const ChasquiQuestsModal: React.FC<ChasquiQuestsModalProps> = ({
  isOpen,
  onClose,
  onNavigateTab,
}) => {
  const {
    state,
    addXP,
    unlockIngredient,
    modifyPantryStock,
    triggerCelebration,
  } = useNutritionGame();

  const [quests, setQuests] = useState<DailyQuest[]>(() => getDailyQuests());
  const [allBonusClaimed, setAllBonusClaimed] = useState<boolean>(() => hasClaimedAllBonus());
  const [claimingId, setClaimingId] = useState<string | null>(null);

  // Sync state with storage and broadcast events
  const refreshQuests = useCallback(() => {
    setQuests(getDailyQuests());
    setAllBonusClaimed(hasClaimedAllBonus());
  }, []);

  useEffect(() => {
    refreshQuests();

    const handleUpdate = () => {
      refreshQuests();
    };

    window.addEventListener(DAILY_QUESTS_EVENT, handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      window.removeEventListener(DAILY_QUESTS_EVENT, handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, [refreshQuests]);

  // Handle ESC key to close modal
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const completedCount = quests.filter((q) => q.completed).length;
  const allCompleted = completedCount === quests.length;
  const progressPercent = Math.min(100, Math.round((completedCount / quests.length) * 100));

  /**
   * Action when clicking a quest:
   * 1. Closes the popup modal ("desaparecer la ventana")
   * 2. Navigates to the corresponding tab to fulfill the quest ("llevar a cumplir la misión")
   */
  const handleFulfillQuest = (quest: DailyQuest) => {
    haptics.trigger('selection');
    try {
      retroAudio.playStageEnterSound();
    } catch {
      // safe fallback
    }

    // Close the popup window immediately
    onClose();

    // Navigate to fulfill the quest
    onNavigateTab(quest.actionTab);
  };

  const handleClaimXP = (e: React.MouseEvent, quest: DailyQuest) => {
    e.stopPropagation(); // prevent triggering row fulfillment if claiming reward
    if (!quest.completed || quest.claimed) return;

    setClaimingId(quest.id);
    haptics.trigger('success');
    retroAudio.playSuccessSound();

    try {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#10b981', '#ec4899', '#fbbf24'],
      });
    } catch {
      // safe fallback
    }

    const updated = claimQuestReward(quest.id);
    if (updated) {
      addXP(quest.xpReward, `Misión Diaria del Chasqui: ${quest.title}`);
      refreshQuests();
    }

    setTimeout(() => {
      setClaimingId(null);
    }, 400);
  };

  const handleClaimGrandBonus = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!allCompleted || allBonusClaimed) return;

    haptics.trigger('success');
    retroAudio.playSuccessSound();

    try {
      confetti({
        particleCount: 140,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#f59e0b', '#10b981', '#ec4899', '#3b82f6'],
      });
    } catch {
      // safe fallback
    }

    // 1. Dual Reward: XP + Wildcard Ingredient
    addXP(150, '⭐ Gran Racha del Chasqui (3/3 Misiones)');
    unlockIngredient('koa_silvestre');
    modifyPantryStock('koa_silvestre', 100);

    // 2. Mark claimed in storage
    markAllBonusClaimed();
    setAllBonusClaimed(true);

    // 3. Trigger Celebration Dialog Modal
    triggerCelebration({
      id: `daily_grand_bonus_${Date.now()}`,
      type: 'challenge_completed',
      title: '¡Misiones Diarias Completadas!',
      subtitle: 'Has ganado 150 XP y 1 Koa Silvestre',
      xpReward: 150,
      emoji: '🌿',
      iconName: 'Sparkles',
      categoryLabel: 'Recompensa Dual del Chasqui',
      detailHighlight: '⚡ +150 XP • 🌿 +1 Koa Ceremonial Silvestre (Comodín)',
      biologicalPraise:
        '¡Misiones completadas! Has ganado 150 XP y 1 Koa Silvestre. Este superalimento comodín ha sido añadido a tu Alacena: en la cocina sumará un +10% plano a la biodisponibilidad y neutralizará fitatos.',
      culturalNote:
        'La Koa Ceremonial (Q\'uwa) es la hierba sagrada de las altas cumbres andinas, usada tradicionalmente para revitalizar el cuerpo y purificar las preparaciones culinarias.',
      actionTab: 'kitchen',
      actionLabel: 'Cocinar con Koa',
    });

    // Close window after claiming grand bonus
    onClose();
    onNavigateTab('kitchen');
  };

  const getQuestIcon = (type: DailyQuest['iconType']) => {
    switch (type) {
      case 'compass':
        return <Compass className="w-5 h-5 text-emerald-400" />;
      case 'utensils':
        return <UtensilsCrossed className="w-5 h-5 text-amber-400" />;
      case 'sparkles':
        return <Sparkles className="w-5 h-5 text-rose-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-amber-400" />;
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-3 sm:p-4 pointer-events-auto overscroll-contain"
        role="dialog"
        aria-modal="true"
        aria-labelledby="chasqui-modal-title"
      >
        {/* Top-layer Backdrop with subtle blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-xs z-[100] cursor-pointer"
        />

        {/* Push-Up Card emerging from bottom */}
        <motion.div
          key="chasqui-missions-pushup"
          initial={{ opacity: 0, y: 80, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 80, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
          className="relative z-[101] w-full max-w-lg rounded-t-3xl sm:rounded-3xl bg-[#14100d] border-2 border-amber-500/50 shadow-[0_20px_60px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col my-auto max-h-[90vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Aguayo Ribbon */}
          <div className="h-1.5 aguayo-ribbon w-full shrink-0" />

          {/* Mobile Visual Drag Handle */}
          <div className="sm:hidden w-full flex justify-center pt-2 pb-0.5 shrink-0">
            <div className="w-12 h-1.5 bg-stone-700/80 rounded-full" />
          </div>

          {/* Modal Header */}
          <div className="p-4 sm:p-5 bg-gradient-to-r from-[#1c1511] via-[#16110e] to-[#1c1511] border-b border-[#2b211a] flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/40 shrink-0 shadow-md">
                <Scroll className="w-5 h-5" />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3
                    id="chasqui-modal-title"
                    className="text-base sm:text-lg font-black text-stone-100 font-serif tracking-tight truncate"
                  >
                    Misiones del Chasqui
                  </h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-orange-950/90 text-orange-300 border border-orange-500/40 flex items-center gap-1 shrink-0 font-mono">
                    <Flame className="w-3 h-3 fill-orange-400 text-orange-400" />
                    <span>Racha x{state.currentStreak >= 3 ? '1.5' : '1.2'}</span>
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-stone-400 mt-0.5">
                  <span>Hitos de hoy:</span>
                  <span className="font-bold text-amber-300 font-mono">
                    {completedCount}/{quests.length} completados
                  </span>
                  <span className="text-stone-600">•</span>
                  <span className="text-stone-400 text-[11px]">
                    {allCompleted ? '¡Todo listo!' : 'Toca una misión para cumplirla'}
                  </span>
                </div>
              </div>
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-[#1f1713] hover:bg-[#2c201a] border border-[#382b22] text-stone-400 hover:text-stone-100 transition shrink-0 cursor-pointer"
              aria-label="Cerrar ventana de misiones"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-[#0c0908] h-2 overflow-hidden relative">
            <div
              className="h-full bg-gradient-to-r from-rose-600 via-amber-500 to-emerald-500 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Instruction hint banner */}
          <div className="px-4 py-2 bg-[#18120e] border-b border-[#241a14] flex items-center justify-between gap-2 text-[11px] text-amber-300/90">
            <span className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Haz clic en cualquier misión para ir a cumplirla</span>
            </span>
            <span className="text-stone-400 font-mono text-[10px] shrink-0">
              Renuevan en 24h
            </span>
          </div>

          {/* Quests List */}
          <div className="p-4 space-y-3 max-h-[60vh] overflow-y-auto overscroll-contain">
            {quests.map((quest) => {
              const isDone = quest.completed;
              const isClaimed = quest.claimed;
              const isClaiming = claimingId === quest.id;

              return (
                <div
                  key={quest.id}
                  onClick={() => handleFulfillQuest(quest)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleFulfillQuest(quest);
                    }
                  }}
                  className={`group w-full p-3.5 sm:p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 text-left cursor-pointer active:scale-[0.99] ${
                    isClaimed
                      ? 'bg-[#100d0b]/90 border-[#241c16] hover:border-amber-600/40 opacity-80'
                      : isDone
                      ? 'bg-gradient-to-r from-amber-950/40 via-[#1d1511] to-emerald-950/30 border-amber-500/60 shadow-md shadow-amber-950/30 hover:border-amber-400'
                      : 'bg-[#17120f] border-[#2c221b] hover:border-amber-500/60 hover:bg-[#1f1713]'
                  }`}
                  title={`Haz clic para ir a cumplir: ${quest.title}`}
                >
                  {/* Left: Icon & Quest Details */}
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border shadow-sm transition group-hover:scale-105 ${
                        isClaimed
                          ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-400'
                          : isDone
                          ? 'bg-amber-500/25 border-amber-400 text-amber-300 animate-pulse'
                          : 'bg-[#110d0b] border-[#382b22] text-stone-400 group-hover:border-amber-500/40'
                      }`}
                    >
                      {isClaimed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      ) : (
                        getQuestIcon(quest.iconType)
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs sm:text-sm font-bold leading-snug truncate transition group-hover:text-amber-300 ${
                            isClaimed
                              ? 'text-stone-400 line-through'
                              : isDone
                              ? 'text-amber-200 font-extrabold'
                              : 'text-stone-200'
                          }`}
                        >
                          {quest.title}
                        </span>
                      </div>

                      <p className="text-[11px] text-stone-400 line-clamp-1 leading-normal mt-0.5">
                        {quest.description}
                      </p>

                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10.5px] font-mono font-bold text-amber-400 bg-amber-950/60 px-1.5 py-0.5 rounded border border-amber-500/30">
                          +{quest.xpReward} XP
                        </span>
                        <span className="text-stone-600 text-[10px]">•</span>
                        <span
                          className={`text-[10px] font-bold font-mono ${
                            isDone ? 'text-emerald-400' : 'text-stone-400'
                          }`}
                        >
                          Progreso: {quest.current}/{quest.target}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Direct Action Button */}
                  <div className="shrink-0 flex items-center gap-2">
                    {isClaimed ? (
                      <div className="flex items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2.5 py-1.5 rounded-xl">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Listo</span>
                        </span>
                        <ArrowRight className="w-4 h-4 text-stone-500 group-hover:text-amber-300 group-hover:translate-x-0.5 transition-all" />
                      </div>
                    ) : isDone ? (
                      <button
                        type="button"
                        id={`modal-claim-quest-${quest.id}`}
                        disabled={isClaiming}
                        onClick={(e) => handleClaimXP(e, quest)}
                        className="px-3 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-black text-xs shadow-lg shadow-amber-950/60 border border-amber-300 transition active:scale-95 flex items-center gap-1.5 cursor-pointer animate-bounce"
                        title={`Reclamar +${quest.xpReward} XP`}
                      >
                        <Sparkles className="w-3.5 h-3.5 text-stone-950 fill-current" />
                        <span>Reclamar XP</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#231a15] group-hover:bg-amber-500 group-hover:text-stone-950 border border-[#3e3025] group-hover:border-amber-400 text-stone-300 text-xs font-bold transition">
                        <span>{quest.actionLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-stone-950 group-hover:translate-x-0.5 transition-all" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* All Quests Completed Grand Bonus Banner */}
            {allCompleted && (
              <div className="mt-2 p-4 rounded-2xl bg-gradient-to-r from-amber-950/70 via-[#22160f] to-rose-950/70 border-2 border-amber-500/70 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg">
                <div className="flex items-center gap-3 text-left w-full sm:w-auto">
                  <div className="p-2.5 rounded-xl bg-amber-500 text-stone-950 shadow-md shrink-0 font-bold text-lg">
                    ⭐
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-black text-amber-200 uppercase tracking-wide">
                      ¡Gran Racha del Chasqui!
                    </h4>
                    <p className="text-[11px] text-stone-300">
                      Has completado los 3 hitos del mensajero andino.
                    </p>
                  </div>
                </div>

                <div className="w-full sm:w-auto flex items-center gap-2">
                  {allBonusClaimed ? (
                    <span className="w-full sm:w-auto text-center text-xs font-bold text-emerald-300 bg-emerald-950/90 border border-emerald-500/50 px-3 py-2 rounded-xl flex items-center justify-center gap-1.5 shadow-sm">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Premio Reclamado (150 XP + 1 Koa)</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      id="modal-claim-grand-daily-bonus-btn"
                      onClick={handleClaimGrandBonus}
                      className="w-full sm:w-auto py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 via-rose-500 to-amber-500 hover:brightness-110 text-stone-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-amber-950/60 border border-amber-300 transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer animate-pulse"
                      title="Reclamar 150 XP y 1 Koa Ceremonial Silvestre"
                    >
                      <Gift className="w-4 h-4 text-stone-950 shrink-0" />
                      <span className="whitespace-nowrap">
                        Reclamar: +150 XP y 🌿 Koa
                      </span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="p-3.5 sm:p-4 bg-[#16100d] border-t border-[#2b211a] flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 text-stone-400 text-xs">
              <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Se reinician cada medianoche hora Bolivia</span>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              {allCompleted && (
                <RewardedAdRewardButton
                  baseXP={150}
                  contextTitle="Bono de Misiones Diarias"
                  className="py-1.5 px-2.5 text-[10px]"
                />
              )}
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#231a15] hover:bg-[#2c211a] border border-[#3a2c22] text-stone-300 hover:text-stone-100 text-xs font-bold transition cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
