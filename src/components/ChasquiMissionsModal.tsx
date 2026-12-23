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

interface ChasquiMissionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab: (tab: ActiveTab) => void;
}

export const ChasquiMissionsModal: React.FC<ChasquiMissionsModalProps> = ({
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
   * 1. Closes the popup modal
   * 2. Navigates to the corresponding tab to fulfill the quest
   */
  const handleFulfillQuest = (quest: DailyQuest) => {
    haptics.trigger('selection');
    try {
      retroAudio.playStageEnterSound();
    } catch {
      // safe fallback
    }

    onClose();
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
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#f59e0b', '#fbbf24', '#10b981'],
      });
    } catch {
      // safe fallback
    }

    claimQuestReward(quest.id);
    addXP(quest.xpReward, `Misión Chasqui: ${quest.title}`);

    triggerCelebration({
      id: `quest_${quest.id}_${Date.now()}`,
      title: '¡Misión Cumplida!',
      subtitle: `Has completado "${quest.title}" y ganado +${quest.xpReward} XP.`,
      xpReward: quest.xpReward,
      type: 'challenge_completed',
      emoji: '📜',
      actionTab: quest.actionTab,
      actionLabel: 'Continuar',
    });

    setTimeout(() => {
      setClaimingId(null);
      refreshQuests();
    }, 400);
  };

  const handleClaimGrandBonus = () => {
    if (allBonusClaimed) return;

    haptics.trigger('heavy');
    retroAudio.playSuccessSound();

    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#f59e0b', '#ec4899', '#3b82f6', '#10b981'],
      });
    } catch {
      // safe fallback
    }

    markAllBonusClaimed();
    setAllBonusClaimed(true);

    addXP(150, 'Gran Racha del Chasqui: 3 misiones completadas');
    // Stock first: unlocking an ingredient with no stock adds a 300 g starter ration
    modifyPantryStock('koa_silvestre', 100);
    unlockIngredient('koa_silvestre');

    triggerCelebration({
      id: `grand_quest_bonus_${Date.now()}`,
      title: '¡Gran Racha del Chasqui Completada!',
      subtitle: 'Completaste los 3 hitos de hoy: +150 XP y 100g de Koa Ceremonial agregados a tu alacena.',
      xpReward: 150,
      type: 'ingredient_unlocked',
      emoji: '⭐',
      actionTab: 'kitchen',
      actionLabel: 'Ver en Cocina',
    });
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

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-3 sm:p-4 pointer-events-auto overscroll-contain"
          role="dialog"
          aria-modal="true"
          aria-labelledby="chasqui-missions-modal-title"
        >
          {/* Backdrop with subtle blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-xs cursor-pointer"
            aria-hidden="true"
          />

          {/* Push-Up Bottom Sheet Modal */}
          <motion.div
            initial={{ y: '100%', opacity: 0.8 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="relative w-full max-w-lg md:max-w-xl mx-auto rounded-t-3xl sm:rounded-3xl bg-[#140f0c] border-2 border-amber-600/50 shadow-2xl shadow-black/90 overflow-hidden flex flex-col max-h-[90vh] z-10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Visual Pull Handle for Mobile Bottom Sheet */}
            <div className="sm:hidden pt-2 pb-1 flex justify-center items-center">
              <div className="w-12 h-1.5 bg-stone-700/80 rounded-full" />
            </div>

            {/* Top Aguayo Ribbon */}
            <div className="h-1.5 aguayo-ribbon w-full shrink-0" />

            {/* Modal Header */}
            <div className="p-4 sm:p-5 bg-gradient-to-r from-[#1c1511] via-[#16110e] to-[#1c1511] border-b border-[#2b211a] flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/40 shrink-0 shadow-md">
                  <Scroll className="w-5 h-5" />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3
                      id="chasqui-missions-modal-title"
                      className="text-base sm:text-lg font-black text-stone-100 font-serif tracking-tight truncate"
                    >
                      Misiones del Chasqui
                    </h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-orange-950/90 text-orange-300 border border-orange-500/40 flex items-center gap-1 shrink-0 font-mono">
                      <Flame className="w-3 h-3 fill-orange-400 text-orange-400" />
                      <span>Racha x{state.currentStreak >= 3 ? '1.5' : '1.2'}</span>
                    </span>
                  </div>
                  <p className="text-xs text-stone-400 truncate mt-0.5">
                    3 micro-hitos diarios para honrar la sabiduría andina
                  </p>
                </div>
              </div>

              {/* Close Button X */}
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl text-stone-400 hover:text-stone-200 hover:bg-stone-800/80 border border-stone-800 transition cursor-pointer shrink-0"
                aria-label="Cerrar misiones del chasqui"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content Body: Missions List */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-3.5 flex-1 overscroll-contain">
              {/* Daily Progress Gauge */}
              <div className="p-3.5 rounded-2xl bg-[#191310] border border-[#2b2019] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="text-xl font-bold">🎯</div>
                  <div>
                    <div className="text-xs font-bold text-stone-200">
                      Progreso de hoy: {completedCount} de {quests.length} misiones
                    </div>
                    <div className="text-[10px] text-stone-400">
                      {allCompleted
                        ? '¡Excelente! Has cumplido todos los desafíos de hoy.'
                        : 'Cumple cada misión para ganar experiencia y bonos.'}
                    </div>
                  </div>
                </div>

                <div className="w-24 bg-stone-900 h-2 rounded-full overflow-hidden border border-stone-800 shrink-0">
                  <div
                    className="bg-gradient-to-r from-amber-500 via-orange-500 to-emerald-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* List of 3 Daily Missions */}
              {quests.map((quest) => {
                const isClaiming = claimingId === quest.id;
                const isDone = quest.completed;
                const isClaimed = quest.claimed;

                return (
                  <div
                    key={quest.id}
                    onClick={() => {
                      if (!isDone) {
                        handleFulfillQuest(quest);
                      }
                    }}
                    className={`p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer group flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isClaimed
                        ? 'bg-[#120d0a]/60 border-stone-800/60 opacity-80'
                        : isDone
                        ? 'bg-[#1d1712] border-amber-500/50 shadow-md ring-1 ring-amber-500/20'
                        : 'bg-[#191310] hover:bg-[#221813] border-[#2b2019] hover:border-amber-500/40 shadow-xs'
                    }`}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        if (!isDone) handleFulfillQuest(quest);
                      }
                    }}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="p-2.5 rounded-xl bg-stone-900 border border-stone-800 shrink-0 group-hover:scale-105 transition-transform mt-0.5">
                        {getQuestIcon(quest.iconType)}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="text-xs sm:text-sm font-bold text-stone-100 group-hover:text-amber-200 transition">
                            {quest.title}
                          </h4>
                          <span className="text-[10px] font-bold text-amber-300 bg-amber-950/80 border border-amber-500/30 px-1.5 py-0.2 rounded-md font-mono">
                            +{quest.xpReward} XP
                          </span>
                        </div>
                        <p className="text-[11px] text-stone-400 mt-0.5 leading-snug">
                          {quest.description}
                        </p>
                      </div>
                    </div>

                    {/* Action Button or State */}
                    <div className="flex items-center justify-end gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-stone-800/60">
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
                        <span>Premio Reclamado (150 XP + Koa)</span>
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

            {/* Modal Footer with "Entendido" button */}
            <div className="p-3.5 sm:p-4 bg-[#16100d] border-t border-[#2b211a] flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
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
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-stone-950 font-black text-xs transition cursor-pointer shadow-md active:scale-95 text-center"
                >
                  Entendido
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
