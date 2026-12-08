import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Compass,
  UtensilsCrossed,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Gift,
  Flame,
  Award,
  ArrowRight,
  Clock,
  Zap,
  Maximize2,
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

interface DailyQuestsWidgetProps {
  onNavigateTab?: (tab: ActiveTab) => void;
  className?: string;
  defaultExpanded?: boolean;
}

export const DailyQuestsWidget: React.FC<DailyQuestsWidgetProps> = ({
  onNavigateTab,
  className = '',
  defaultExpanded = true,
}) => {
  const {
    state,
    addXP,
    unlockIngredient,
    modifyPantryStock,
    triggerCelebration,
    setIsChasquiQuestsOpen,
  } = useNutritionGame();
  const [quests, setQuests] = useState<DailyQuest[]>(() => getDailyQuests());
  const [allBonusClaimed, setAllBonusClaimed] = useState<boolean>(() => hasClaimedAllBonus());
  const [isExpanded, setIsExpanded] = useState<boolean>(defaultExpanded);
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

  const completedCount = quests.filter((q) => q.completed).length;
  const claimedCount = quests.filter((q) => q.claimed).length;
  const allCompleted = completedCount === quests.length;
  const progressPercent = Math.min(100, Math.round((completedCount / quests.length) * 100));

  const handleClaim = (quest: DailyQuest) => {
    if (!quest.completed || quest.claimed) return;

    setClaimingId(quest.id);
    haptics.trigger('success');
    retroAudio.playSuccessSound();

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#f59e0b', '#10b981', '#ec4899'],
      });
    } catch {
      // safe fallback
    }

    const updated = claimQuestReward(quest.id);
    if (updated) {
      addXP(quest.xpReward, `Misión Diaria: ${quest.title}`);
      refreshQuests();
    }

    setTimeout(() => {
      setClaimingId(null);
    }, 400);
  };

  const handleClaimGrandBonus = () => {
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

    // 2. Mark claimed in retention storage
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
  };

  const getQuestIcon = (type: DailyQuest['iconType']) => {
    switch (type) {
      case 'compass':
        return <Compass className="w-4 h-4 text-emerald-400" />;
      case 'utensils':
        return <UtensilsCrossed className="w-4 h-4 text-amber-400" />;
      case 'sparkles':
        return <Sparkles className="w-4 h-4 text-rose-400" />;
      default:
        return <Sparkles className="w-4 h-4 text-amber-400" />;
    }
  };

  return (
    <div
      id="daily-quests-widget"
      className={`rounded-3xl bg-[#130f0d] border-2 border-amber-600/40 shadow-xl overflow-hidden relative transition-all duration-300 ${className}`}
    >
      {/* Top Aguayo Ribbon */}
      <div className="h-1 aguayo-ribbon" />

      {/* Header Bar */}
      <div className="p-3.5 sm:p-4 bg-gradient-to-r from-[#1a1411] via-[#15100d] to-[#1a1411] border-b border-[#2b211a] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="p-2 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/40 shrink-0 shadow-sm">
            <Gift className="w-4 h-4" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-xs sm:text-sm font-black text-stone-100 font-serif tracking-tight truncate">
                Misiones del Chasqui
              </h3>
              <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-md bg-orange-950/80 text-orange-300 border border-orange-500/40 flex items-center gap-0.5 shrink-0 font-mono">
                <Flame className="w-2.5 h-2.5 fill-orange-400 text-orange-400" />
                <span>Racha x{state.currentStreak >= 3 ? '1.5' : '1.2'}</span>
              </span>
            </div>
            <div className="flex items-center gap-2 text-[10.5px] text-stone-400 mt-0.5">
              <span>Hitos Diarios:</span>
              <span className="font-bold text-amber-300 font-mono">
                {completedCount}/{quests.length}
              </span>
              <span className="text-stone-500">•</span>
              <span className="text-stone-400 text-[10px]">
                {allCompleted ? '¡Todas listas!' : 'Renuevan a medianoche'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {/* Open as Modal Popup Button */}
          <button
            type="button"
            onClick={() => {
              haptics.trigger('selection');
              setIsChasquiQuestsOpen(true);
            }}
            className="p-1.5 sm:p-2 rounded-xl bg-[#1f1713] hover:bg-[#281e18] border border-[#382b22] hover:border-amber-500/50 text-stone-300 hover:text-amber-300 transition shrink-0 cursor-pointer"
            aria-label="Abrir en ventana emergente"
            title="Abrir en ventana emergente"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>

          {/* Collapsible toggle */}
          <button
            type="button"
            onClick={() => {
              haptics.trigger('selection');
              setIsExpanded((prev) => !prev);
            }}
            className="p-1.5 sm:p-2 rounded-xl bg-[#1f1713] hover:bg-[#281e18] border border-[#382b22] text-stone-300 hover:text-amber-300 transition shrink-0 cursor-pointer"
            aria-expanded={isExpanded}
            aria-label={isExpanded ? 'Ocultar misiones diarias' : 'Mostrar misiones diarias'}
            title={isExpanded ? 'Plegar misiones' : 'Desplegar misiones'}
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-[#0c0908] h-1.5 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-rose-600 via-amber-500 to-emerald-500 transition-all duration-500"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Quests Content */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="p-3 sm:p-4 space-y-2.5 overflow-hidden"
          >
            {quests.map((quest) => {
              const isDone = quest.completed;
              const isClaimed = quest.claimed;
              const isClaiming = claimingId === quest.id;

              return (
                <div
                  key={quest.id}
                  className={`p-3 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 ${
                    isClaimed
                      ? 'bg-[#100d0b]/80 border-[#241c16] opacity-75'
                      : isDone
                      ? 'bg-gradient-to-r from-amber-950/40 via-[#1d1511] to-emerald-950/30 border-amber-500/50 shadow-md shadow-amber-950/30'
                      : 'bg-[#17120f] border-[#2c221b] hover:border-amber-500/30'
                  }`}
                >
                  {/* Left info & progress status */}
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Status Checkbox / Icon */}
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border shadow-sm transition ${
                        isClaimed
                          ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-400'
                          : isDone
                          ? 'bg-amber-500/20 border-amber-400 text-amber-300 animate-pulse'
                          : 'bg-[#110d0b] border-[#382b22] text-stone-500'
                      }`}
                    >
                      {isClaimed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        getQuestIcon(quest.iconType)
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`text-xs font-bold leading-snug truncate ${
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

                      <p className="text-[10px] text-stone-400 line-clamp-1 leading-normal">
                        {quest.description}
                      </p>

                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] font-mono font-bold text-amber-400">
                          +{quest.xpReward} XP
                        </span>
                        <span className="text-stone-600 text-[9px]">•</span>
                        <span
                          className={`text-[9.5px] font-bold font-mono ${
                            isDone ? 'text-emerald-400' : 'text-stone-400'
                          }`}
                        >
                          ({quest.current}/{quest.target})
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Action Button: Reclamar vs Ir a Acción vs Reclamado */}
                  <div className="shrink-0">
                    {isClaimed ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400/90 bg-emerald-950/60 border border-emerald-500/30 px-2.5 py-1.5 rounded-xl">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>Reclamado</span>
                      </span>
                    ) : isDone ? (
                      <button
                        type="button"
                        id={`claim-quest-${quest.id}`}
                        disabled={isClaiming}
                        onClick={() => handleClaim(quest)}
                        className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-black text-xs shadow-lg shadow-amber-950/50 border border-amber-300 transition active:scale-95 flex items-center gap-1.5 cursor-pointer animate-bounce"
                        title={`Reclamar +${quest.xpReward} XP por completar esta misión`}
                      >
                        <Sparkles className="w-3.5 h-3.5 text-stone-950 fill-current" />
                        <span>Reclamar XP</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          if (onNavigateTab) {
                            onNavigateTab(quest.actionTab);
                          }
                        }}
                        className="px-2.5 py-1.5 rounded-xl bg-[#231a15] hover:bg-[#2f231c] border border-[#3e3025] hover:border-amber-500/50 text-stone-300 hover:text-amber-300 text-[11px] font-bold transition flex items-center gap-1 cursor-pointer"
                        title={`Ir a ${quest.actionLabel}`}
                      >
                        <span>{quest.actionLabel}</span>
                        <ArrowRight className="w-3 h-3 text-stone-400" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}

            {/* All Quests Completed Grand Bonus Banner */}
            {allCompleted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-3 p-3.5 rounded-2xl bg-gradient-to-r from-amber-950/60 via-[#22160f] to-rose-950/60 border-2 border-amber-500/60 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg"
              >
                <div className="flex items-center gap-2.5 text-left w-full sm:w-auto">
                  <div className="p-2 rounded-xl bg-amber-500 text-stone-950 shadow-md shrink-0 font-bold">
                    ⭐
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-amber-200 uppercase tracking-wide">
                      ¡Gran Racha Diaria Pachamama!
                    </h4>
                    <p className="text-[10px] text-stone-300">
                      Has completado las 3 misiones de hoy con sabiduría ancestral.
                    </p>
                  </div>
                </div>

                <div className="w-full sm:w-auto flex items-center gap-2">
                  {allBonusClaimed ? (
                    <span className="w-full sm:w-auto text-center text-[11px] font-bold text-emerald-300 bg-emerald-950/90 border border-emerald-500/50 px-3 py-2 rounded-xl flex items-center justify-center gap-1.5 shadow-sm">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Reclamado: ⚡ +150 XP + 🌿 1 Koa Silvestre</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      id="claim-grand-daily-bonus-btn"
                      onClick={handleClaimGrandBonus}
                      className="w-full sm:w-auto py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 via-rose-500 to-amber-500 hover:brightness-110 text-stone-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-amber-950/60 border border-amber-300 transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer animate-pulse"
                      title="Reclamar Recompensa Dual: 150 XP y 1 Koa Ceremonial Silvestre"
                    >
                      <Gift className="w-4 h-4 text-stone-950 shrink-0" />
                      <span className="flex items-center gap-1.5 whitespace-nowrap">
                        <span>Reclamar:</span>
                        <span className="px-1.5 py-0.5 rounded-md bg-black/30 text-stone-950 font-mono font-black flex items-center gap-0.5">
                          ⚡ 150 XP
                        </span>
                        <span>+</span>
                        <span className="px-1.5 py-0.5 rounded-md bg-black/30 text-stone-950 font-mono font-black flex items-center gap-0.5">
                          🌿 1 Koa
                        </span>
                      </span>
                    </button>
                  )}
                </div>
              </motion.div>
            )}

            {/* Ethical Rewarded Bonus Option for Retention */}
            <div className="pt-1 flex items-center justify-between text-[10px] text-stone-400 border-t border-[#241c16]">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-amber-400" />
                <span>Nuevas misiones en 24h</span>
              </span>

              {allCompleted && (
                <RewardedAdRewardButton
                  baseXP={150}
                  contextTitle="Bono de Misiones Diarias"
                  className="py-1.5 px-2.5 text-[10px]"
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
