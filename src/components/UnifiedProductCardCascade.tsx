import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  ChevronDown,
  Sparkles,
  Zap,
  Heart,
  Activity,
  Leaf,
  Plus,
  Minus,
  ChefHat,
  Unlock,
  Video,
  ArrowRight,
  BookOpen,
  MapPin,
  Flame,
  Info,
  Layers,
  ExternalLink,
  X,
  Lock,
} from 'lucide-react';
import { SuperfoodNutritionalProfile, TrafficLightItem, getSuperfoodNutritionalProfile } from '../data/superfoodNutritionalProfiles';
import { AndeanIngredient } from '../types/nutrition';
import { getSuperfoodEthnoData } from '../data/superfoodEthnoPreparation';
import { UnifiedSuperfoodData, getUnifiedSuperfoodData } from '../data/unifiedSuperfoodCatalog';
import { retroAudio } from '../utils/retroAudio';
import { haptics } from '../utils/haptics';

export interface UnifiedProductCardCascadeProps {
  foodId?: string;
  initialDeepModalOpen?: boolean;
  profile?: SuperfoodNutritionalProfile;
  unifiedData?: UnifiedSuperfoodData;
  ingredient?: AndeanIngredient | null;
  isUnlocked?: boolean;
  mode?: 'adventure' | 'pantry';
  pantryStockGrams?: number;
  onAddStock?: (grams: number) => void;
  onDecreaseStock?: (grams: number) => void;
  onChallengeGuardian?: () => void;
  onUnlockWithVideo?: () => void;
  onNavigateToKitchen?: (ingredientId: string) => void;
  onNavigateToPantry?: (ingredientId: string) => void;
  onNavigateToAdventure?: (floorId?: string) => void;
  onOpenCodex?: (ingredient?: AndeanIngredient) => void;
  customHeaderExtra?: React.ReactNode;
  className?: string;
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  protein: <Zap className="w-3.5 h-3.5 text-emerald-400" />,
  fiber: <Leaf className="w-3.5 h-3.5 text-emerald-400" />,
  glycemic: <Activity className="w-3.5 h-3.5 text-emerald-400" />,
  fats: <Heart className="w-3.5 h-3.5 text-emerald-400" />,
  antinutrients: <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />,
  micronutrients: <Sparkles className="w-3.5 h-3.5 text-emerald-400" />,
};

/**
 * UnifiedProductCardCascade
 *
 * Single Source of Truth for Superfood Display in both Alacena (Pantry)
 * and Adventure (Vertical Altitudinal Trail) modes.
 *
 * Implements Level 1 (Fast & Clean Yuka-style Cascade) and Level 2
 * (In-Depth Progressive Disclosure Modal with Bioactive Breakdown,
 * Antinutrient Neutralization, and Bolivian Ethnobotanical Citations).
 */
