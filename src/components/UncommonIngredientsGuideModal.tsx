import React, { useState, useEffect } from 'react';
import {
  X,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  AlertTriangle,
  Info,
  CheckCircle2,
  UtensilsCrossed,
  Layers,
  Flame,
  Droplets,
  Heart,
  Share2,
} from 'lucide-react';
import {
  UNCOMMON_INGREDIENTS_GUIDES,
  UncommonIngredientGuide,
  getGuideByIngredientId,
  getUncommonIngredientsForRecipe,
} from '../data/uncommonIngredientsGuides';
import { AncestralAnimationStage } from './AncestralAnimationStage';
import { AndeanRecipe } from '../types/nutrition';
import { useNutritionGame } from '../context/NutritionGameContext';

interface UncommonIngredientsGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  recipeContext?: (AndeanRecipe | null) | undefined;
  initialIngredientId?: string | undefined;
  onCookRecipe?: ((recipeId?: string) => void) | undefined;
}

export const UncommonIngredientsGuideModal: React.FC<UncommonIngredientsGuideModalProps> = ({
  isOpen,
  onClose,
  recipeContext,
  initialIngredientId,
  onCookRecipe,
}) => {
  const { allRecipes } = useNutritionGame();

  // Determine initial selected ingredient
  const [selectedIngredientId, setSelectedIngredientId] = useState<string>(() => {
    if (initialIngredientId && getGuideByIngredientId(initialIngredientId)) {
      return initialIngredientId;
    }
    if (recipeContext) {
      const match = getUncommonIngredientsForRecipe(recipeContext);
      if (match.length > 0) return match[0].id;
    }
    return UNCOMMON_INGREDIENTS_GUIDES[0].id;
  });

  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);

  // Sync if props change
  useEffect(() => {
    if (initialIngredientId && getGuideByIngredientId(initialIngredientId)) {
      setSelectedIngredientId(initialIngredientId);
      setCurrentStepIndex(0);
    } else if (recipeContext) {
      const match = getUncommonIngredientsForRecipe(recipeContext);
      if (match.length > 0) {
        setSelectedIngredientId(match[0].id);
        setCurrentStepIndex(0);
      }
    }
  }, [initialIngredientId, recipeContext]);

  if (!isOpen) return null;

  const currentGuide: UncommonIngredientGuide =
    getGuideByIngredientId(selectedIngredientId) || UNCOMMON_INGREDIENTS_GUIDES[0];

  const activeStep = currentGuide.steps[currentStepIndex] || currentGuide.steps[0];

  const handleNextStep = () => {
    if (currentStepIndex + 1 < currentGuide.steps.length) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      // Loop or finish
      setCurrentStepIndex(0);
    }
  };

  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  const handleSelectIngredient = (id: string) => {
    setSelectedIngredientId(id);
    setCurrentStepIndex(0);
  };

  // Find recipes associated with current ingredient
  const relatedRecipes = allRecipes.filter((r) =>
    r.requiredIngredients?.some((req) => req.ingredientId === currentGuide.id)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-5 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-3xl bg-[#171412] border border-amber-600/40 shadow-2xl text-stone-100 max-h-[92vh] overflow-y-auto my-auto text-left flex flex-col"
        onClick={(e) => e.stopPropagation()}
        id="uncommon-ingredients-guide-modal"
      >
        {/* Top Aguayo Ribbon */}
        <div className="sticky top-0 left-0 right-0 h-1.5 aguayo-ribbon z-30 shrink-0" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-40 p-2 text-stone-400 hover:text-white bg-black/60 hover:bg-black/90 backdrop-blur-md rounded-full border border-stone-700 transition"
          aria-label="Cerrar modal de guías de manipulación"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Content */}
        <div className="p-5 sm:p-6 pb-4 border-b border-[#2e2621]">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-gradient-to-br from-amber-600/30 to-rose-700/30 text-amber-400 border border-amber-500/40">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-0.5">
                <span className="text-[10px] font-bold text-amber-300 bg-amber-950/80 border border-amber-600/50 px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Sabiduría Culinaria Andina
                </span>
                {recipeContext && (
                  <span className="text-[10.5px] text-stone-300 bg-stone-900 border border-stone-700 px-2.5 py-0.5 rounded-full">
                    Plato: <strong className="text-amber-200">{recipeContext.title}</strong>
                  </span>
                )}
              </div>
              <h3 className="text-lg sm:text-2xl font-bold text-stone-100 font-serif">
                Guía Visual de Manipulación Ancestral
              </h3>
              <p className="text-xs text-stone-400 mt-0.5">
                Paso a paso animado para tratar ingredientes tradicionales poco comunes (desaponificado, golpe de batán, liofilizado y tostado)
              </p>
            </div>
          </div>

          {/* INGREDIENT SELECTOR CHIPS CAROUSEL */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-4 pb-1">
            {UNCOMMON_INGREDIENTS_GUIDES.map((guide) => {
              const isSelected = selectedIngredientId === guide.id;
              const isRelevantToRecipe = recipeContext?.requiredIngredients?.some(
                (req) => req.ingredientId === guide.id
              );

              return (
                <button
                  key={guide.id}
                  onClick={() => handleSelectIngredient(guide.id)}
                  className={`px-3.5 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all border flex items-center gap-2 shrink-0 ${
                    isSelected
                      ? 'bg-gradient-to-r from-rose-950/90 via-[#251d18] to-amber-950/90 border-amber-500 text-amber-200 shadow-md ring-1 ring-amber-500/40'
                      : 'bg-[#1b1613] border-[#2e2621] text-stone-400 hover:text-stone-200 hover:border-stone-700'
                  }`}
                >
                  <span className="text-base">{guide.emoji}</span>
                  <span>{guide.name.split('(')[0].trim()}</span>
                  {isRelevantToRecipe && (
                    <span className="text-[9px] font-extrabold px-1.5 py-0.2 rounded bg-amber-500/30 text-amber-300 border border-amber-500/40">
                      ★ En esta receta
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modal Body: 2 Columns */}
        <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 overflow-y-auto">
          {/* Left Column: Interactive Animated Stage & Step Progress (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Active Step Header & Indicator Pills */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {currentGuide.steps.map((s, idx) => (
                  <button
                    key={s.stepNumber}
                    onClick={() => setCurrentStepIndex(idx)}
                    className={`h-7 px-2.5 rounded-xl text-xs font-bold font-mono transition flex items-center gap-1 border ${
                      currentStepIndex === idx
                        ? 'bg-amber-600 border-amber-400 text-white shadow-md'
                        : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200 hover:border-stone-700'
                    }`}
                  >
                    <span>Paso {idx + 1}</span>
                  </button>
                ))}
              </div>

              <span className="text-xs text-stone-400 font-mono">
                {currentStepIndex + 1} de {currentGuide.steps.length}
              </span>
            </div>

            {/* Visual Animated Stage */}
            <AncestralAnimationStage
              step={activeStep}
              ingredientId={currentGuide.id}
              ingredientName={currentGuide.name}
              onStepComplete={() => {}}
            />

            {/* Step Action Detail Box */}
            <div className="p-4 rounded-2xl bg-[#1c1613] border border-[#2e2621] space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest font-mono">
                    Acción Física Requerida
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-stone-100 font-serif">
                    {activeStep.title}
                  </h4>
                </div>
                <span className="text-[11px] font-mono text-stone-300 bg-stone-900 border border-stone-800 px-2.5 py-1 rounded-lg shrink-0">
                  ⏱️ {activeStep.durationLabel}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-stone-200 leading-relaxed font-medium">
                {activeStep.actionText}
              </p>

              <div className="p-3 rounded-xl bg-stone-950/80 border border-stone-800 text-xs text-stone-300 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-amber-300 text-[11px]">
                  <Info className="w-3.5 h-3.5 text-amber-400" />
                  <span>Detalle de la Técnica Manual:</span>
                </div>
                <p className="text-[11.5px] leading-relaxed text-stone-400">
                  {activeStep.detailedTechnique}
                </p>
              </div>

              {/* Secret Tip */}
              <div className="p-2.5 rounded-xl bg-gradient-to-r from-amber-950/40 to-stone-900/60 border border-amber-600/30 text-[11px] text-amber-200 flex items-start gap-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-amber-300">Consejo Práctico: </strong>
                  {activeStep.proTip}
                </span>
              </div>
            </div>

            {/* Step Navigation Controls */}
            <div className="flex items-center justify-between pt-1">
              <button
                onClick={handlePrevStep}
                disabled={currentStepIndex === 0}
                className="px-4 py-2.5 rounded-xl bg-[#221c18] hover:bg-[#2b221d] border border-[#38302b] text-xs font-bold text-stone-300 disabled:opacity-40 disabled:cursor-not-allowed transition flex items-center gap-1.5"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Paso Anterior</span>
              </button>

              <button
                onClick={handleNextStep}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-700 via-amber-600 to-emerald-700 hover:from-rose-600 hover:via-amber-500 hover:to-emerald-600 text-white font-bold text-xs shadow-lg transition active:scale-95 flex items-center gap-1.5 border border-rose-500/30"
              >
                <span>
                  {currentStepIndex + 1 === currentGuide.steps.length
                    ? 'Reiniciar Recorrido'
                    : 'Siguiente Técnica'}
                </span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Why Crucial, Common Mistakes & Tools (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {/* Why Crucial Explanation Card */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-[#1e1713] to-[#15110e] border border-amber-900/40 space-y-2 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 aguayo-ribbon-vertical" />
              <div className="flex items-center gap-2 text-amber-300 font-bold text-xs pl-2">
                <Flame className="w-4 h-4 text-amber-400" />
                <span>{currentGuide.whyCrucialTitle}</span>
              </div>
              <p className="text-xs text-stone-300 leading-relaxed pl-2">
                {currentGuide.whyCrucialExplanation}
              </p>
            </div>

            {/* Ancestral Tools Required */}
            <div className="p-4 rounded-2xl bg-[#171310] border border-[#2e2621] space-y-2">
              <h5 className="text-xs font-bold text-stone-300 flex items-center gap-1.5 uppercase tracking-wider">
                <Layers className="w-3.5 h-3.5 text-amber-400" />
                <span>Utensilios Ancestrales Necesarios:</span>
              </h5>
              <ul className="space-y-1.5">
                {currentGuide.ancestralTools.map((tool, idx) => (
                  <li
                    key={idx}
                    className="text-xs text-stone-300 flex items-center gap-2 p-2 rounded-xl bg-stone-950/60 border border-stone-800"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    <span>{tool}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Common Mistakes to Avoid (Alert Box) */}
            <div className="p-4 rounded-2xl bg-rose-950/30 border border-rose-500/40 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-rose-300 font-bold">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>Errores Comunes que Arruinan el Plato:</span>
              </div>
              <ul className="space-y-1.5 pl-1">
                {currentGuide.commonMistakes.map((mistake, idx) => (
                  <li key={idx} className="text-stone-300 flex items-start gap-1.5 leading-snug">
                    <span className="text-rose-400 font-bold">•</span>
                    <span>{mistake}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Awicha Wisdom Box */}
            <div className="p-3.5 rounded-2xl bg-[#1a1410] border border-amber-600/30 text-xs italic text-amber-200/90 leading-relaxed relative">
              <p className="pl-2 border-l-2 border-amber-500/60 font-serif">
                {currentGuide.awichaWisdom}
              </p>
            </div>

            {/* Cook Associated Recipe Button */}
            {relatedRecipes.length > 0 && onCookRecipe && (
              <div className="p-3 rounded-2xl bg-stone-950 border border-stone-800 space-y-2">
                <span className="text-[11px] font-bold text-stone-400 block">
                  Preparar receta con este ingrediente:
                </span>
                <div className="flex flex-col gap-1.5">
                  {relatedRecipes.slice(0, 2).map((r) => (
                    <button
                      key={r.id}
                      onClick={() => {
                        onClose();
                        onCookRecipe(r.id);
                      }}
                      className="w-full text-left p-2.5 rounded-xl bg-[#221a15] hover:bg-[#2e231c] border border-stone-700 hover:border-amber-500/50 transition flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <UtensilsCrossed className="w-3.5 h-3.5 text-amber-400" />
                        <span className="font-bold text-stone-200">{r.title}</span>
                      </div>
                      <span className="text-[10px] text-amber-400 font-bold">Cocinar ➔</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-[#2e2621] bg-[#120f0d] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-stone-400">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>
              Sinergia Nutricional: <strong className="text-stone-200">{currentGuide.nutritionalSynergy}</strong>
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-bold transition"
          >
            Cerrar Guía
          </button>
        </div>
      </div>
    </div>
  );
};
