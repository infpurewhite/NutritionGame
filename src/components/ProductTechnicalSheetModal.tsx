import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Star,
  Flame,
  ArrowRight,
} from 'lucide-react';
import { ExplorationSector, SectorProduct } from '../data/bolivianExplorationData';
import { VerticalNodeDef } from './UnifiedAltitudinalEcosystem';
import { BOLIVIAN_SUPERFOODS } from '../data/andeanIngredients';
import { AndeanIngredient } from '../types/nutrition';
import { retroAudio } from '../utils/retroAudio';
import { haptics } from '../utils/haptics';
import { useRewardedAd } from '../hooks/useRewardedAd';
import { EpistemicGatekeeper } from './EpistemicGatekeeper';
import { TriviaQuestion } from '../types/epistemicTrivia';
import { ETHNOBOTANICAL_TRIVIA_CORPUS } from '../data/ethnobotanicalTriviaCorpus';
import { getSuperfoodNutritionalProfile } from '../data/superfoodNutritionalProfiles';
import { getUnifiedSuperfoodData } from '../data/unifiedSuperfoodCatalog';
import { UnifiedProductCardCascade } from './UnifiedProductCardCascade';
import { useNutritionGame } from '../context/NutritionGameContext';
import confetti from 'canvas-confetti';

export interface ProductTechnicalSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  nodeDef: VerticalNodeDef | null;
  sectorData: ExplorationSector | null;
  product: SectorProduct | null;
  isCompleted: boolean;
  isAccessible: boolean;
  stars: number; // 0 to 3
  bonusXP?: number | undefined;
  onUnlockSuccess: (product: SectorProduct, sector: ExplorationSector, nodeDef: VerticalNodeDef) => void;
  onNavigateToPantry: (ingredientId: string) => void;
  onOpenCodex?: ((ingredient: AndeanIngredient) => void) | undefined;
  onNavigateToKitchen?: ((ingredientId: string) => void) | undefined;
}