export const UnifiedProductCardCascade: React.FC<UnifiedProductCardCascadeProps> = ({
  foodId,
  initialDeepModalOpen = false,
  profile: propProfile,
  unifiedData: propUnifiedData,
  ingredient,
  isUnlocked = true,
  mode = 'adventure',
  pantryStockGrams = 0,
  onAddStock,
  onDecreaseStock,
  onChallengeGuardian,
  onUnlockWithVideo,
  onNavigateToKitchen,
  onNavigateToPantry,
  onNavigateToAdventure,
  onOpenCodex,
  customHeaderExtra,
  className = '',
}) => {
  // Resolve ingredient ID and effective profile & unified data
  const resolvedIngredientId =
    foodId ||
    propProfile?.ingredientId ||
    propUnifiedData?.id ||
    ingredient?.id ||
    'castana_amazonica';
  const profile = useMemo(() => {
    if (propProfile) return propProfile;
    return getSuperfoodNutritionalProfile(resolvedIngredientId);
  }, [propProfile, resolvedIngredientId]);

  const effectiveUnifiedData = useMemo(() => {
    if (propUnifiedData) return propUnifiedData;
    return getUnifiedSuperfoodData(resolvedIngredientId);
  }, [propUnifiedData, resolvedIngredientId]);

  // Level 1: Accordion item toggle inside the quick cascade
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);

  // Level 2: "Mayor Información" Deep Breakdown Modal (Can open by default)
  const [isDeepModalOpen, setIsDeepModalOpen] = useState<boolean>(initialDeepModalOpen);

  useEffect(() => {
    if (initialDeepModalOpen) {
      setIsDeepModalOpen(true);
    }
  }, [initialDeepModalOpen]);

  // Retrieve rich ethnobotanical & antinutrient neutralization data
  const ethnoData = useMemo(() => {
    return getSuperfoodEthnoData(profile.ingredientId);
  }, [profile.ingredientId]);

  const toggleItem = (id: string) => {
    retroAudio.playStepSound();
    haptics.trigger('selection');
    setExpandedItemId((prev) => (prev === id ? null : id));
  };

  const handleOpenDeepModal = () => {
    retroAudio.playCollectSound();
    haptics.trigger('selection');
    setIsDeepModalOpen(true);
  };

  const handleCloseDeepModal = () => {
    retroAudio.playStepSound();
    setIsDeepModalOpen(false);
  };

  const imageUrl = ingredient?.imageUrl;
  const imageEmoji = ingredient?.imageEmoji || '🌿';

  return (
    <div id={`unified-product-cascade-${profile.ingredientId}`} className={`w-full space-y-4 text-stone-200 ${className}`}>
      {/* =========================================================================
          NIVEL 1: VISTA PRINCIPAL (LIMPIA Y RÁPIDA)
      ========================================================================= */}

      {/* 1.1 ENCABEZADO Y DETALLES CLAVE DEL PRODUCTO */}
      <section className={`rounded-2xl border p-4 sm:p-5 shadow-xl relative overflow-hidden transition-all ${
        isUnlocked
          ? 'bg-[#14110f] border-[#2b231d]'
          : 'bg-[#120f0d] border-stone-800/80 opacity-95'
      }`}>
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row items-start justify-between gap-3.5 relative z-10">
          {/* Left: Product Image & Identity */}
          <div className="flex items-start gap-3 sm:gap-4 min-w-0 flex-1 w-full">
            {/* Image Container - Destacado y ampliado para móvil y tablet sin deformarse */}
            <div className={`w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-xl bg-white/95 border border-stone-200/50 p-2 shadow-xs flex items-center justify-center shrink-0 relative overflow-hidden group ${
              !isUnlocked ? 'grayscale contrast-90 opacity-80' : ''
            }`}>
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={profile.commonName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-xl shadow-xs transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <span className="text-4xl md:text-5xl">{imageEmoji}</span>
              )}
              <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded-md bg-stone-900/90 border border-stone-700 text-[9px] font-mono text-stone-200 shadow-xs">
                {profile.altitudeDisplay}
              </span>
              {!isUnlocked && (
                <div className="absolute inset-0 bg-black/45 rounded-xl flex items-center justify-center backdrop-blur-[1px]">
                  <Lock className="w-6 h-6 sm:w-7 sm:h-7 text-amber-300 drop-shadow-md" />
                </div>
              )}
            </div>

            {/* Titles, Macro Floor & Fila Superior Adyacente */}
            <div className="min-w-0 flex-1 pt-0.5">
              <div className="flex items-center gap-1.5 flex-wrap">
                {ingredient?.isEndemicBolivia && (
                  <span className="px-2 py-0.5 rounded-md bg-amber-950/70 border border-amber-500/30 text-amber-300 text-[10px] font-semibold">
                    🇧🇴 Endémico
                  </span>
                )}
                <span className="px-2 py-0.5 rounded-md bg-stone-900/90 border border-stone-700 text-stone-300 text-[10px] font-mono">
                  📍 {profile.ecologicalFloor}
                </span>
              </div>

              <h2 className="text-base sm:text-lg md:text-xl font-black text-stone-100 font-serif tracking-tight mt-1 break-words whitespace-normal leading-tight">
                {profile.commonName}
              </h2>

              <p className="text-[11px] text-stone-400 italic font-mono mt-0.5 break-words whitespace-normal leading-snug">
                {profile.scientificName} {profile.nativeName ? `• ${profile.nativeName}` : ''}
              </p>

              {/* Botón de acción principal adyacente en la fila superior */}
              <div className="mt-2.5 flex items-center gap-2 flex-wrap">
                {isUnlocked ? (
                  onNavigateToKitchen && (
                    <button
                      type="button"
                      onClick={() => {
                        retroAudio.playStepSound();
                        haptics.trigger('selection');
                        onNavigateToKitchen(profile.ingredientId);
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 hover:from-amber-500 hover:to-rose-500 text-white font-bold text-xs shadow-md transition active:scale-95 cursor-pointer touch-manipulation"
                      title="Cocinar con este superalimento"
                    >
                      <ChefHat className="w-3.5 h-3.5" />
                      <span>Cocinar</span>
                    </button>
                  )
                ) : (
                  onChallengeGuardian ? (
                    <button
                      type="button"
                      onClick={() => {
                        retroAudio.playStageEnterSound();
                        haptics.trigger('selection');
                        onChallengeGuardian();
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-md transition active:scale-95 cursor-pointer touch-manipulation border border-emerald-400/40"
                    >
                      <Unlock className="w-3.5 h-3.5 text-emerald-200" />
                      <span>Desafiar (+150 XP)</span>
                    </button>
                  ) : onNavigateToAdventure ? (
                    <button
                      type="button"
                      onClick={() => {
                        retroAudio.playStepSound();
                        haptics.trigger('selection');
                        onNavigateToAdventure(effectiveUnifiedData.floorId);
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 border border-amber-500/40 text-amber-300 font-bold text-xs transition active:scale-95 cursor-pointer touch-manipulation"
                    >
                      <MapPin className="w-3.5 h-3.5 text-amber-400" />
                      <span>Explorar</span>
                    </button>
                  ) : null
                )}

                {/* Vínculo directo a la Alacena Virtual */}
                {onNavigateToPantry && (
                  <button
                    type="button"
                    onClick={() => {
                      retroAudio.playStepSound();
                      haptics.trigger('selection');
                      onNavigateToPantry(profile.ingredientId);
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-[#1e1713] hover:bg-[#292019] border border-amber-500/40 text-amber-300 hover:text-amber-200 font-bold text-xs shadow-sm transition active:scale-95 cursor-pointer touch-manipulation"
                    title="Ver y gestionar el stock de este producto en la Alacena"
                  >
                    <Layers className="w-3.5 h-3.5 text-amber-400" />
                    <span>Alacena</span>
                  </button>
                )}

                {/* Score badge adyacente en pantallas pequeñas */}
                <span className={`sm:hidden px-2 py-1 rounded-lg text-[10px] font-black uppercase font-mono tracking-wider inline-flex items-center gap-1 ${
                  isUnlocked
                    ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-300'
                    : 'bg-stone-800/80 border border-stone-700 text-stone-400'
                }`}>
                  {isUnlocked ? `⭐ ${profile.globalAncestralScore}/100` : '🔒 Bloqueado'}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Badge de Puntuación / Candado (Desktop / Tablet view) */}
          <div className="hidden sm:flex flex-col items-center justify-start gap-1.5 shrink-0 pt-0.5">
            <div className="relative flex items-center justify-center">
              {isUnlocked ? (
                <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-gradient-to-br from-[#1b261d] via-[#151f17] to-[#0e1610] border-2 border-emerald-500/60 shadow-lg shadow-emerald-950/50 flex flex-col items-center justify-center relative ring-4 ring-emerald-500/10 shrink-0">
                  <span className="text-xl sm:text-2xl font-black text-emerald-300 font-mono tracking-tighter leading-none">
                    {profile.globalAncestralScore}
                  </span>
                  <span className="text-[9px] font-bold text-emerald-400/80 font-mono tracking-tight leading-none mt-0.5">
                    / 100
                  </span>
                </div>
              ) : (
                <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-gradient-to-br from-stone-900 via-stone-900 to-stone-950 border-2 border-stone-600 shadow-md flex flex-col items-center justify-center relative shrink-0">
                  <Lock className="w-5 h-5 text-amber-400 mb-0.5" />
                  <span className="text-[8.5px] font-bold text-stone-400 font-mono uppercase tracking-wider">
                    Bloqueado
                  </span>
                </div>
              )}
            </div>

            <div className="text-center">
              <span className={`px-2 py-0.5 rounded-md text-[9.5px] font-black uppercase tracking-wider block ${
                isUnlocked
                  ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-300'
                  : 'bg-stone-800/80 border border-stone-700 text-stone-400'
              }`}>
                {isUnlocked ? profile.scoreLabel : 'Por Desbloquear'}
              </span>
            </div>
          </div>
        </div>

        {/* NOVA 1 Natural Banner */}
        <div className="mt-3.5 pt-3 border-t border-stone-800/70 flex items-center justify-between text-xs text-stone-300 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isUnlocked ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
            <span className="font-semibold text-emerald-300/90 text-[11px] sm:text-[11.5px] break-words whitespace-normal">
              {profile.novaSeal}
            </span>
          </div>
          <span className="text-[10px] text-stone-400 italic font-mono">
            NRF 9.3 • Base por {profile.servingGrams || 100}g
          </span>
        </div>

        {customHeaderExtra}
      </section>

      {/* 1.2 CASCADA DE POSITIVOS (SEMÁFORO DE NUTRIENTES CLAVE EN 3 LÍNEAS FLUIDAS) */}
      <section className="rounded-2xl bg-[#14110f] border border-[#2b231d] p-4 sm:p-5 shadow-xl space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs sm:text-[13px] font-black text-stone-200 uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Densidad Nutricional NRF 9.3</span>
          </h3>
          <span className="text-[10px] text-stone-400 italic">
            Semáforo Ancestral
          </span>
        </div>

        <div className="space-y-2 pt-0.5">
          {profile.positives.slice(0, 3).map((item: TrafficLightItem) => {
            const isExpanded = expandedItemId === item.id;
            const categoryIcon = CATEGORY_ICONS[item.category] || <Sparkles className="w-3.5 h-3.5 text-emerald-400" />;

            return (
              <div
                key={item.id}
                className="rounded-xl border border-stone-800/90 bg-[#191512] hover:bg-[#201b17] transition-all overflow-hidden"
              >
                {/* Clickable Row con área de toque cómoda */}
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-3.5 py-3 flex items-center justify-between gap-3 text-left cursor-pointer group min-h-[44px] h-auto touch-manipulation"
                >
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <div className="p-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/20 shrink-0 group-hover:border-emerald-500/40 transition">
                      {categoryIcon}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs sm:text-[13px] font-bold text-stone-100 group-hover:text-emerald-300 transition-colors break-words whitespace-normal">
                          {item.nutrientName}
                        </span>
                        <span className="text-[10.5px] font-mono font-bold text-emerald-400 bg-emerald-950/60 px-1.5 py-0.2 rounded border border-emerald-500/30 shrink-0">
                          {item.metricValue}
                        </span>
                      </div>
                      <p className="text-[11.5px] text-stone-300 break-words whitespace-normal mt-0.5 leading-snug">
                        {item.impactLabel}
                      </p>
                    </div>
                  </div>

                  {/* Right side: Traffic Light Dot + Chevron */}
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                      title="Nivel Nutricional Óptimo"
                    />
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-stone-400 group-hover:text-stone-200 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-emerald-400' : ''
                      }`}
                    />
                  </div>
                </button>

                {/* Micro accordion explanation */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-3.5 pb-2.5 pt-1 border-t border-stone-800/80 bg-[#120f0d]">
                        <div className="p-2 rounded-lg bg-emerald-950/30 border border-emerald-500/20 text-xs text-stone-300 space-y-1">
                          <div className="flex items-center gap-1.5 text-emerald-300 font-bold text-[10.5px] uppercase tracking-wide">
                            <Activity className="w-3 h-3" />
                            <span>Mecanismo Biológico:</span>
                          </div>
                          <p className="text-[11px] text-stone-300 leading-relaxed break-words whitespace-normal">
                            {item.biologicalMechanism}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 1.3 USO PRÁCTICO CLAVE: RECUADRO COMPACTO DE 1 O 2 LÍNEAS ("SINERGIA ANCESTRAL") */}
      <section className="rounded-2xl bg-gradient-to-r from-amber-950/40 via-[#1c1612] to-emerald-950/40 border border-amber-500/30 p-3.5 sm:p-4 shadow-xl relative overflow-hidden">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-lg shrink-0 shadow-inner">
            {profile.ancestralSynergy.pairEmoji}
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-black text-amber-300 uppercase tracking-wider break-words whitespace-normal">
                {profile.ancestralSynergy.headline}
              </span>
              <span className="text-[9.5px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono font-bold">
                BIODISPONIBILIDAD
              </span>
            </div>
            <p className="text-xs text-stone-200 leading-snug break-words whitespace-normal">
              {effectiveUnifiedData.practicalUsage || profile.ancestralSynergy.recommendation}
            </p>
          </div>
        </div>
      </section>

      {/* 1.4 ENLACE / BOTÓN SECUNDARIO: "Mayor información / Ver desglose bioactivo →" */}
      <div className="pt-0.5">
        <button
          type="button"
          onClick={handleOpenDeepModal}
          className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-[#191410] hover:bg-[#231c17] border border-amber-500/30 hover:border-amber-400/50 text-amber-300 hover:text-amber-200 font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer active:scale-98 shadow-sm group touch-manipulation"
        >
          <BookOpen className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
          <span>Mayor información / Ver desglose bioactivo</span>
          <ArrowRight className="w-3.5 h-3.5 text-amber-400 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* 1.5 CTA INFERIOR: MODO AVENTURA vs MODO ALACENA */}
      <section className="rounded-2xl bg-[#14110f] border border-[#2b231d] p-3.5 sm:p-4 shadow-xl space-y-3">
        {mode === 'adventure' ? (
          /* MODO AVENTURA */
          !isUnlocked ? (
            <div className="space-y-2.5">
              <div className="text-center pb-0.5">
                <span className="text-xs text-amber-400 font-semibold block">
                  🔒 Superalimento bloqueado en tu Alacena
                </span>
                <span className="text-[11px] text-stone-400">
                  Desafía al guardián con 3 preguntas para recolectarlo y ganar +150 XP
                </span>
              </div>

              {/* Botón Resolver Trivia (+150 XP) */}
              {onChallengeGuardian && (
                <button
                  type="button"
                  onClick={() => {
                    retroAudio.playStageEnterSound();
                    haptics.trigger('selection');
                    onChallengeGuardian();
                  }}
                  className="w-full min-h-[44px] py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:via-teal-500 hover:to-emerald-600 text-white font-black text-xs sm:text-sm tracking-wide shadow-lg shadow-emerald-950/60 border border-emerald-400/40 flex items-center justify-center gap-2 cursor-pointer transition active:scale-95 touch-manipulation"
                >
                  <Unlock className="w-4 h-4 text-emerald-200" />
                  <span>Resolver Trivia (+150 XP)</span>
                </button>
              )}

              {/* Botón Ver Video Amauta */}
              {onUnlockWithVideo && (
                <button
                  type="button"
                  onClick={() => {
                    retroAudio.playStageEnterSound();
                    haptics.trigger('selection');
                    onUnlockWithVideo();
                  }}
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-stone-900 hover:bg-stone-800 border border-amber-500/30 text-amber-300 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition active:scale-95 touch-manipulation"
                >
                  <Video className="w-4 h-4 text-amber-400" />
                  <span>Ver Video (Sabiduría del Amauta)</span>
                </button>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              {/* Desbloqueado en Aventura: Botón "Ver en Alacena" */}
              {onNavigateToPantry && (
                <button
                  type="button"
                  onClick={() => {
                    retroAudio.playStepSound();
                    haptics.trigger('selection');
                    onNavigateToPantry(profile.ingredientId);
                  }}
                  className="flex-1 min-h-[44px] py-2.5 px-3 rounded-xl bg-gradient-to-r from-emerald-700 to-teal-700 hover:from-emerald-600 hover:to-teal-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md transition active:scale-95 cursor-pointer border border-emerald-500/30 touch-manipulation"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-300" />
                  <span>Ver en Alacena Virtual</span>
                </button>
              )}

              {/* Opcional: Cocinar en Fogón */}
              {onNavigateToKitchen && (
                <button
                  type="button"
                  onClick={() => {
                    retroAudio.playStepSound();
                    haptics.trigger('selection');
                    onNavigateToKitchen(profile.ingredientId);
                  }}
                  className="min-h-[44px] py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-500 hover:to-rose-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md transition active:scale-95 cursor-pointer touch-manipulation"
                >
                  <ChefHat className="w-4 h-4" />
                  <span>Cocinar</span>
                </button>
              )}
            </div>
          )
        ) : !isUnlocked ? (
          /* MODO ALACENA: ESTADO BLOQUEADO */
          <div className="space-y-3 p-3.5 rounded-xl bg-stone-950/90 border border-amber-500/30 text-center">
            <div className="flex items-center justify-center gap-2 text-amber-400 font-bold text-xs">
              <Lock className="w-4 h-4 text-amber-400" />
              <span>Superalimento no desbloqueado</span>
            </div>
            <p className="text-xs text-stone-300 leading-relaxed break-words whitespace-normal">
              Descúbrelo explorando el <strong className="text-amber-300">{effectiveUnifiedData.floorId} ({profile.ecologicalFloor})</strong> [{effectiveUnifiedData.elevationRange}] en la Ruta de Aventura o desafía al Guardián para recolectarlo.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-2 pt-1">
              {onChallengeGuardian && (
                <button
                  type="button"
                  onClick={() => {
                    retroAudio.playStageEnterSound();
                    haptics.trigger('selection');
                    onChallengeGuardian();
                  }}
                  className="w-full sm:flex-1 min-h-[44px] py-2.5 px-3 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md transition active:scale-95 cursor-pointer border border-emerald-400/30 touch-manipulation"
                >
                  <Unlock className="w-3.5 h-3.5 text-emerald-200" />
                  <span>Desafiar Trivia (+150 XP)</span>
                </button>
              )}
              {onNavigateToAdventure && (
                <button
                  type="button"
                  onClick={() => {
                    retroAudio.playStepSound();
                    haptics.trigger('selection');
                    onNavigateToAdventure(effectiveUnifiedData.floorId);
                  }}
                  className="w-full sm:w-auto min-h-[44px] py-2.5 px-3.5 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer touch-manipulation"
                >
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  <span>Ir a Explorar en Aventura</span>
                </button>
              )}
            </div>
          </div>
        ) : (
          /* MODO ALACENA: Contador de gramos disponibles (+50g / -50g) y Llevar al Fogón */
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-stone-950 border border-stone-800">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-stone-200 block leading-tight whitespace-normal break-words">
                    Ración en Alacena
                  </span>
                  <span className="text-[10px] text-stone-400 block">
                    Stock disponible
                  </span>
                </div>
              </div>

              {/* Stepper (+50g / -50g) con mínimo 44x44px de ergonomía táctil */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onDecreaseStock && onDecreaseStock(50)}
                  disabled={pantryStockGrams <= 0}
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center transition touch-manipulation ${
                    pantryStockGrams <= 0
                      ? 'bg-stone-900 border-stone-800 text-stone-600 cursor-not-allowed'
                      : 'bg-stone-800 hover:bg-stone-700 border-stone-700 text-stone-200 cursor-pointer active:scale-95'
                  }`}
                  title="Restar 50g"
                  aria-label="Restar 50 gramos de stock"
                >
                  <Minus className="w-4 h-4" />
                </button>

                <div className="px-3 py-2 rounded-xl bg-[#14110f] border border-stone-700/80 min-w-[70px] text-center font-mono flex flex-col items-center justify-center">
                  <span className="text-xs sm:text-sm font-black text-emerald-400">
                    {pantryStockGrams}
                  </span>
                  <span className="text-[9px] text-stone-400 font-bold uppercase leading-none">gramos</span>
                </div>

                <button
                  type="button"
                  onClick={() => onAddStock && onAddStock(50)}
                  className="w-11 h-11 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-200 cursor-pointer flex items-center justify-center transition active:scale-95 touch-manipulation"
                  title="Sumar 50g"
                  aria-label="Sumar 50 gramos de stock"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Llevar al Fogón / Cocina */}
            <div className="flex items-center gap-2">
              {onNavigateToKitchen && (
                <button
                  type="button"
                  onClick={() => {
                    retroAudio.playStepSound();
                    haptics.trigger('selection');
                    onNavigateToKitchen(profile.ingredientId);
                  }}
                  className="flex-1 min-h-[44px] py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 hover:from-amber-500 hover:via-orange-500 hover:to-rose-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition active:scale-95 cursor-pointer touch-manipulation"
                >
                  <ChefHat className="w-4 h-4" />
                  <span>Usar en Cocina Interactiva</span>
                </button>
              )}

              {onOpenCodex && (
                <button
                  type="button"
                  onClick={() => {
                    retroAudio.playCollectSound();
                    haptics.trigger('selection');
                    onOpenCodex(ingredient || undefined);
                  }}
                  className="min-h-[44px] py-2.5 px-3.5 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer touch-manipulation"
                  title="Ver Códice y Fuentes Científicas"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
                  <span>Códice</span>
                </button>
              )}
            </div>
          </div>
        )}
      </section>

      {/* =========================================================================
          NIVEL 2: MODAL DE PROFUNDIDAD ("MAYOR INFORMACIÓN")
          - Explicación de cada fitoquímico y nutriente
          - Métodos ancestrales de preparación para neutralizar antinutrientes
          - Citas etnobotánicas breves sobre su origen geográfico en Bolivia
      ========================================================================= */}
      <AnimatePresence>
        {isDeepModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md">
            {/* Backdrop Dismiss */}
            <div className="absolute inset-0" onClick={handleCloseDeepModal} />

            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-2xl bg-[#110d0a] border-2 border-amber-500/60 rounded-3xl p-5 sm:p-7 shadow-[0_15px_60px_rgba(0,0,0,0.95)] z-10 flex flex-col max-h-[90vh] overflow-y-auto space-y-5 text-stone-200 text-left"
            >
              {/* Aguayo Ribbon Header Accent */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-600 via-yellow-500 via-emerald-600 via-blue-600 to-purple-600 rounded-t-3xl" />

              {/* Modal Top Header */}
              <div className="flex items-center justify-between pt-1 border-b border-stone-800/80 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-xl shrink-0">
                    {imageEmoji}
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-amber-300 font-serif leading-tight">
                      {profile.commonName}
                    </h3>
                    <p className="text-xs text-stone-400 italic font-mono">
                      {profile.scientificName} • {profile.ecologicalFloor}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCloseDeepModal}
                  className="p-1.5 rounded-xl bg-stone-900/80 hover:bg-stone-800 text-stone-400 hover:text-white border border-stone-700/60 transition cursor-pointer"
                  aria-label="Cerrar desglose bioactivo"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* SECTION 2.1: EXPLICACIÓN DE CADA FITOQUÍMICO Y NUTRIENTE */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-300">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span>1. Desglose Celular: Fitoquímicos y Nutrientes Activos</span>
                </div>
                <p className="text-xs text-stone-400 leading-relaxed">
                  Mecanismos bioquímicos por los cuales estos nutrientes ejercen impacto protector y celular positivo en el organismo:
                </p>

                <div className="grid grid-cols-1 gap-2.5">
                  {ethnoData.phytochemicalDeepDive.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-[#17120e] border border-emerald-500/20 space-y-1.5"
                    >
                      <div className="flex items-center justify-between flex-wrap gap-1">
                        <span className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          {item.phytochemical}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/70 text-emerald-400 border border-emerald-500/30">
                          {item.biochemicalClass}
                        </span>
                      </div>
                      <p className="text-xs text-stone-300 leading-relaxed">
                        <strong className="text-stone-200">Acción Biológica:</strong> {item.biologicalTarget}.
                      </p>
                      <p className="text-[11.5px] text-emerald-400/90 leading-snug">
                        💡 <span className="text-stone-300">{item.cellularBenefit}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 2.2: MÉTODOS ANCESTRALES PARA NEUTRALIZAR ANTINUTRIENTES */}
              <div className="space-y-3 pt-2 border-t border-stone-800/80">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-300">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>2. Neutralización Ancestral de Antinutrientes</span>
                </div>

                <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2">
                  <div className="flex items-center justify-between flex-wrap gap-1">
                    <span className="text-xs font-bold text-amber-300">
                      Factor Antinutricional: {ethnoData.antinutrientInfo.antinutrientName}
                    </span>
                    <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                      {ethnoData.antinutrientInfo.chemicalClass}
                    </span>
                  </div>

                  <p className="text-xs text-stone-300 leading-relaxed">
                    <strong className="text-rose-300/90">Efecto si no se procesa:</strong>{' '}
                    {ethnoData.antinutrientInfo.effectIfNotNeutralized}
                  </p>

                  <div className="p-2.5 rounded-lg bg-[#14100d] border border-amber-500/20 space-y-1">
                    <div className="text-[11px] font-bold text-amber-400 uppercase tracking-wide flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5" />
                      <span>Técnica Tradicional: {ethnoData.antinutrientInfo.ancestralNeutralizationTechnique}</span>
                    </div>
                    <p className="text-[11.5px] text-stone-300">
                      <strong>Utensilio o medio utilizado:</strong> {ethnoData.antinutrientInfo.traditionalEquipment}.
                    </p>
                    <p className="text-[11.5px] text-emerald-400/90 pt-0.5">
                      ✨ <strong>Ganancia científica:</strong> {ethnoData.antinutrientInfo.scientificBioavailabilityGain}
                    </p>
                  </div>
                </div>
              </div>

              {/* SECTION 2.3: CITAS ETNOBOTÁNICAS SOBRE ORIGEN GEOGRÁFICO EN BOLIVIA */}
              <div className="space-y-3 pt-2 border-t border-stone-800/80">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-cyan-300">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  <span>3. Origen Geográfico & Memoria Etnobotánica de Bolivia</span>
                </div>

                <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/30 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-cyan-300 flex-wrap gap-1">
                    <span>📍 {ethnoData.origin.primaryRegionBolivia}</span>
                    <span className="text-[10px] font-mono text-cyan-400/90">
                      {ethnoData.origin.altitudeRangeDisplay}
                    </span>
                  </div>

                  <p className="text-xs text-stone-300">
                    <strong>Comunidades y Ayllus guardianes:</strong> {ethnoData.origin.nativeCommunities}.
                  </p>

                  <blockquote className="p-2.5 rounded-lg bg-[#0e1416] border-l-3 border-cyan-400 text-xs text-cyan-200/90 italic font-serif leading-relaxed">
                    {ethnoData.origin.historicalCitation}
                  </blockquote>

                  <p className="text-[10px] text-stone-400 font-mono text-right">
                    — {ethnoData.origin.chroniclerOrSource}
                  </p>
                </div>
              </div>

              {/* Close CTA inside modal */}
              <div className="pt-2 border-t border-stone-800/80 flex items-center justify-end gap-2">
                {onNavigateToPantry && (
                  <button
                    type="button"
                    onClick={() => {
                      retroAudio.playStepSound();
                      haptics.trigger('selection');
                      handleCloseDeepModal();
                      onNavigateToPantry(profile.ingredientId);
                    }}
                    className="py-2 px-4 rounded-xl bg-gradient-to-r from-emerald-700 to-teal-700 hover:from-emerald-600 hover:to-teal-600 text-white text-xs font-bold transition cursor-pointer active:scale-95 flex items-center gap-1.5 shadow-md border border-emerald-500/40"
                  >
                    <Layers className="w-3.5 h-3.5 text-emerald-200" />
                    <span>Ver en Alacena Virtual</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleCloseDeepModal}
                  className="py-2 px-5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-bold transition cursor-pointer active:scale-95"
                >
                  Entendido / Volver
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UnifiedProductCardCascade;
