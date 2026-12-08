import React, { useState, useEffect, useMemo } from 'react';
import {
  UtensilsCrossed,
  Clock,
  Users,
  Sparkles,
  Flame,
  CheckCircle2,
  ChevronRight,
  RotateCcw,
  ArrowRight,
  ShieldAlert,
  Info,
  Layers,
  Award,
  BookOpen,
  Plus,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useNutritionGame } from '../context/NutritionGameContext';
import { AndeanRecipe, RecipeStep } from '../types/nutrition';
import { BOLIVIAN_SUPERFOODS } from '../data/andeanIngredients';
import { UncommonIngredientsGuideModal } from './UncommonIngredientsGuideModal';
import { RewardedAdRewardButton } from './RewardedAdRewardButton';
import { recordQuestAction } from '../utils/dailyQuestsManager';
import { retroAudio } from '../utils/retroAudio';
import { haptics } from '../utils/haptics';
import { RecipeUnlockNode } from './RecipeUnlockNode';
import { BolivianRegion } from '../hooks/useRecipeSynthesis';

interface InteractiveKitchenProps {
  initialRecipeId?: string | undefined;
  onNavigateTab?: ((tab: any) => void) | undefined;
}

export const InteractiveKitchen: React.FC<InteractiveKitchenProps> = ({
  initialRecipeId,
  onNavigateTab,
}) => {
  const {
    state,
    allRecipes,
    allIngredients,
    recordCookedMeal,
    modifyPantryStock,
    batchDeductPantryStock,
    completeChallenge,
    addXP,
  } = useNutritionGame();

  const [kitchenMode, setKitchenMode] = useState<'cooking' | 'synthesis'>('cooking');
  const [synthesisFilter, setSynthesisFilter] = useState<'all' | 'locked' | 'unlocked' | 'altiplano' | 'valles' | 'amazonia'>('all');

  const [selectedRecipe, setSelectedRecipe] = useState<AndeanRecipe>(() => {
    if (initialRecipeId) {
      const found = allRecipes.find((r) => r.id === initialRecipeId);
      if (found) return found;
    }
    return allRecipes[0] || ({} as AndeanRecipe);
  });

  // Wildcard booster state
  const wildcardStock = state.pantryStock['koa_silvestre'] || 0;
  const [useWildcardBooster, setUseWildcardBooster] = useState(false);
  const [wasWildcardUsed, setWasWildcardUsed] = useState(false);

  // Sync selectedRecipe when parent navigates with a different initialRecipeId
  useEffect(() => {
    if (initialRecipeId) {
      const found = allRecipes.find((r) => r.id === initialRecipeId);
      if (found && found.id !== selectedRecipe?.id) {
        setSelectedRecipe(found);
        setCookingActive(false);
        setCurrentStepIndex(0);
        setStepTimerSeconds(0);
        setStepCompleted(false);
        setCookingFinished(false);
      }
    }
  }, [initialRecipeId, allRecipes, selectedRecipe?.id]);

  // Cooking state machine
  const [cookingActive, setCookingActive] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [stepTimerSeconds, setStepTimerSeconds] = useState(0);
  const [stepCompleted, setStepCompleted] = useState(false);
  const [cookingFinished, setCookingFinished] = useState(false);
  const [completedLogId, setCompletedLogId] = useState<string | null>(null);
  const [showStepByStepGuide, setShowStepByStepGuide] = useState(false);

  // Check pantry stock sufficiency safely
  const currentRecipe = selectedRecipe || allRecipes[0];
  const stockEvaluation = (currentRecipe?.requiredIngredients || []).map((req) => {
    const ing = BOLIVIAN_SUPERFOODS.find((i) => i.id === req.ingredientId);
    const available = state.pantryStock[req.ingredientId] || 0;
    return {
      ingredient: ing,
      required: req.amountGrams,
      available,
      hasEnough: available >= req.amountGrams,
    };
  });

  const hasAllIngredients = stockEvaluation.every((s) => s.hasEnough);

  // Timer loop for active cooking step
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (cookingActive && !stepCompleted && !cookingFinished) {
      const targetDuration = selectedRecipe.steps[currentStepIndex]?.durationSeconds || 10;
      interval = setInterval(() => {
        setStepTimerSeconds((prev) => {
          if (prev + 1 >= targetDuration) {
            setStepCompleted(true);
            haptics.trigger('medium');
            retroAudio.playCollectSound();
            return targetDuration;
          }
          return prev + 1;
        });
      }, 700); // slightly fast-paced for great user experience
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [cookingActive, stepCompleted, cookingFinished, currentStepIndex, selectedRecipe]);

  const startCooking = () => {
    // Pre-flight validation: verify sufficient stock for all required ingredients before starting
    const isStockSufficient = selectedRecipe.requiredIngredients.every((req) => {
      const availableStock = state.pantryStock[req.ingredientId] || 0;
      return availableStock >= req.amountGrams;
    });

    if (!isStockSufficient) {
      haptics.trigger('warning');
      retroAudio.playLockedSound();
      console.warn('[InteractiveKitchen] Pre-flight check failed: insufficient stock to start preparation.');
      return;
    }

    haptics.trigger('medium');
    retroAudio.playStepSound();
    setCookingActive(true);
    setCurrentStepIndex(0);
    setStepTimerSeconds(0);
    setStepCompleted(false);
    setCookingFinished(false);
    setCompletedLogId(null);
  };

  const advanceStep = () => {
    if (currentStepIndex + 1 < selectedRecipe.steps.length) {
      haptics.trigger('light');
      retroAudio.playStepSound();
      setCurrentStepIndex((prev) => prev + 1);
      setStepTimerSeconds(0);
      setStepCompleted(false);
    } else {
      // Finished recipe! Atomically deduct required pantry stock in a single batch dispatch
      haptics.trigger('success');
      retroAudio.playSuccessSound();

      batchDeductPantryStock(
        selectedRecipe.requiredIngredients.map((req) => ({
          ingredientId: req.ingredientId,
          amountGrams: req.amountGrams,
        }))
      );

      // Award active culinary synergy perk based on origin department
      const isAltiplano = ['La Paz', 'Oruro', 'Potosí'].some((d) =>
        selectedRecipe.departmentOrigin?.includes(d)
      );
      const isValles = ['Cochabamba', 'Chuquisaca', 'Tarija'].some((d) =>
        selectedRecipe.departmentOrigin?.includes(d)
      );

      const perkTitle = isAltiplano
        ? 'Resistencia al Soroche (+20% XP en Altiplano)'
        : isValles
        ? 'Vigor Interandino (+15% Bioabsorción)'
        : 'Brisa Amazónica (+15% Cosecha)';

      addXP(80, `🍲 Sinergia Culinaria: ${perkTitle}`);

      // Consume wildcard booster if active
      if (useWildcardBooster && wildcardStock >= 25) {
        modifyPantryStock('koa_silvestre', -25);
        addXP(60, '🌿 Potenciador Comodín: Sinergia de Koa Silvestre (+10% Bio)');
        setWasWildcardUsed(true);
      } else {
        setWasWildcardUsed(false);
      }

      setCookingFinished(true);
      setCookingActive(false);

      const log = recordCookedMeal(selectedRecipe);
      setCompletedLogId(log.id);

      // Record daily quest progress
      recordQuestAction('cook');

      // Check daily challenges completion
      if (selectedRecipe.id === 'chairo_paceno_chuno' || selectedRecipe.id === 'bowl_despertar_altiplano') {
        completeChallenge('reto_microbioma_chuno');
      }

      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#fbbf24', '#f97316', '#10b981', '#6366f1'],
        });
      } catch {
        // ignore
      }
    }
  };

  const cancelCooking = () => {
    haptics.trigger('light');
    setCookingActive(false);
    setCurrentStepIndex(0);
    setStepTimerSeconds(0);
    setStepCompleted(false);
    setCookingFinished(false);
  };

  const activeStep: RecipeStep | undefined = selectedRecipe.steps[currentStepIndex];
  const stepProgress = activeStep
    ? Math.min(100, Math.round((stepTimerSeconds / activeStep.durationSeconds) * 100))
    : 0;

  // Filtered recipes for the synthesis mode
  const unlockedIngredientsSet = new Set([
    ...(state.unlockedIngredients || []),
    ...(state.discoveredProductIds || []),
  ]);

  const filteredSynthesisRecipes = useMemo(() => {
    return allRecipes.filter((r) => {
      const reqs = r.requiredIngredients || [];
      const isComplete = reqs.every((req) => unlockedIngredientsSet.has(req.ingredientId));

      if (synthesisFilter === 'locked') return !isComplete;
      if (synthesisFilter === 'unlocked') return isComplete;
      if (synthesisFilter === 'altiplano') {
        return (r.departmentOrigin || '').toLowerCase().includes('paz') ||
               (r.departmentOrigin || '').toLowerCase().includes('potosí') ||
               (r.departmentOrigin || '').toLowerCase().includes('oruro');
      }
      if (synthesisFilter === 'valles') {
        return (r.departmentOrigin || '').toLowerCase().includes('cochabamba') ||
               (r.departmentOrigin || '').toLowerCase().includes('chuquisaca') ||
               (r.departmentOrigin || '').toLowerCase().includes('tarija');
      }
      if (synthesisFilter === 'amazonia') {
        return (r.departmentOrigin || '').toLowerCase().includes('santa cruz') ||
               (r.departmentOrigin || '').toLowerCase().includes('beni') ||
               (r.departmentOrigin || '').toLowerCase().includes('pando');
      }
      return true;
    });
  }, [allRecipes, synthesisFilter, unlockedIngredientsSet]);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* View Mode Switcher: Active Cooking vs SMB3 Recipe Unlock Nodes */}
      <div className="flex items-center justify-between gap-2 p-1.5 rounded-2xl bg-[#140e0b] border-2 border-[#2b1f17] shadow-inner">
        <button
          onClick={() => {
            retroAudio.playStepSound();
            haptics.trigger('selection');
            setKitchenMode('cooking');
          }}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            kitchenMode === 'cooking'
              ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-md border border-amber-400/50'
              : 'text-stone-400 hover:text-stone-200 hover:bg-stone-900/60'
          }`}
        >
          <UtensilsCrossed className="w-3.5 h-3.5" />
          <span>Cocina Activa</span>
        </button>

        <button
          onClick={() => {
            retroAudio.playStepSound();
            haptics.trigger('selection');
            setKitchenMode('synthesis');
          }}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            kitchenMode === 'synthesis'
              ? 'bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600 text-stone-950 font-black shadow-md border-2 border-black'
              : 'text-stone-400 hover:text-stone-200 hover:bg-stone-900/60'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Desbloqueo SMB3 ({allRecipes.length})</span>
        </button>
      </div>

      {/* SYNTHESIS MODE: SMB3 RECIPE UNLOCK NODES & KNOWLEDGE VECTOR */}
      {kitchenMode === 'synthesis' ? (
        <div className="space-y-4 animate-in fade-in duration-200">
          {/* SMB3 Knowledge Vector Evaluator Status Box */}
          <div className="rounded-2xl bg-[#17100b] border-4 border-[#2d1e15] p-3.5 sm:p-4 space-y-3 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center justify-center font-mono font-black text-xs">
                  🎮
                </div>
                <div>
                  <h3 className="font-mono font-black text-xs sm:text-sm text-amber-200 uppercase tracking-wide">
                    Vector de Conocimiento del Avatar
                  </h3>
                  <p className="text-[11px] text-stone-400">
                    Evaluación de superalimentos desbloqueados en el mapa vs. dependencias de recetas
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-mono font-bold text-amber-300">
                  {unlockedIngredientsSet.size} / {allIngredients.length || 18}
                </span>
                <span className="text-[10px] text-stone-500 block font-mono">
                  {Math.round((unlockedIngredientsSet.size / (allIngredients.length || 18)) * 100)}% Global
                </span>
              </div>
            </div>

            {/* Regional Knowledge Summary Chips */}
            <div className="grid grid-cols-3 gap-2 pt-1 border-t border-[#2d1e15]">
              <div className="p-2 rounded-xl bg-amber-950/40 border border-amber-500/40 text-center">
                <span className="text-base block mb-0.5">🏔️</span>
                <span className="text-[10px] font-mono font-bold text-amber-200 block uppercase">Altiplano</span>
                <span className="text-[9px] text-stone-400 font-mono">Uyuni & Titikaka</span>
              </div>
              <div className="p-2 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-center">
                <span className="text-base block mb-0.5">🌱</span>
                <span className="text-[10px] font-mono font-bold text-emerald-200 block uppercase">Valles</span>
                <span className="text-[9px] text-stone-400 font-mono">Mizque & Padilla</span>
              </div>
              <div className="p-2 rounded-xl bg-rose-950/40 border border-rose-500/40 text-center">
                <span className="text-base block mb-0.5">🌿</span>
                <span className="text-[10px] font-mono font-bold text-rose-200 block uppercase">Amazonía</span>
                <span className="text-[9px] text-stone-400 font-mono">Pando & Moxos</span>
              </div>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
              {(
                [
                  { id: 'all', label: 'Todas' },
                  { id: 'locked', label: '🔒 Bloqueadas (Silueta)' },
                  { id: 'unlocked', label: '⭐ Disponibles' },
                  { id: 'altiplano', label: '🏔️ Altiplano' },
                  { id: 'valles', label: '🌱 Valles' },
                  { id: 'amazonia', label: '🌿 Amazonía' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  onClick={() => {
                    haptics.trigger('selection');
                    setSynthesisFilter(f.id);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[10.5px] font-mono font-bold whitespace-nowrap border transition-all cursor-pointer ${
                    synthesisFilter === f.id
                      ? 'bg-amber-500 text-black border-black font-black'
                      : 'bg-[#1e1510] text-stone-300 border-[#33231a] hover:border-stone-600'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Grid of RecipeUnlockNode components (Adaptable 1 col mobile, 2 cols md/tablet) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredSynthesisRecipes.map((recipe) => (
              <RecipeUnlockNode
                key={recipe.id}
                recipe={recipe}
                onSelectForCooking={(recipeId) => {
                  const found = allRecipes.find((r) => r.id === recipeId);
                  if (found) {
                    setSelectedRecipe(found);
                    setKitchenMode('cooking');
                  }
                }}
                onNavigateToMap={(_region, _sectorId) => {
                  if (onNavigateTab) {
                    onNavigateTab('exploration');
                  }
                }}
              />
            ))}
          </div>

          {filteredSynthesisRecipes.length === 0 && (
            <div className="p-8 text-center bg-[#17100b] rounded-2xl border-2 border-[#2b1f17] text-stone-400 space-y-2">
              <p className="text-xs font-mono">No se encontraron recetas para este filtro.</p>
              <button
                onClick={() => setSynthesisFilter('all')}
                className="px-3 py-1 bg-amber-500/20 text-amber-300 rounded-md border border-amber-500/40 text-xs font-mono cursor-pointer"
              >
                Restablecer filtros
              </button>
            </div>
          )}
        </div>
      ) : (
        /* COOKING MODE: ACTIVE PREPARATION & SIMULATION */
        <>
          {/* Mobile Adaptive Dropdown for Recipe Selection */}
          <div className="sm:hidden">
            <label className="text-[11px] font-bold text-stone-400 block mb-1">
              Seleccionar Receta Andina:
            </label>
            <select
              value={selectedRecipe.id}
              onChange={(e) => {
                const found = allRecipes.find((r) => r.id === e.target.value);
                if (found && !cookingActive) {
                  setSelectedRecipe(found);
                  setCookingFinished(false);
                }
              }}
              disabled={cookingActive}
              aria-label="Seleccionar receta andina"
              className="w-full bg-[#171412] border border-amber-600/40 rounded-xl px-3 py-2 text-xs font-bold text-amber-200 focus:outline-none focus:border-amber-400 shadow-md"
            >
              {allRecipes.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title} ({r.difficulty} • {r.prepTimeMinutes} min)
                  {r.healthGoalsTargeted?.includes(state.activeGoal) ? ' • ⭐ Recomendada para tu Meta' : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Recipe Selection Bar with Aguayo Textile Accents (Desktop/Tablet) */}
          <div className="hidden sm:flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {allRecipes.map((recipe) => {
              const isSelected = selectedRecipe.id === recipe.id;
              const matchesGoal = recipe.healthGoalsTargeted?.includes(state.activeGoal);
              return (
                <button
                  key={recipe.id}
                  onClick={() => {
                    if (!cookingActive) {
                      setSelectedRecipe(recipe);
                      setCookingFinished(false);
                    }
                  }}
                  disabled={cookingActive}
                  className={`relative px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all border overflow-hidden flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-gradient-to-r from-rose-950/90 via-[#231b17] to-amber-950/80 border-rose-500/80 text-white shadow-lg shadow-rose-950/50 ring-1 ring-rose-500/40'
                      : 'bg-[#171412] border-[#2e2621] text-stone-300 hover:bg-[#201b17] hover:border-stone-600 hover:text-stone-100 disabled:opacity-50'
                  }`}
                >
                  <span className="relative z-10">{recipe.title.split(':')[0]}</span>
                  {matchesGoal && (
                    <span className="relative z-10 text-[9.5px] font-extrabold px-1.5 py-0.2 rounded-md bg-amber-500/25 text-amber-300 border border-amber-500/40">
                      🎯 Meta
                    </span>
                  )}
                  {isSelected && (
                    <span className="absolute bottom-0 left-0 right-0 h-1 aguayo-ribbon" />
                  )}
                </button>
              );
            })}
          </div>

      {/* Main Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Interactive Simulation or Recipe Overview */}
        <div className="lg:col-span-8">
          {cookingFinished ? (
            /* Celebration & Nutritional Score Screen with Aguayo Ribbon */
            <div className="rounded-3xl bg-[#171412] border border-rose-500/40 p-6 sm:p-8 text-center space-y-6 shadow-2xl animate-in zoom-in-95 duration-300 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-2 aguayo-ribbon" />

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-lg">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-bold text-amber-300 uppercase tracking-widest bg-gradient-to-r from-rose-950/90 to-amber-950/90 px-3.5 py-1 rounded-full border border-rose-500/40 shadow-sm">
                  ¡Plato Andino Completado!
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-stone-100 font-serif mt-3">
                  {selectedRecipe.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-300 max-w-lg mx-auto mt-2 leading-relaxed">
                  Has elaborado este manjar andino respetando las técnicas milenarias. La combinación sinérgica de nutrientes ha sido registrada en tu historial nutricional.
                </p>
              </div>

              {/* Genetic Synergy Highlight */}
              <div className="p-4 rounded-2xl bg-[#1e1915] border border-amber-900/40 text-left text-xs space-y-2 max-w-lg mx-auto relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1 aguayo-ribbon-vertical" />
                <div className="flex items-center gap-2 text-amber-300 font-bold pl-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Sinergia Genética Desbloqueada:</span>
                </div>
                <p className="text-stone-300 leading-relaxed pl-2">
                  {selectedRecipe.geneticBenefitsSummary}
                </p>
              </div>

              {/* Wildcard Booster Applied Banner */}
              {wasWildcardUsed && (
                <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-950/60 via-[#221812] to-rose-950/50 border-2 border-amber-500/60 text-left text-xs space-y-1.5 max-w-lg mx-auto shadow-lg shadow-amber-950/40">
                  <div className="flex items-center gap-2 text-amber-300 font-black">
                    <span className="text-base">🌿</span>
                    <span>¡Efecto Comodín Aplicado (+10% Biodisponibilidad)!</span>
                  </div>
                  <p className="text-stone-300 leading-relaxed text-[11px]">
                    La <strong>Koa Ceremonial Silvestre</strong> neutralizó la quelación por fitatos y sumó un <strong>+10% plano</strong> de biodisponibilidad y absorción mineral al plato. ¡Recibiste +60 XP extra!
                  </p>
                </div>
              )}

              {/* Ethical Opt-In Monetization: Double XP Reward */}
              <div className="pt-2 pb-1 flex flex-col items-center gap-2">
                <RewardedAdRewardButton
                  baseXP={selectedRecipe.difficulty === 'Ancestral' ? 200 : selectedRecipe.difficulty === 'Intermedio' ? 150 : 100}
                  contextTitle={`Plato: ${selectedRecipe.title}`}
                />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={startCooking}
                  className="rounded-xl bg-gradient-to-r from-rose-700 via-amber-600 to-emerald-700 hover:from-rose-600 hover:via-amber-500 hover:to-emerald-600 px-5 py-3 text-xs font-bold text-white shadow-xl shadow-rose-950/40 border border-rose-500/30 transition active:scale-95 flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Cocinar Nuevamente</span>
                </button>
                <button
                  onClick={() => setCookingFinished(false)}
                  className="rounded-xl bg-[#231e1a] hover:bg-[#2c2621] border border-[#38302b] px-5 py-3 text-xs font-bold text-stone-200 transition"
                >
                  Explorar Otras Recetas
                </button>
                {onNavigateTab && (
                  <button
                    onClick={() => onNavigateTab('exploration')}
                    className="rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 border border-emerald-400/40 px-5 py-3 text-xs font-bold text-white shadow-lg transition active:scale-95 flex items-center gap-1.5"
                  >
                    <span>Regresar al Mapa</span>
                  </button>
                )}
              </div>
            </div>
          ) : cookingActive && activeStep ? (
            /* Active Interactive Step View with Aguayo Styling */
            <div className="rounded-3xl bg-[#171412] border border-rose-500/50 p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 aguayo-ribbon" />

              {/* Header */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-300 bg-gradient-to-r from-rose-950/80 to-amber-950/80 border border-rose-500/40 px-3 py-1 rounded-full">
                    Paso {currentStepIndex + 1} de {selectedRecipe.steps.length}
                  </span>
                  <span className="text-xs text-stone-300 capitalize bg-[#231e1a] border border-[#38302b] px-2.5 py-1 rounded-md">
                    Técnica: {activeStep.technique}
                  </span>
                </div>
                <button
                  onClick={cancelCooking}
                  className="text-xs text-stone-400 hover:text-stone-200 transition"
                >
                  Cancelar Cocción
                </button>
              </div>

              {/* Progress Bar with Aguayo Dyes */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-stone-400">
                  <span>Progreso de la técnica</span>
                  <span className="font-mono font-bold text-amber-300">{stepProgress}%</span>
                </div>
                <div className="w-full bg-[#120f0d] h-3 rounded-full overflow-hidden border border-[#2e2621]">
                  <div
                    className="h-full rounded-full transition-all duration-300 bg-gradient-to-r from-rose-600 via-amber-500 via-emerald-500 to-cyan-500"
                    style={{ width: `${stepProgress}%` }}
                  />
                </div>
              </div>

              {/* Action Instruction */}
              <div className="p-6 rounded-2xl bg-[#1c1815] border border-[#2e2621] space-y-3">
                <h4 className="text-base sm:text-lg font-bold text-stone-100 leading-snug">
                  {activeStep.actionText}
                </h4>
                <div className="p-3.5 rounded-xl bg-gradient-to-r from-rose-950/30 to-amber-950/20 border border-amber-900/40 text-xs text-amber-200 flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-amber-300">Sabiduría Andina: </strong>
                    {activeStep.tipAndino}
                  </span>
                </div>
              </div>

              {/* Interactive Action Button */}
              <div className="pt-2 flex justify-end">
                {stepCompleted ? (
                  <button
                    onClick={advanceStep}
                    className="w-full sm:w-auto rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 px-6 py-3 text-xs font-bold text-white shadow-lg transition active:scale-95 flex items-center justify-center gap-2 animate-bounce"
                  >
                    <span>{currentStepIndex + 1 === selectedRecipe.steps.length ? 'Servir y Concluir' : 'Siguiente Paso'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => setStepCompleted(true)}
                    className="w-full sm:w-auto rounded-xl bg-gradient-to-r from-rose-700 via-amber-600 to-emerald-700 hover:from-rose-600 hover:via-amber-500 hover:to-emerald-600 px-6 py-3 text-xs font-bold text-white shadow-xl shadow-rose-950/40 border border-rose-500/30 transition active:scale-95 flex items-center justify-center gap-2"
                  >
                    <Flame className="w-4 h-4 text-amber-300 animate-pulse" />
                    <span>Realizar Técnica Ahora</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Recipe Overview Card with Authentic Aguayo Top Trim */
            <div className="rounded-3xl bg-[#171412] border border-[#2e2621] p-6 sm:p-7 shadow-2xl space-y-5 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-2 aguayo-ribbon" />

              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pt-1">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-bold text-amber-200 bg-gradient-to-r from-rose-950/90 to-amber-950/90 border border-rose-500/40 px-2.5 py-0.5 rounded-full shadow-sm">
                      {selectedRecipe.departmentOrigin}
                    </span>
                    <span className="text-[11px] text-stone-400">
                      Dificultad: {selectedRecipe.difficulty}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-stone-100 font-serif">
                    {selectedRecipe.title}
                  </h3>
                  {selectedRecipe.nativeTitle && (
                    <p className="text-xs text-rose-300/90 italic font-medium mt-0.5">
                      {selectedRecipe.nativeTitle}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3 bg-[#1e1915] px-3.5 py-2 rounded-2xl border border-[#2e2621] shrink-0 text-xs text-stone-300">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>{selectedRecipe.prepTimeMinutes} min</span>
                  </div>
                  <div className="h-3 w-px bg-stone-800" />
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-amber-400" />
                    <span>{selectedRecipe.servings} porc.</span>
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                {selectedRecipe.description}
              </p>

              {/* Cultural Context with Aguayo Vertical Ribbon Accent */}
              <div className="p-4 rounded-2xl bg-[#1e1915] border border-amber-900/30 text-xs space-y-1.5 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 aguayo-ribbon-vertical" />
                <div className="flex items-center gap-2 font-bold text-amber-300 pl-2">
                  <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                  <span>Historia y Tradición Ancestral:</span>
                </div>
                <p className="text-stone-300 leading-relaxed pl-2">
                  {selectedRecipe.culturalHistory}
                </p>
              </div>

              {/* Steps Overview */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h4 className="text-xs font-bold text-amber-200/80 uppercase tracking-wider">
                    Pasos de la Preparación Ancestral ({selectedRecipe.steps.length})
                  </h4>
                  <button
                    onClick={() => setShowStepByStepGuide(true)}
                    className="px-2.5 py-1 rounded-xl bg-amber-700/30 hover:bg-amber-700/50 border border-amber-500/50 text-amber-200 text-xs font-bold flex items-center gap-1.5 transition active:scale-95 shadow-sm"
                    title="Ver guía animada de manipulación de ingredientes"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                    <span>Ver paso a paso (Técnicas)</span>
                  </button>
                </div>
                <div className="space-y-2">
                  {selectedRecipe.steps.map((step, idx) => (
                    <div
                      key={step.order}
                      className="p-3 rounded-xl bg-[#1c1815] border border-[#2e2621] hover:border-stone-600 flex items-start gap-3 text-xs transition"
                    >
                      <span className="font-bold text-amber-300 bg-[#251f1a] border border-amber-500/40 h-6 w-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                        {idx + 1}
                      </span>
                      <div>
                        <span className="font-semibold text-stone-200">{step.actionText}</span>
                        <span className="block text-[11px] text-stone-400 mt-0.5">
                          Técnica: {step.technique} (~{step.durationSeconds}s)
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Start Cooking with Aguayo Colors */}
              <div className="pt-3">
                <button
                  onClick={startCooking}
                  disabled={!hasAllIngredients}
                  className={`w-full rounded-2xl py-3.5 text-xs font-black uppercase tracking-wider shadow-xl transition active:scale-95 flex items-center justify-center gap-2 ${
                    hasAllIngredients
                      ? 'bg-gradient-to-r from-rose-700 via-amber-600 to-emerald-700 hover:from-rose-600 hover:via-amber-500 hover:to-emerald-600 text-white shadow-rose-950/50 border border-rose-500/40 cursor-pointer'
                      : 'bg-[#211b17] border border-[#2e2621] text-stone-500 cursor-not-allowed'
                  }`}
                >
                  <UtensilsCrossed className="w-4 h-4" />
                  <span>
                    {hasAllIngredients
                      ? 'Comenzar Preparación Interactiva'
                      : 'Faltan Ingredientes en tu Alacena (Recolecta en la Alacena)'}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Required Ingredients & Pantry Check */}
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-3xl bg-[#171412] border border-[#2e2621] p-5 shadow-xl space-y-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 aguayo-ribbon-subtle" />

            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-200">
                <Layers className="w-4 h-4 text-amber-400" />
                <span>Ingredientes Requeridos</span>
              </div>
              <span className="text-[11px] text-stone-400">Estado en Alacena</span>
            </div>

            <div className="space-y-2.5">
              {stockEvaluation.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-2xl border text-xs flex items-center justify-between gap-2 transition ${
                    item.hasEnough
                      ? 'bg-[#1c1815] border-[#2e2621] hover:border-amber-500/30'
                      : 'bg-rose-950/20 border-rose-900/60 text-rose-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {item.ingredient?.imageUrl ? (
                      <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 bg-white border border-stone-600/60 p-0.5 shadow-sm flex items-center justify-center">
                        <img
                          src={item.ingredient.imageUrl}
                          alt={item.ingredient.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ) : (
                      <span className="text-xl">{item.ingredient?.imageEmoji || '🌱'}</span>
                    )}
                    <div>
                      <div className="font-bold text-stone-200">
                        {item.ingredient?.name || 'Ingrediente'}
                      </div>
                      <div className="text-[11px] text-stone-400">
                        Requiere: {item.required}g
                      </div>
                      {onNavigateTab && (
                        <button
                          type="button"
                          onClick={() => onNavigateTab('pantry')}
                          className="text-[10px] text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 cursor-pointer transition hover:underline mt-0.5"
                          title="Gestionar en la Alacena"
                        >
                          <Layers className="w-2.5 h-2.5" />
                          <span>Ver en Alacena</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="text-right">
                    <span
                      className={`text-xs font-bold block ${
                        item.hasEnough ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {item.available}g disp.
                    </span>
                    {!item.hasEnough ? (
                      <div className="flex flex-col items-end gap-1 mt-1">
                        <span className="text-[10px] text-rose-400 flex items-center gap-1 justify-end">
                          <ShieldAlert className="w-3 h-3" /> Faltan {item.required - item.available}g
                        </span>
                        <button
                          onClick={() => {
                            if (item.ingredient) {
                              modifyPantryStock(item.ingredient.id, 150);
                            }
                          }}
                          className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-amber-600 hover:bg-amber-500 text-white transition flex items-center gap-1 cursor-pointer shadow-sm active:scale-95"
                          title="Recolectar ración andina (+150g)"
                        >
                          <Plus className="w-2.5 h-2.5" /> +150g
                        </button>
                      </div>
                    ) : (
                      <span className="text-[10px] text-emerald-400/80 block mt-0.5">✓ Abastecido</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Replenish Hint */}
            <div className="p-3.5 rounded-xl bg-[#1e1915] border border-[#2e2621] text-[11px] text-stone-400 leading-relaxed space-y-2">
              <div>
                <span className="text-amber-300 font-semibold block mb-0.5">Consejo del Chasqui:</span>
                Puedes recolectar más gramos de superalimentos en cualquier momento visitando la sección <strong>Alacena Virtual</strong>.
              </div>
              {onNavigateTab && (
                <button
                  type="button"
                  onClick={() => onNavigateTab('pantry')}
                  className="w-full py-2 px-3 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer shadow-xs"
                >
                  <Layers className="w-3.5 h-3.5 text-amber-400" />
                  <span>Ir a la Alacena Virtual</span>
                </button>
              )}
            </div>

            {/* Wildcard Booster Integration */}
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-950/40 via-[#1d1612] to-rose-950/30 border border-amber-500/40 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl p-1.5 rounded-xl bg-amber-500/20 border border-amber-400/40 shrink-0">
                    🌿
                  </span>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-black text-amber-200">
                        Potenciador Comodín
                      </span>
                      <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-400/40">
                        +10% Bio
                      </span>
                    </div>
                    <span className="text-[10px] text-stone-400 block font-mono">
                      Koa Silvestre: {wildcardStock}g disp.
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={wildcardStock < 25}
                  onClick={() => {
                    haptics.trigger('selection');
                    setUseWildcardBooster((prev) => !prev);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition border cursor-pointer ${
                    useWildcardBooster
                      ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-stone-950 border-amber-300 shadow-md font-black animate-pulse'
                      : wildcardStock >= 25
                      ? 'bg-[#261e18] hover:bg-[#322720] text-stone-200 border-[#423126]'
                      : 'bg-stone-900 text-stone-500 border-stone-800 cursor-not-allowed opacity-60'
                  }`}
                  title={
                    wildcardStock >= 25
                      ? 'Activar/desactivar potenciador de Koa Silvestre'
                      : 'Necesitas al menos 25g de Koa Silvestre (gana en Misiones Diarias)'
                  }
                >
                  {useWildcardBooster ? '✓ Activado' : 'Activar'}
                </button>
              </div>

              <p className="text-[10.5px] text-stone-300 leading-snug">
                {useWildcardBooster ? (
                  <span className="text-amber-200 font-medium">
                    ✨ ¡Potenciador listo! Se consumirá una pizca (25g) para neutralizar fitatos, otorgar <strong>+10% plano de biodisponibilidad</strong> y ganar +60 XP extra al concluir.
                  </span>
                ) : wildcardStock >= 25 ? (
                  <span>
                    Añade una pizca ceremonial de Koa Silvestre para eliminar los quelatos de fitatos y maximizar la absorción de nutrientes.
                  </span>
                ) : (
                  <span className="text-stone-400">
                    Completa las 3 Misiones Diarias del Chasqui para recibir <strong>1 Koa Ceremonial Silvestre</strong> comodín en tu Alacena.
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
      </>
      )}

      {/* UNCOMMON INGREDIENTS STEP-BY-STEP MODAL */}
      <UncommonIngredientsGuideModal
        isOpen={showStepByStepGuide}
        onClose={() => setShowStepByStepGuide(false)}
        recipeContext={selectedRecipe}
      />
    </div>
  );
};