export const ProductTechnicalSheetModal: React.FC<ProductTechnicalSheetModalProps> = ({
  isOpen,
  onClose,
  nodeDef,
  sectorData,
  product,
  isCompleted,
  isAccessible,
  stars,
  bonusXP = 150,
  onUnlockSuccess,
  onNavigateToPantry,
  onOpenCodex,
  onNavigateToKitchen,
}) => {
  // Dual unlock modal view state: 'sheet' | 'trivia' | 'video_overlay'
  const [activeView, setActiveView] = useState<'sheet' | 'trivia'>('sheet');
  const [showVideoOverlay, setShowVideoOverlay] = useState<boolean>(false);

  const { state, modifyPantryStock } = useNutritionGame();
  const { isLoading: isAdLoading, showAd, timeRemainingSeconds } = useRewardedAd();

  // Find rich ingredient definition from BOLIVIAN_SUPERFOODS
  const andeanIngredient = useMemo<AndeanIngredient | null>(() => {
    if (!product?.ingredientId) return null;
    return (
      BOLIVIAN_SUPERFOODS.find((ing) => ing.id === product.ingredientId) || null
    );
  }, [product?.ingredientId]);

  const ingredientId = product?.ingredientId || andeanIngredient?.id || 'castana_amazonica';

  // Standardized Yuka-style Nutritional Profile
  const nutritionalProfile = useMemo(() => {
    return getSuperfoodNutritionalProfile(ingredientId);
  }, [ingredientId]);

  const productName = nutritionalProfile.commonName || product?.name || 'Superalimento Andino';
  const pantryStockGrams = state.pantryStock[ingredientId] || 0;
  const unifiedData = useMemo(() => getUnifiedSuperfoodData(ingredientId), [ingredientId]);

  // Question generator for Trivia challenge - specifically tailored to the product
  const triviaQuestion: TriviaQuestion = (() => {
    if (unifiedData && unifiedData.productTrivia) {
      const pt = unifiedData.productTrivia;
      return {
        id: `trivia_unified_${unifiedData.id}`,
        question: pt.question,
        correctAnswer: pt.options[pt.correctIndex],
        distractors: pt.options.filter((_, idx) => idx !== pt.correctIndex) as [string, string, string],
        explanation: pt.epistemicExplanation,
      };
    }

    if (product && sectorData) {
      const corpusMatch = ETHNOBOTANICAL_TRIVIA_CORPUS.find((q) =>
        q.id.includes(product.ingredientId)
      );
      if (corpusMatch) return corpusMatch;

      const chal = sectorData.triviaChallenge;
      const correct = chal.options[chal.correctIndex] || chal.options[0];
      const distractors = chal.options.filter((_, idx) => idx !== chal.correctIndex);
      return {
        id: `trivia_${product.ingredientId}_${sectorData.id}`,
        question: chal.question,
        correctAnswer: correct,
        distractors: [
          distractors[0] || 'Deducción errónea sobre el metabolismo vegetal',
          distractors[1] || 'Mito nutricional popular sin sustento empírico',
          distractors[2] || 'Suposición fisiológicamente falsa',
        ],
        explanation: chal.explanation.slice(0, 80) || 'Sinergia andina empíricamente comprobada.',
      };
    }
    return {
      id: 'trivia_fallback',
      question: `¿Cuál es la principal adaptación biológica de ${productName}?`,
      correctAnswer: 'Alta concentración de fitoquímicos y micronutrientes biodisponibles',
      distractors: [
        'Crecimiento acelerado únicamente mediante riego con azúcar',
        'Pérdida de todos sus minerales al contacto con el aire',
        'Incapacidad de metabolizar almidones complejos',
      ],
      explanation: 'Las condiciones de altitud y clima concentran sus compuestos bioactivos.',
    };
  })();

  // Handle Video Ad Unlock (Sabiduría del Amauta)
  const handleUnlockWithVideo = async () => {
    if (!product || !sectorData || !nodeDef) return;
    retroAudio.playStageEnterSound();
    haptics.trigger('selection');
    setShowVideoOverlay(true);

    try {
      await showAd();
      setShowVideoOverlay(false);

      // Trigger unlock success
      onUnlockSuccess(product, sectorData, nodeDef);
      retroAudio.playSuccessSound();
      haptics.trigger('heavy');

      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#f59e0b', '#10b981', '#fbbf24', '#06b6d4'],
        });
      } catch {}

      onClose();
    } catch {
      setShowVideoOverlay(false);
    }
  };

  // Handle Knowledge Trivia Unlock Success
  const handleTriviaSuccess = () => {
    if (!product || !sectorData || !nodeDef) return;
    onUnlockSuccess(product, sectorData, nodeDef);
    onClose();
  };

  if (!isOpen || !nodeDef) return null;

  // Border theme based on altitude
  const isAltiplano = nodeDef.altitudeMeters > 3000;
  const isValles = nodeDef.altitudeMeters > 1500 && !isAltiplano;
  const themeBorder = isAltiplano
    ? 'border-rose-500/80'
    : isValles
    ? 'border-amber-500/80'
    : 'border-emerald-500/80';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-xs">
        {/* Backdrop dismiss */}
        <div className="absolute inset-0" onClick={onClose} />

        {/* Modal Window Container (Minimal Yuka Cascade Aesthetic) */}
        <motion.div
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 26, stiffness: 280 }}
          className={`relative w-full max-w-lg md:max-w-2xl mx-auto bg-[#0e0c0a] border-t-4 sm:border-2 ${themeBorder} rounded-t-[32px] sm:rounded-3xl p-4 sm:p-6 shadow-[0_12px_45px_rgba(0,0,0,0.95)] z-10 flex flex-col max-h-[92vh] overflow-y-auto space-y-4`}
        >
          {/* Top Aguayo pixel ribbon */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-600 via-yellow-500 via-emerald-600 via-blue-600 to-purple-600 opacity-90 rounded-t-3xl" />

          {/* Grabber bar on mobile & Header Controls */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-1.5">
              {[1, 2, 3].map((starIdx) => (
                <Star
                  key={starIdx}
                  className={`w-3.5 h-3.5 ${
                    starIdx <= stars
                      ? 'text-yellow-400 fill-yellow-400 drop-shadow-[0_0_6px_rgba(250,204,21,0.6)]'
                      : 'text-stone-700 fill-stone-900'
                  }`}
                />
              ))}
              <span className="text-[10px] font-mono font-bold text-stone-400 ml-1">
                {isCompleted ? '3/3 Conquistado' : isAccessible ? '1/3 Disponible' : '0/3 Bloqueado'}
              </span>
            </div>

            <button
              onClick={() => {
                retroAudio.playStepSound();
                onClose();
              }}
              className="p-1.5 rounded-xl bg-stone-900/80 hover:bg-stone-800 text-stone-400 hover:text-white border border-stone-700/50 transition cursor-pointer"
              aria-label="Cerrar Ficha Técnica"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* CONDITIONAL CONTENT: Technical Cascade Sheet vs Epistemic Gatekeeper */}
          {activeView === 'trivia' ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-1">
                <button
                  onClick={() => setActiveView('sheet')}
                  className="text-xs font-mono text-amber-400 hover:text-amber-200 flex items-center gap-1 cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                  <span>Volver a Ficha Nutricional</span>
                </button>
                <span className="text-[10.5px] font-mono text-stone-400 font-bold">
                  Desafío del Guardián (+{bonusXP} XP)
                </span>
              </div>

              <EpistemicGatekeeper
                question={triviaQuestion}
                onSuccess={handleTriviaSuccess}
                onAdCompleted={() => {
                  retroAudio.playCollectSound();
                }}
              />
            </div>
          ) : (
            <UnifiedProductCardCascade
              profile={nutritionalProfile}
              ingredient={andeanIngredient}
              isUnlocked={isCompleted}
              mode="adventure"
              pantryStockGrams={pantryStockGrams}
              onAddStock={(grams) => {
                retroAudio.playCollectSound();
                haptics.trigger('selection');
                modifyPantryStock(ingredientId, grams);
              }}
              onDecreaseStock={(grams) => {
                retroAudio.playStepSound();
                haptics.trigger('selection');
                modifyPantryStock(ingredientId, -grams);
              }}
              onChallengeGuardian={() => {
                retroAudio.playStageEnterSound();
                haptics.trigger('selection');
                setActiveView('trivia');
              }}
              onUnlockWithVideo={handleUnlockWithVideo}
              onNavigateToPantry={(ingId) => {
                retroAudio.playStepSound();
                haptics.trigger('selection');
                onClose();
                onNavigateToPantry(ingId);
              }}
              onNavigateToKitchen={(ingId) => {
                retroAudio.playStepSound();
                haptics.trigger('selection');
                onClose();
                if (onNavigateToKitchen) {
                  onNavigateToKitchen(ingId);
                } else {
                  onNavigateToPantry(ingId);
                }
              }}
              onOpenCodex={() => {
                if (andeanIngredient && onOpenCodex) {
                  retroAudio.playCollectSound();
                  haptics.trigger('selection');
                  onClose();
                  onOpenCodex(andeanIngredient);
                }
              }}
            />
          )}

          {/* VIDEO REWARDED AD OVERLAY (Sabiduría del Amauta 2s Simulation) */}
          {showVideoOverlay && (
            <div className="fixed inset-0 z-60 bg-black/95 flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-200">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="max-w-sm w-full bg-[#170e08] border-4 border-amber-500/80 rounded-3xl p-6 shadow-2xl space-y-4"
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center animate-pulse border-2 border-amber-400">
                  <Flame className="w-8 h-8 fill-amber-400" />
                </div>

                <h3 className="text-lg font-black font-display text-amber-300">
                  Sabiduría del Amauta
                </h3>

                <p className="text-xs text-stone-300 leading-relaxed font-sans">
                  Invocando la memoria ancestral de los ayllus... Revelando secretos bioactivos de{' '}
                  <span className="text-amber-400 font-bold">{productName}</span>.
                </p>

                {/* 2-Second Countdown Progress */}
                <div className="space-y-2 pt-2">
                  <div className="w-full h-2 bg-stone-900 rounded-full overflow-hidden border border-amber-500/30">
                    <motion.div
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 2, ease: 'linear' }}
                      className="h-full bg-gradient-to-r from-amber-500 to-yellow-400"
                    />
                  </div>
                  <div className="text-[11px] font-mono text-amber-400 font-bold flex items-center justify-center gap-1">
                    <span>Transmitiendo visión ancestral:</span>
                    <span className="text-white bg-black/50 px-2 py-0.5 rounded border border-amber-500/40">
                      {timeRemainingSeconds}s
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
