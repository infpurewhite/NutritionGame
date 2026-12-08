import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Lock,
  Sparkles,
  Compass,
  Mountain,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Flame,
  CheckCircle2,
  AlertCircle,
  Clock,
  UtensilsCrossed,
  HelpCircle,
  ExternalLink,
  BookOpen,
} from 'lucide-react';
import { AndeanRecipe } from '../types/nutrition';
import {
  useRecipeSynthesis,
  BolivianRegion,
  MissingIngredientHint,
} from '../hooks/useRecipeSynthesis';
import { retroAudio } from '../utils/retroAudio';
import { haptics } from '../utils/haptics';

interface RecipeUnlockNodeProps {
  recipe: AndeanRecipe;
  onNavigateToMap?: (region?: BolivianRegion, sectorId?: string) => void;
  onSelectForCooking?: (recipeId: string) => void;
  initiallyExpanded?: boolean;
  className?: string;
}

export const RecipeUnlockNode: React.FC<RecipeUnlockNodeProps> = ({
  recipe,
  onNavigateToMap,
  onSelectForCooking,
  initiallyExpanded = false,
  className = '',
}) => {
  const synthesis = useRecipeSynthesis(recipe);
  const [isExpanded, setIsExpanded] = useState<boolean>(initiallyExpanded);
  const [synthesisFeedback, setSynthesisFeedback] = useState<string | null>(null);

  const {
    isSynthesizable,
    isSynthesized,
    completenessRatio,
    completionPercentage,
    requiredIngredientsCount,
    unlockedIngredientsCount,
    missingIngredientsCount,
    missingIngredients,
    availableIngredients,
    missingByRegion,
    regionalMissingCounts,
    synthesizeRecipe,
  } = synthesis;

  const handleSynthesize = (e: React.MouseEvent) => {
    e.stopPropagation();
    const result = synthesizeRecipe();
    setSynthesisFeedback(result.message);
    setTimeout(() => {
      setSynthesisFeedback(null);
    }, 5000);
  };

  const handleCardClick = () => {
    retroAudio.playStepSound();
    haptics.trigger('light');
    setIsExpanded(!isExpanded);
  };

  const handleJumpToRegion = (e: React.MouseEvent, region: BolivianRegion, sectorId: string) => {
    e.stopPropagation();
    retroAudio.playStageEnterSound();
    haptics.trigger('medium');
    if (onNavigateToMap) {
      onNavigateToMap(region, sectorId);
    }
  };

  return (
    <div
      id={`recipe-node-${recipe.id}`}
      onClick={handleCardClick}
      className={`relative w-full rounded-2xl bg-[#140e0b] border-4 select-none cursor-pointer transition-all duration-200 overflow-hidden shadow-2xl ${
        isSynthesizable
          ? 'border-amber-400 shadow-amber-950/60 ring-2 ring-amber-400/30'
          : 'border-[#2d2119] hover:border-amber-700/60 shadow-black/80'
      } ${className}`}
    >
      {/* SMB3 Retro Pixel Corner Rivets */}
      <div className="absolute top-1 left-1 w-2 h-2 bg-amber-400/80 border border-black z-20 pointer-events-none" />
      <div className="absolute top-1 right-1 w-2 h-2 bg-amber-400/80 border border-black z-20 pointer-events-none" />
      <div className="absolute bottom-1 left-1 w-2 h-2 bg-amber-400/80 border border-black z-20 pointer-events-none" />
      <div className="absolute bottom-1 right-1 w-2 h-2 bg-amber-400/80 border border-black z-20 pointer-events-none" />

      {/* Top Status Header Bar with SMB3 Striped Accent */}
      <div
        className={`w-full px-3.5 py-1.5 flex items-center justify-between border-b-2 text-[10px] font-mono font-black tracking-wider uppercase ${
          isSynthesizable
            ? 'bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 text-stone-950 border-amber-300'
            : 'bg-gradient-to-r from-[#201712] via-[#2a1d17] to-[#201712] text-stone-300 border-[#382a20]'
        }`}
      >
        <div className="flex items-center gap-1.5">
          {isSynthesizable ? (
            <>
              <Sparkles className="w-3.5 h-3.5 fill-amber-950 text-amber-950 animate-pulse" />
              <span>★ SÍNTESIS DISPONIBLE EN BATÁN ★</span>
            </>
          ) : (
            <>
              <Lock className="w-3 h-3 text-amber-500 shrink-0" />
              <span>NODO BLOQUEADO • FALTA SUPERFOODS ({unlockedIngredientsCount}/{requiredIngredientsCount})</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          {isSynthesized && (
            <span className="px-1.5 py-0.2 rounded-xs bg-emerald-900/90 text-emerald-200 border border-emerald-400 text-[9px]">
              ✓ RECETARIO
            </span>
          )}
          <span className="text-[9.5px] px-1.5 py-0.2 bg-black/40 rounded-xs border border-white/10 font-bold">
            {completionPercentage}%
          </span>
        </div>
      </div>

      {/* Main Node Card Body */}
      <div className="p-3.5 sm:p-4 space-y-3">
        {/* Top Split: Silhouette Visual + Title & Regional Origin */}
        <div className="flex items-start gap-3.5">
          {/* Left Visual Container: Silhouette vs Unlocked Dish */}
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl shrink-0 overflow-hidden border-3 border-black bg-stone-900 shadow-md">
            {recipe.imageUrl ? (
              <img
                src={recipe.imageUrl}
                alt={recipe.title}
                className={`w-full h-full object-cover transition-all duration-500 ${
                  isSynthesizable
                    ? 'brightness-100 contrast-100'
                    : 'brightness-0 contrast-200 opacity-40 grayscale'
                }`}
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-amber-950 to-stone-950 flex items-center justify-center text-3xl">
                🍲
              </div>
            )}

            {/* Silhouette Mystery Overlay When Incomplete */}
            {!isSynthesizable && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px] flex flex-col items-center justify-center p-1 text-center">
                {/* SMB3 Question Block Motif */}
                <div className="w-8 h-8 rounded-sm bg-gradient-to-b from-yellow-400 via-amber-500 to-amber-600 border-2 border-black flex items-center justify-center shadow-lg transform -rotate-3 animate-pulse">
                  <span className="text-black font-black text-base leading-none font-mono">?</span>
                </div>
                <span className="text-[8px] font-black text-amber-300 uppercase tracking-tighter mt-1 font-mono">
                  SILUETA
                </span>
              </div>
            )}

            {/* Ready Badge if fully unlocked */}
            {isSynthesizable && (
              <div className="absolute bottom-0 inset-x-0 bg-amber-500/90 py-0.5 text-center text-[8.5px] font-black text-black uppercase tracking-wider font-mono">
                LISTO
              </div>
            )}
          </div>

          {/* Right Information Details */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap mb-1">
              <span className="px-1.5 py-0.2 rounded-xs bg-[#241a14] border border-amber-600/40 text-[9.5px] font-mono font-bold text-amber-300">
                {recipe.difficulty}
              </span>
              <span className="px-1.5 py-0.2 rounded-xs bg-black/50 border border-stone-700 text-[9.5px] font-mono text-stone-300 flex items-center gap-1">
                <Clock className="w-2.5 h-2.5" />
                <span>{recipe.prepTimeMinutes}m</span>
              </span>
              <span className="text-[10px] text-stone-400 truncate max-w-[140px]">
                {recipe.departmentOrigin}
              </span>
            </div>

            {/* Title: Obfuscated vs Clear based on Knowledge State */}
            <h3
              className={`font-black text-sm sm:text-base leading-snug tracking-tight font-serif ${
                isSynthesizable
                  ? 'text-amber-200'
                  : 'text-stone-300'
              }`}
            >
              {isSynthesizable ? (
                recipe.title
              ) : (
                <span className="flex items-center gap-1.5">
                  <span>{recipe.nativeTitle || recipe.title.split(':')[0]}</span>
                  <span className="text-[11px] text-amber-400/80 font-mono font-normal">
                    (Receta Oculta)
                  </span>
                </span>
              )}
            </h3>

            <p className="text-[11px] text-stone-400 line-clamp-2 mt-1 leading-relaxed">
              {recipe.description}
            </p>
          </div>
        </div>

        {/* SMB3 Segmented Progress Pip Gauge (Block by Block) */}
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-[10.5px] font-mono">
            <span className="text-stone-400 flex items-center gap-1 font-bold">
              <span>Dependencias del Vector:</span>
            </span>
            <span className="text-amber-300 font-bold">
              {unlockedIngredientsCount} / {requiredIngredientsCount} Superalimentos
            </span>
          </div>

          {/* NES Pixel Block Pips */}
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5">
            {recipe.requiredIngredients.map((req, idx) => {
              const isUnlocked = availableIngredients.some((a) => a.ingredientId === req.ingredientId);
              const missingHint = missingIngredients.find((m) => m.ingredientId === req.ingredientId);
              const availableSummary = availableIngredients.find((a) => a.ingredientId === req.ingredientId);

              return (
                <div
                  key={req.ingredientId || idx}
                  className={`p-1.5 rounded-md border-2 text-[10px] flex items-center gap-1.5 font-mono select-none ${
                    isUnlocked
                      ? 'bg-emerald-950/80 border-emerald-500/80 text-emerald-200'
                      : 'bg-[#1f1510] border-amber-600/50 text-amber-300/80'
                  }`}
                  title={
                    isUnlocked
                      ? `${availableSummary?.name} (Desbloqueado)`
                      : `${missingHint?.name} (Falta en ${missingHint?.region})`
                  }
                >
                  <span className="text-xs shrink-0">
                    {isUnlocked ? (
                      availableSummary?.emoji || '✓'
                    ) : (
                      missingHint?.emoji || '?'
                    )}
                  </span>
                  <div className="min-w-0 flex-1 truncate">
                    <div className="truncate font-bold text-[9.5px]">
                      {isUnlocked
                        ? availableSummary?.name.split(' ')[0]
                        : missingHint?.name.split(' ')[0]}
                    </div>
                  </div>
                  <span className="shrink-0 text-[10px]">
                    {isUnlocked ? '✓' : '?'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* INCOMPLETE INTERSECTION: SMB3 REGIONAL HINTS PANEL */}
        {!isSynthesizable && missingIngredientsCount > 0 && (
          <div className="mt-2.5 rounded-xl bg-[#1b120c] border-2 border-amber-600/40 p-3 space-y-2.5">
            <div className="flex items-center justify-between text-[10.5px] font-mono font-black text-amber-300 uppercase tracking-wide border-b border-[#302117] pb-1">
              <div className="flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-amber-400" />
                <span>Pistas Geográficas de Desbloqueo</span>
              </div>
              <span className="text-[9px] text-stone-400 lowercase font-normal">
                {missingIngredientsCount} ingrediente(s) por hallar
              </span>
            </div>

            {/* Regional Hints Cards Grid */}
            <div className="space-y-2">
              {/* ALTIPLANO HINTS */}
              {regionalMissingCounts.Altiplano > 0 && (
                <div className="p-2 rounded-lg bg-amber-950/50 border border-amber-500/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                  <div className="flex items-start gap-2 min-w-0">
                    <span className="p-1 rounded-sm bg-amber-500/20 text-base border border-amber-500/40 shrink-0">
                      🏔️
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono font-black text-[10.5px] text-amber-200 uppercase">
                          Altiplano
                        </span>
                        <span className="text-[9px] px-1 py-0.2 rounded-xs bg-amber-500/30 text-amber-200 border border-amber-500/40 font-mono">
                          {regionalMissingCounts.Altiplano} faltante(s)
                        </span>
                      </div>
                      <p className="text-[10.5px] text-stone-300 leading-snug mt-0.5">
                        {missingByRegion.Altiplano.map((m) => m.name).join(', ')}.
                      </p>
                      <p className="text-[9.5px] text-amber-400/90 font-mono mt-0.5">
                        {missingByRegion.Altiplano[0]?.hintMessage}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={(e) =>
                      handleJumpToRegion(
                        e,
                        'Altiplano',
                        missingByRegion.Altiplano[0]?.mapSectorId || 'sector_uyuni_salina'
                      )
                    }
                    className="w-full sm:w-auto px-2.5 py-1 rounded-md bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/60 text-amber-200 text-[10px] font-mono font-bold flex items-center justify-center gap-1 shrink-0 active:scale-95 transition"
                  >
                    <span>Ir al Altiplano</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              )}

              {/* VALLES HINTS */}
              {regionalMissingCounts.Valles > 0 && (
                <div className="p-2 rounded-lg bg-emerald-950/50 border border-emerald-500/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                  <div className="flex items-start gap-2 min-w-0">
                    <span className="p-1 rounded-sm bg-emerald-500/20 text-base border border-emerald-500/40 shrink-0">
                      🌱
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono font-black text-[10.5px] text-emerald-200 uppercase">
                          Valles Interandinos
                        </span>
                        <span className="text-[9px] px-1 py-0.2 rounded-xs bg-emerald-500/30 text-emerald-200 border border-emerald-500/40 font-mono">
                          {regionalMissingCounts.Valles} faltante(s)
                        </span>
                      </div>
                      <p className="text-[10.5px] text-stone-300 leading-snug mt-0.5">
                        {missingByRegion.Valles.map((m) => m.name).join(', ')}.
                      </p>
                      <p className="text-[9.5px] text-emerald-400/90 font-mono mt-0.5">
                        {missingByRegion.Valles[0]?.hintMessage}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={(e) =>
                      handleJumpToRegion(
                        e,
                        'Valles',
                        missingByRegion.Valles[0]?.mapSectorId || 'sector_mizque_cliza'
                      )
                    }
                    className="w-full sm:w-auto px-2.5 py-1 rounded-md bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/60 text-emerald-200 text-[10px] font-mono font-bold flex items-center justify-center gap-1 shrink-0 active:scale-95 transition"
                  >
                    <span>Ir a los Valles</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              )}

              {/* AMAZONÍA HINTS */}
              {regionalMissingCounts.Amazonía > 0 && (
                <div className="p-2 rounded-lg bg-rose-950/50 border border-rose-500/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                  <div className="flex items-start gap-2 min-w-0">
                    <span className="p-1 rounded-sm bg-rose-500/20 text-base border border-rose-500/40 shrink-0">
                      🌿
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono font-black text-[10.5px] text-rose-200 uppercase">
                          Amazonía & Tierras Bajas
                        </span>
                        <span className="text-[9px] px-1 py-0.2 rounded-xs bg-rose-500/30 text-rose-200 border border-rose-500/40 font-mono">
                          {regionalMissingCounts.Amazonía} faltante(s)
                        </span>
                      </div>
                      <p className="text-[10.5px] text-stone-300 leading-snug mt-0.5">
                        {missingByRegion.Amazonía.map((m) => m.name).join(', ')}.
                      </p>
                      <p className="text-[9.5px] text-rose-400/90 font-mono mt-0.5">
                        {missingByRegion.Amazonía[0]?.hintMessage}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={(e) =>
                      handleJumpToRegion(
                        e,
                        'Amazonía',
                        missingByRegion.Amazonía[0]?.mapSectorId || 'sector_manuripi_riberalta'
                      )
                    }
                    className="w-full sm:w-auto px-2.5 py-1 rounded-md bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/60 text-rose-200 text-[10px] font-mono font-bold flex items-center justify-center gap-1 shrink-0 active:scale-95 transition"
                  >
                    <span>Ir a la Amazonía</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* COMPLETE INTERSECTION: SYNTHESIS ACTION CALLOUT */}
        {isSynthesizable && (
          <div className="rounded-xl bg-gradient-to-r from-amber-950/80 via-[#261c14] to-amber-950/80 border-2 border-amber-400/70 p-3 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-amber-400 text-black border border-black font-black text-sm shrink-0">
                ★
              </div>
              <div>
                <h4 className="text-xs font-black text-amber-200 font-mono uppercase">
                  ¡Intersección de Conocimiento 100%!
                </h4>
                <p className="text-[11px] text-stone-300">
                  Posees todos los superalimentos requeridos. Puedes sintetizar la receta en tu libro y cocinarla en el Batán.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
              <button
                onClick={handleSynthesize}
                className="w-full sm:w-auto px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:brightness-110 text-stone-950 font-black text-xs font-mono uppercase tracking-wider border-2 border-black shadow-md active:scale-95 transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Sintetizar (+150 XP)</span>
              </button>

              {onSelectForCooking && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    retroAudio.playStageEnterSound();
                    onSelectForCooking(recipe.id);
                  }}
                  className="w-full sm:w-auto px-3.5 py-2 rounded-xl bg-[#231811] hover:bg-[#302117] text-amber-200 font-black text-xs font-mono uppercase tracking-wider border border-amber-500/50 shadow-md active:scale-95 transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <UtensilsCrossed className="w-3.5 h-3.5" />
                  <span>Cocinar</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Synthesis Success Toast Feedback Banner */}
        {synthesisFeedback && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-2.5 rounded-lg bg-emerald-950/90 border-2 border-emerald-400 text-emerald-200 text-xs font-mono font-bold flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{synthesisFeedback}</span>
          </motion.div>
        )}

        {/* Expansion Toggle Button */}
        <div className="flex items-center justify-between pt-1 border-t border-[#2d2017]">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleCardClick();
            }}
            className="text-[10px] font-mono font-bold text-amber-400/90 hover:text-amber-300 flex items-center gap-1 cursor-pointer"
          >
            <span>{isExpanded ? 'Ocultar detalles bioculturales' : 'Ver pasos y genética andina'}</span>
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          <span className="text-[10px] font-mono text-stone-500">
            {recipe.healthGoalsTargeted?.length || 0} meta(s) de salud
          </span>
        </div>

        {/* Expanded Drawer: Full Recipe Steps & Biological Genetic Lore */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden space-y-3 pt-2 text-xs"
            >
              {/* Genetic Benefits Summary */}
              {recipe.geneticBenefitsSummary && (
                <div className="p-2.5 rounded-lg bg-[#1a130e] border border-amber-600/30 text-stone-300 text-[11px] leading-relaxed">
                  <div className="font-bold text-amber-300 text-[10.5px] font-mono uppercase mb-1 flex items-center gap-1">
                    <span>🧬 Sinergia Genética & Altitud:</span>
                  </div>
                  {recipe.geneticBenefitsSummary}
                </div>
              )}

              {/* Cultural History */}
              {recipe.culturalHistory && (
                <div className="p-2.5 rounded-lg bg-[#140e0b] border border-stone-800 text-stone-400 text-[11px] leading-relaxed italic">
                  <span className="not-italic font-bold text-stone-300 text-[10.5px] font-mono block mb-1">
                    📜 Tradición Culinaria:
                  </span>
                  «{recipe.culturalHistory}»
                </div>
              )}

              {/* Recipe Steps Breakdown */}
              <div className="space-y-1.5">
                <h5 className="font-mono font-bold text-[11px] text-stone-300 uppercase">
                  Pasos Ancestrales de Elaboración ({recipe.steps?.length || 0}):
                </h5>
                <div className="space-y-1">
                  {recipe.steps?.map((step) => (
                    <div
                      key={step.order}
                      className="p-2 rounded-md bg-stone-900/60 border border-stone-800 text-[10.5px] flex items-start gap-2"
                    >
                      <span className="w-5 h-5 rounded-xs bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center justify-center font-mono font-bold shrink-0 text-[10px]">
                        {step.order}
                      </span>
                      <div className="flex-1 min-w-0">
                        <span className="text-stone-200">{step.actionText}</span>
                        {step.tipAndino && (
                          <p className="text-[9.5px] text-amber-400/80 font-mono mt-0.5 italic">
                            Tip andino: {step.tipAndino}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
