import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Flame,
  Zap,
  Gift,
  CheckCircle2,
  X,
  Compass,
  UtensilsCrossed,
  Sparkles,
  Tv,
  Heart,
  RotateCcw,
  ShieldCheck,
  ChevronRight,
  Send,
  Lock,
} from 'lucide-react';
import { useChasquiLiveOps } from '../hooks/useChasquiLiveOps';
import { useAyniExchange } from '../hooks/useAyniExchange';
import { useNutritionGame } from '../context/NutritionGameContext';
import { retroAudio } from '../utils/retroAudio';
import { haptics } from '../utils/haptics';
import { ActiveTab } from './Navbar';

export interface ChasquiLiveOpsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab?: (tab: ActiveTab) => void;
  defaultSubTab?: 'missions' | 'stamina' | 'ayni';
}

type SubTab = 'missions' | 'stamina' | 'ayni';

export const ChasquiLiveOpsModal: React.FC<ChasquiLiveOpsModalProps> = ({
  isOpen,
  onClose,
  onNavigateTab,
  defaultSubTab = 'missions',
}) => {
  const [activeSubTab, setActiveSubTab] = useState<SubTab>(defaultSubTab);
  const [ayniFeedback, setAyniFeedback] = useState<string | null>(null);

  const {
    missions,
    streakDays,
    streakMultiplier,
    isStreakAtRisk,
    stamina,
    completedMissionsCount,
    totalMissionsCount,
    allMissionsBonusClaimed,
    isAdLoading,
    claimMissionReward,
    claimAllBonus,
    consumeRegionalRemedy,
    replenishWithAncestralDrinkAd,
    recoverStreakWithAd,
  } = useChasquiLiveOps();

  const {
    contacts: ayniContacts,
    totalGiftsSentToday,
    dailyChestClaimed,
    communityKarma,
    canClaimChest,
    sendAyniGift,
    claimDailyAyniChest,
  } = useAyniExchange();

  const { state: gameState, addXP, modifyPantryStock, unlockIngredient } = useNutritionGame();

  if (!isOpen) return null;

  const handleClaimReward = (missionId: string) => {
    const reward = claimMissionReward(missionId);
    if (reward) {
      addXP(reward.xp, 'Misión del Chasqui');
      if (reward.ingredientId && reward.grams) {
        modifyPantryStock(reward.ingredientId, reward.grams);
        unlockIngredient(reward.ingredientId);
      }
    }
  };

  const handleClaimMasterBonus = () => {
    const success = claimAllBonus();
    if (success) {
      const bonusXP = Math.round(300 * streakMultiplier);
      addXP(bonusXP, 'Bonus Maestro Chasqui Diario');
      modifyPantryStock('quinua_real', 250);
    }
  };

  const handleSendAyni = (contactId: string, ingredientId: string) => {
    const res = sendAyniGift(contactId, ingredientId, 100);
    setAyniFeedback(res.message);
    setTimeout(() => setAyniFeedback(null), 4000);
  };

  const handleClaimAyniChest = () => {
    const res = claimDailyAyniChest();
    setAyniFeedback(res.message);
    setTimeout(() => setAyniFeedback(null), 4000);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-xs overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-labelledby="chasqui-liveops-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 80, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 80, scale: 0.95 }}
        transition={{ type: 'spring', damping: 28, stiffness: 380 }}
        className="w-full max-w-lg max-h-[90vh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-[#140d09] border-2 border-[#eab308]/70 shadow-[0_20px_60px_rgba(0,0,0,0.95)] text-stone-100 overflow-hidden relative my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* SMB3 Pixel-Art Aguayo Trim (Top) */}
        <div className="h-1.5 w-full bg-gradient-to-r from-red-600 via-yellow-500 via-emerald-500 to-sky-500 border-b border-black/40 shrink-0" />

        {/* Mobile Pull Handle */}
        <div className="sm:hidden w-full flex justify-center pt-2 pb-0.5 shrink-0">
          <div className="w-12 h-1.5 bg-stone-700/80 rounded-full" />
        </div>

        {/* Modal Header */}
        <div className="px-4 py-3 bg-[#20150e] border-b-2 border-[#422919] flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5">
            {/* SMB3 Question Block */}
            <motion.div
              animate={{ rotate: [0, -3, 3, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="w-8 h-8 rounded-lg bg-gradient-to-b from-amber-400 to-amber-600 border-2 border-yellow-200 shadow-[0_3px_0_#78350f] flex items-center justify-center font-mono font-black text-stone-950 text-sm"
            >
              ?
            </motion.div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3
                  id="chasqui-liveops-title"
                  className="text-sm sm:text-base font-black text-amber-200 font-serif tracking-tight"
                >
                  MISIONES DEL CHASQUI
                </h3>
                <span className="text-[9px] font-mono font-black px-1.5 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-600/50">
                  LIVEOPS
                </span>
              </div>
              <p className="text-[10.5px] font-mono text-stone-400 leading-tight">
                Economía de Recompensas & Resistencia en Altura
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              retroAudio.playStepSound();
              haptics.trigger('light');
              onClose();
            }}
            className="p-1.5 rounded-xl bg-[#2e1d13] hover:bg-[#3e271a] text-stone-400 hover:text-amber-300 border border-[#523320] transition cursor-pointer"
            aria-label="Cerrar modal de misiones"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Multi-Tab Selector (Misiones | Energía | Ayni) */}
        <div className="grid grid-cols-3 gap-1 p-2 bg-[#1b110b] border-b-2 border-[#382215] shrink-0 text-xs font-mono font-bold">
          <button
            onClick={() => {
              retroAudio.playStepSound();
              haptics.trigger('selection');
              setActiveSubTab('missions');
            }}
            className={`py-2 px-2 rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer ${
              activeSubTab === 'missions'
                ? 'bg-amber-500 text-stone-950 shadow-[0_3px_0_#92400e] border border-yellow-200'
                : 'bg-[#261810] text-stone-400 hover:text-amber-200 border border-[#442817]'
            }`}
          >
            <Flame className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Misiones ({completedMissionsCount}/3)</span>
          </button>

          <button
            onClick={() => {
              retroAudio.playStepSound();
              haptics.trigger('selection');
              setActiveSubTab('stamina');
            }}
            className={`py-2 px-2 rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer ${
              activeSubTab === 'stamina'
                ? 'bg-amber-500 text-stone-950 shadow-[0_3px_0_#92400e] border border-yellow-200'
                : 'bg-[#261810] text-stone-400 hover:text-amber-200 border border-[#442817]'
            }`}
          >
            <Zap className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Resistencia ({stamina.currentStamina}%)</span>
          </button>

          <button
            onClick={() => {
              retroAudio.playStepSound();
              haptics.trigger('selection');
              setActiveSubTab('ayni');
            }}
            className={`py-2 px-2 rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer ${
              activeSubTab === 'ayni'
                ? 'bg-amber-500 text-stone-950 shadow-[0_3px_0_#92400e] border border-yellow-200'
                : 'bg-[#261810] text-stone-400 hover:text-amber-200 border border-[#442817]'
            }`}
          >
            <Heart className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Ayni ({totalGiftsSentToday})</span>
          </button>
        </div>

        {/* Tab Contents Container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* TAB 1: Misiones del Chasqui & Streak System */}
          {activeSubTab === 'missions' && (
            <div className="space-y-4">
              {/* Streak Multiplier Ribbon & Graceful Recovery Banner */}
              <div className="rounded-2xl bg-gradient-to-r from-[#29170e] via-[#351e12] to-[#29170e] border-2 border-amber-600/60 p-3.5 shadow-md space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-orange-500/20 text-orange-400 border border-orange-500/40">
                      <Flame className="w-4 h-4 fill-orange-400 animate-pulse" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-black text-amber-200">
                          Racha Chasqui: {streakDays} Días
                        </span>
                        <span className="text-[10px] font-mono font-black px-1.5 py-0.5 rounded-md bg-amber-500 text-stone-950 border border-yellow-200 shadow-xs">
                          x{streakMultiplier} MULTIPLICADOR
                        </span>
                      </div>
                      <p className="text-[10px] font-mono text-stone-400">
                        Cada misión otorga XP y cosechas multiplicadas por tu racha activa.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Graceful Streak Recovery with Rewarded Ad */}
                {isStreakAtRisk && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="pt-2 border-t border-amber-700/40 flex flex-col sm:flex-row items-center justify-between gap-2"
                  >
                    <div className="text-[10.5px] text-rose-300 font-mono">
                      ⚠️ ¡Racha en peligro! No completaste misiones ayer.
                    </div>
                    <button
                      onClick={recoverStreakWithAd}
                      disabled={isAdLoading}
                      className="w-full sm:w-auto px-3 py-1.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:brightness-110 text-white text-[11px] font-mono font-black flex items-center justify-center gap-1.5 shadow-[0_3px_0_#78350f] border border-amber-300 active:scale-95 cursor-pointer disabled:opacity-50"
                    >
                      <Tv className="w-3.5 h-3.5" />
                      <span>{isAdLoading ? 'Restaurando...' : 'Salvar Racha (Ver Anuncio)'}</span>
                    </button>
                  </motion.div>
                )}
              </div>

              {/* List of 3 Daily Missions */}
              <div className="space-y-3">
                {missions.map((mission) => {
                  const effectiveXP = Math.round(mission.reward.xp * streakMultiplier);
                  return (
                    <div
                      key={mission.id}
                      className={`p-3.5 rounded-2xl border-2 transition-all shadow-sm ${
                        mission.completed
                          ? 'bg-[#1a2015] border-emerald-500/60'
                          : 'bg-[#1b120c] border-[#3f2719]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5 min-w-0 flex-1">
                          <div
                            className={`p-2 rounded-xl border mt-0.5 shrink-0 ${
                              mission.completed
                                ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                                : 'bg-[#291a11] text-amber-400 border-[#472c1c]'
                            }`}
                          >
                            {mission.requirementType === 'gather_superfood' && (
                              <Compass className="w-4 h-4" />
                            )}
                            {mission.requirementType === 'solve_trivia' && (
                              <Sparkles className="w-4 h-4" />
                            )}
                            {mission.requirementType === 'synthesize_recipe' && (
                              <UtensilsCrossed className="w-4 h-4" />
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <h4 className="text-xs font-bold text-amber-100 truncate">
                                {mission.title}
                              </h4>
                              <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-[#291910] text-amber-300 border border-amber-600/40">
                                {mission.targetRegion}
                              </span>
                            </div>
                            <p className="text-[11px] text-stone-300 leading-snug mt-0.5">
                              {mission.description}
                            </p>

                            {/* Progress bar */}
                            <div className="mt-2 flex items-center gap-2">
                              <div className="flex-1 h-2 bg-[#2d1b11] rounded-full overflow-hidden border border-[#492e1f]">
                                <div
                                  className={`h-full transition-all duration-300 ${
                                    mission.completed ? 'bg-emerald-400' : 'bg-amber-500'
                                  }`}
                                  style={{
                                    width: `${Math.min(
                                      100,
                                      (mission.progress / mission.threshold) * 100
                                    )}%`,
                                  }}
                                />
                              </div>
                              <span className="text-[10px] font-mono text-stone-400">
                                {mission.progress}/{mission.threshold}
                              </span>
                            </div>

                            {/* Rewards preview */}
                            <div className="mt-2 flex items-center gap-2 text-[10px] font-mono text-amber-300/90 flex-wrap">
                              <span>+{effectiveXP} XP</span>
                              {mission.reward.ingredientName && (
                                <span className="flex items-center gap-1 text-stone-300">
                                  <span>{mission.reward.ingredientEmoji}</span>
                                  <span>
                                    +{mission.reward.grams}g {mission.reward.ingredientName}
                                  </span>
                                </span>
                              )}
                              {mission.reward.rareSeed && (
                                <span className="text-emerald-300">
                                  🌱 {mission.reward.rareSeed.name}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Claim or Action Button */}
                        <div className="shrink-0 flex flex-col items-end">
                          {mission.claimed ? (
                            <div className="px-2.5 py-1 rounded-xl bg-stone-900 text-stone-500 border border-stone-800 text-[10px] font-mono font-bold flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                              <span>Reclamado</span>
                            </div>
                          ) : mission.completed ? (
                            <button
                              onClick={() => handleClaimReward(mission.id)}
                              className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 hover:brightness-110 text-white font-mono font-black text-xs shadow-[0_3px_0_#14532d] border border-green-300 active:scale-95 transition cursor-pointer"
                            >
                              Reclamar
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                onClose();
                                if (onNavigateTab) {
                                  if (mission.requirementType === 'synthesize_recipe') {
                                    onNavigateTab('kitchen');
                                  } else if (mission.requirementType === 'solve_trivia') {
                                    onNavigateTab('exploration');
                                  } else {
                                    onNavigateTab('exploration');
                                  }
                                }
                              }}
                              className="px-2.5 py-1 rounded-xl bg-[#28180f] hover:bg-[#382215] text-amber-300 border border-[#4d2f1d] text-[10px] font-mono font-bold flex items-center gap-1 cursor-pointer transition"
                            >
                              <span>Ir</span>
                              <ChevronRight className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Master Chest (When all 3 completed) */}
              <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#20140b] to-[#2c1a0e] border-2 border-amber-500/40 flex items-center justify-between gap-3 shadow-md">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center shrink-0">
                    <Gift className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-amber-200 font-serif">
                      Cofre Maestro del Chasqui
                    </h4>
                    <p className="text-[10px] font-mono text-stone-400">
                      Completa las 3 misiones hoy para reclamar +{Math.round(300 * streakMultiplier)}{' '}
                      XP y 250g de Quinua Real.
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleClaimMasterBonus}
                  disabled={completedMissionsCount < totalMissionsCount || allMissionsBonusClaimed}
                  className={`px-3 py-1.5 rounded-xl font-mono font-black text-xs transition cursor-pointer ${
                    allMissionsBonusClaimed
                      ? 'bg-stone-900 text-stone-500 border border-stone-800'
                      : completedMissionsCount === totalMissionsCount
                      ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-stone-950 shadow-[0_3px_0_#92400e] border border-yellow-200 active:scale-95'
                      : 'bg-[#22150e] text-stone-500 border border-[#3b2316] opacity-60 cursor-not-allowed'
                  }`}
                >
                  {allMissionsBonusClaimed ? 'Reclamado' : 'Abrir Cofre'}
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: Stamina / Resistencia en Altura */}
          {activeSubTab === 'stamina' && (
            <div className="space-y-4">
              {/* Stamina Meter Gauge */}
              <div className="p-4 rounded-2xl bg-[#1b120c] border-2 border-[#472d1d] shadow-sm space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/40">
                      <Zap className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-amber-200">
                        Resistencia Biológica en Altura
                      </h4>
                      <p className="text-[10px] font-mono text-stone-400">
                        Consumo celular regulado por la altitud y la presión de O2.
                      </p>
                    </div>
                  </div>
                  <span className="text-base font-mono font-black text-amber-300">
                    {stamina.currentStamina}%
                  </span>
                </div>

                {/* Progress bar */}
                <div className="h-3 w-full bg-[#27170e] rounded-full overflow-hidden border border-[#482c1a]">
                  <motion.div
                    className={`h-full ${
                      stamina.currentStamina > 50
                        ? 'bg-gradient-to-r from-amber-500 to-emerald-400'
                        : stamina.currentStamina > 20
                        ? 'bg-amber-500'
                        : 'bg-rose-500'
                    }`}
                    style={{ width: `${stamina.currentStamina}%` }}
                  />
                </div>

                {/* Simulated Hypoxia Info Notice */}
                <div className="p-2.5 rounded-xl bg-[#231710] border border-[#412717] text-[10.5px] font-mono text-stone-300 space-y-1">
                  <div className="flex items-center justify-between text-amber-400 font-bold">
                    <span>Curva de Fricción Orográfica:</span>
                    <span>Multiplicador x{stamina.hypoxiaMultiplier}</span>
                  </div>
                  <p className="text-stone-400 leading-snug">
                    En ascensos a más de 3.000 msnm (Altiplano y Salares), la hipoxia incrementa el
                    gasto de resistencia un 250% por acción de descubrimiento.
                  </p>
                </div>
              </div>

              {/* Three Stamina Replenishment Options (Passive, Remedy, Opt-in Rewarded Ad) */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono font-black text-amber-300 uppercase tracking-wider">
                  Vías de Recuperación Biológica:
                </h4>

                {/* Option A: Passive Retention Timer */}
                <div className="p-3 rounded-2xl bg-[#18100a] border border-[#3e2719] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-[#261810] text-cyan-400 border border-[#42291b]">
                      <RotateCcw className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-stone-200">
                        Descanso Pasivo en el Tambo
                      </h5>
                      <p className="text-[10px] font-mono text-stone-400">
                        Regeneración natural: +4% cada 45 segundos sin esfuerzo.
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-cyan-400 px-2 py-1 rounded bg-cyan-950/60 border border-cyan-500/40">
                    Activo
                  </span>
                </div>

                {/* Option B: Consume Herbal Remedy (Synthesized in Kitchen) */}
                <div className="p-3 rounded-2xl bg-[#18100a] border border-[#3e2719] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-[#261810] text-emerald-400 border border-[#42291b]">
                      <UtensilsCrossed className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-stone-200">
                        Infusión de Muña Khoa o Mate de Coca
                      </h5>
                      <p className="text-[10px] font-mono text-stone-400">
                        Restaura +45% de resistencia celular al instante.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => consumeRegionalRemedy('Mate de Muña y Coca Ancestral', 45)}
                    className="px-3 py-1.5 rounded-xl bg-[#2b1b11] hover:bg-[#3b2416] text-emerald-300 border border-emerald-500/40 text-xs font-mono font-bold cursor-pointer active:scale-95 transition"
                  >
                    Tomar
                  </button>
                </div>

                {/* Option C: Opt-in Rewarded Ad ("Bebida de los Ancestros") */}
                <div className="p-3 rounded-2xl bg-gradient-to-r from-[#22160d] to-[#2d1b0f] border-2 border-amber-500/50 flex items-center justify-between gap-3 shadow-md">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/40">
                      <Tv className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h5 className="text-xs font-bold text-amber-200">
                          Bebida de los Ancestros
                        </h5>
                        <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-amber-500 text-stone-950">
                          +50% ENERGÍA
                        </span>
                      </div>
                      <p className="text-[10px] font-mono text-stone-400">
                        Mira un breve mensaje sagrado (anuncio recompensado) sin cortes forzados.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={replenishWithAncestralDrinkAd}
                    disabled={isAdLoading || stamina.currentStamina >= 100}
                    className="px-3 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-stone-950 font-mono font-black text-xs shadow-[0_3px_0_#92400e] border border-yellow-200 active:scale-95 transition cursor-pointer disabled:opacity-50"
                  >
                    {isAdLoading ? 'Cargando...' : 'Beber (+50%)'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Ayni Comunitario (Red de Chasquis & Reciprocal Gifting) */}
          {activeSubTab === 'ayni' && (
            <div className="space-y-4">
              {/* Andean Reciprocity Intro Banner */}
              <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#20140b] via-[#2a1a0e] to-[#20140b] border-2 border-amber-600/50 shadow-md space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/40">
                      <Heart className="w-4 h-4 fill-rose-400" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-amber-200 font-serif">
                        Principio Ancestral del Ayni
                      </h4>
                      <p className="text-[10px] font-mono text-stone-400">
                        "Hoy por ti, mañana por mí": Comparte cosechas y recibe sabiduría recíproca.
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-stone-400 block">Karma Andino</span>
                    <span className="text-xs font-mono font-black text-amber-300">
                      {communityKarma} pts
                    </span>
                  </div>
                </div>

                {/* Feedback Toast message */}
                {ayniFeedback && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-2 rounded-xl bg-emerald-950/80 border border-emerald-500/50 text-[11px] font-mono text-emerald-300 text-center"
                  >
                    {ayniFeedback}
                  </motion.div>
                )}
              </div>

              {/* Daily Community Ayni Chest */}
              <div className="p-3 rounded-2xl bg-[#1b120c] border border-amber-500/30 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/40">
                    <Gift className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-amber-100">
                      Cofre Comunitario del Ayni
                    </h5>
                    <p className="text-[10px] font-mono text-stone-400">
                      Envía al menos 1 ofrenda hoy para desbloquear +250 XP y Quinua Real.
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleClaimAyniChest}
                  disabled={!canClaimChest}
                  className={`px-3 py-1.5 rounded-xl font-mono font-black text-xs transition cursor-pointer ${
                    dailyChestClaimed
                      ? 'bg-stone-900 text-stone-500 border border-stone-800'
                      : canClaimChest
                      ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-stone-950 shadow-[0_3px_0_#14532d] border border-green-200 active:scale-95'
                      : 'bg-[#251710] text-stone-500 border border-[#3e271a] cursor-not-allowed opacity-60'
                  }`}
                >
                  {dailyChestClaimed ? 'Reclamado' : 'Reclamar Cofre'}
                </button>
              </div>

              {/* Asynchronous Chasqui Contacts List */}
              <div className="space-y-2.5">
                <h5 className="text-xs font-mono font-black text-amber-300 uppercase tracking-wider">
                  Contactos de la Red de Chasquis:
                </h5>

                {ayniContacts.map((contact) => {
                  const hasStock =
                    (gameState.pantryStock?.[contact.favoredIngredientId] || 0) >= 100;
                  const availableGrams =
                    gameState.pantryStock?.[contact.favoredIngredientId] || 0;

                  return (
                    <div
                      key={contact.id}
                      className="p-3 rounded-2xl bg-[#18100a] border border-[#3e271a] flex items-center justify-between gap-3 hover:border-amber-600/40 transition-colors shadow-xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0 flex-1">
                        <div className="w-10 h-10 rounded-2xl bg-[#251810] border border-[#482e1d] flex items-center justify-center text-xl shrink-0">
                          {contact.avatarEmoji}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <h6 className="text-xs font-bold text-stone-200 truncate">
                              {contact.name}
                            </h6>
                            <span className="text-[9px] font-mono text-amber-400 px-1 py-0.2 rounded bg-[#261910] border border-[#422919]">
                              {contact.altitudeMeters}m
                            </span>
                          </div>
                          <p className="text-[10.5px] font-mono text-stone-400 truncate">
                            {contact.community} ({contact.region})
                          </p>
                          <p className="text-[10px] font-mono text-amber-300/80 mt-0.5 truncate">
                            Solicita: {contact.favoredIngredientEmoji} {contact.favoredIngredientName}{' '}
                            (Tienes {availableGrams}g)
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0">
                        {contact.giftReceivedToday ? (
                          <div className="px-2.5 py-1 rounded-xl bg-stone-900 text-stone-500 border border-stone-800 text-[10px] font-mono font-bold flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                            <span>Intercambiado</span>
                          </div>
                        ) : (
                          <button
                            onClick={() =>
                              handleSendAyni(contact.id, contact.favoredIngredientId)
                            }
                            disabled={!hasStock}
                            className={`px-3 py-1.5 rounded-xl font-mono font-bold text-xs flex items-center gap-1.5 transition cursor-pointer ${
                              hasStock
                                ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-[0_3px_0_#78350f] border border-amber-300 active:scale-95'
                                : 'bg-[#261810] text-stone-500 border border-[#3f2719] cursor-not-allowed opacity-50'
                            }`}
                            title={
                              hasStock
                                ? 'Enviar 100g de ofrenda y recibir cosecha recíproca'
                                : 'No tienes suficientes gramos en tu despensa'
                            }
                          >
                            <Send className="w-3 h-3" />
                            <span>Enviar 100g</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* SMB3 Pixel-Art Aguayo Trim (Bottom) */}
        <div className="h-2 w-full bg-gradient-to-r from-red-600 via-yellow-500 via-emerald-500 to-sky-500 border-t border-black/40" />
      </motion.div>
    </div>
  );
};
