import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Star,
  CheckCircle2,
  Lock,
  Sparkles,
  Mountain,
  BookOpen,
  ArrowRight,
  Flame,
  Award,
  RefreshCw,
  HelpCircle,
  ChefHat,
  Layers,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { VerticalNodeDef } from '../data/altitudinalSectorsData';
import { ExplorationSector, SectorProduct } from '../data/bolivianExplorationData';
import { BOLIVIAN_SUPERFOODS } from '../data/andeanIngredients';
import { AndeanIngredient, AndeanRecipe } from '../types/nutrition';
import { getQuizForIngredient, SuperfoodQuiz } from '../data/superfoodQuizzes';
import { getRecipeRewardForSuperfood, WorldRewardRecipe } from '../data/superfoodRecipeRewards';
import { getUnifiedSuperfoodData, UnifiedSuperfoodData } from '../data/unifiedSuperfoodCatalog';
import { retroAudio } from '../utils/retroAudio';
import { haptics } from '../utils/haptics';
import { useNutritionGame } from '../context/NutritionGameContext';
import { monetizationManager } from '../utils/monetizationManager';
import { AltitudeMatchingMinigame } from './minigames/AltitudeMatchingMinigame';
import { AncestralProcessingMinigame } from './minigames/AncestralProcessingMinigame';
import { AltitudeMatchingConfig, AncestralProcessingConfig } from '../types/gameCatalog';

export interface NodeDiscoveryModalProps {
  isOpen: boolean;
  onClose: () => void;
  nodeDef: VerticalNodeDef | null;
  sectorData: ExplorationSector | null;
  product: SectorProduct | null;
  isCompleted: boolean;
  isAccessible: boolean;
  stars: number;
  onNodeCleared: (
    superfoodId: string,
    rewardedRecipe: AndeanRecipe | null,
    xpAmount: number
  ) => void;
  onNavigateToKitchen?: (recipeId: string) => void;
  onNavigateToPantry?: (ingredientId: string) => void;
  onInspectCodex?: (ingredient: AndeanIngredient) => void;
  initialTab?: 'info' | 'quiz';
}

export const NodeDiscoveryModal: React.FC<NodeDiscoveryModalProps> = ({
  isOpen,
  onClose,
  nodeDef,
  sectorData,
  product,
  isCompleted,
  isAccessible,
  stars,
  onNodeCleared,
  onNavigateToKitchen,
  onNavigateToPantry,
  onInspectCodex,
  initialTab = 'info',
}) => {
  const [activeTab, setActiveTab] = useState<'info' | 'quiz'>(initialTab);

  // 3-Question Quiz & Minigame State
  const [challengeSubMode, setChallengeSubMode] = useState<'interactive' | 'trivia'>('trivia');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean>(false);
  const [correctAnswersCount, setCorrectAnswersCount] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  // Rewarded Doble Cosecha Andina State
  const { modifyPantryStock, sendNotification } = useNutritionGame();
  const [isAdLoading, setIsAdLoading] = useState<boolean>(false);
  const [hasClaimedDoubleHarvest, setHasClaimedDoubleHarvest] = useState<boolean>(false);

  const ingredientId = nodeDef?.ingredientId || product?.ingredientId || 'quinua_real';

  const isAncestralProcessing =
    ingredientId.includes('chuno') ||
    ingredientId.includes('quinua') ||
    ingredientId.includes('maca');

  const altitudeConfig = useMemo<AltitudeMatchingConfig>(() => {
    const opt = nodeDef?.altitudeMeters || 2500;
    return {
      optimalAltitude: opt,
      targetMinAltitude: Math.max(200, opt - 350),
      targetMaxAltitude: Math.min(4500, opt + 350),
      toleranceMeters: 350,
      clue: nodeDef?.altitudeDisplay
        ? `Prospera principalmente en pisos de ${nodeDef.altitudeDisplay} (${nodeDef.department}).`
        : `Prospera principalmente en pisos de ${opt}m con adaptaciones bioclimáticas únicas.`,
      scientificContext:
        '¡Calibración exitosa! La presión barométrica y la radiación solar concentran sus bioactivos.',
    };
  }, [nodeDef]);

  const ancestralConfig = useMemo<AncestralProcessingConfig>(() => {
    const isChuno = ingredientId.includes('chuno');
    return {
      cropName: nodeDef?.shortName || 'Superalimento Andino',
      traditionalMethodName: isChuno
        ? 'Liofilización Ancestral de Chuño'
        : 'Lavado y Desaponificado en Frío',
      culturalOrigin: isChuno
        ? 'Ayllus originarios de la Meseta Altiplánica'
        : 'Valles y Cuencas Interandinas',
      steps: isChuno
        ? [
            {
              id: '1',
              title: 'Congelación Nocturna',
              instruction: 'Exponer las papas nativas a las heladas bajo cero (-10°C).',
              actionType: 'tap_freeze',
              targetCount: 4,
            },
            {
              id: '2',
              title: 'Pisado Tradicional',
              instruction: 'Pisar rítmicamente para expulsar el agua celular sin romper la piel.',
              actionType: 'haptic_stomp',
              targetCount: 5,
            },
            {
              id: '3',
              title: 'Secado Solar',
              instruction: 'Deshidratar bajo la radiación solar pura de la Cordillera.',
              actionType: 'sun_dry',
              targetCount: 4,
            },
          ]
        : [
            {
              id: '1',
              title: 'Selección de Cosecha',
              instruction: 'Limpiar impurezas y granos vanos.',
              actionType: 'tap_freeze',
              targetCount: 3,
            },
            {
              id: '2',
              title: 'Lavado en Agua Fría',
              instruction: 'Frotar los granos con fricción manual para retirar la saponina amarga.',
              actionType: 'haptic_stomp',
              targetCount: 5,
            },
            {
              id: '3',
              title: 'Secado al Viento Andino',
              instruction: 'Airear sobre mantas tradicionales bajo el sol.',
              actionType: 'sun_dry',
              targetCount: 4,
            },
          ],
      successLesson: isChuno
        ? '¡Biotecnología prehispánica completada! El chuño se conserva hasta por 20 años sin refrigeración.'
        : '¡Grano desaponificado exitosamente! Se preserva el 100% de la proteína vegetal y minerales.',
    };
  }, [ingredientId, nodeDef]);

  const handleMinigameSuccess = () => {
    setQuizFinished(true);
    setCorrectAnswersCount(3);
    retroAudio.playSuccessSound();
    haptics.trigger('heavy');
    try {
      confetti({
        particleCount: 110,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#10b981', '#f59e0b', '#f43f5e', '#ffffff'],
      });
    } catch {}

    onNodeCleared(
      ingredientId,
      rewardedRecipeInfo ? rewardedRecipeInfo.recipe : null,
      150
    );
  };

  const andeanIngredient = useMemo<AndeanIngredient | null>(() => {
    return BOLIVIAN_SUPERFOODS.find((ing) => ing.id === ingredientId) || null;
  }, [ingredientId]);

  const unifiedData = useMemo<UnifiedSuperfoodData | null>(() => {
    return getUnifiedSuperfoodData(ingredientId) || null;
  }, [ingredientId]);

  const quiz: SuperfoodQuiz = useMemo(() => {
    return getQuizForIngredient(ingredientId, nodeDef?.shortName);
  }, [ingredientId, nodeDef?.shortName]);

  const rewardedRecipeInfo: WorldRewardRecipe | null = useMemo(() => {
    return getRecipeRewardForSuperfood(ingredientId);
  }, [ingredientId]);

  // Color scheme depending on altitude
  const altitude = nodeDef?.altitudeMeters || 140;
  const isAltiplano = altitude > 3000;
  const isValles = altitude > 1300 && !isAltiplano;

  const themeColors = useMemo(() => {
    if (isAltiplano) {
      return {
        border: 'border-rose-500/80',
        ribbon: 'from-rose-600 via-pink-500 to-amber-500',
        badge: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
        btnPrimary: 'bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white shadow-rose-950/50',
        accentText: 'text-rose-400',
      };
    }
    if (isValles) {
      return {
        border: 'border-amber-500/80',
        ribbon: 'from-amber-600 via-yellow-500 to-orange-500',
        badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
        btnPrimary: 'bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-500 hover:to-yellow-500 text-stone-950 font-black shadow-amber-950/50',
        accentText: 'text-amber-400',
      };
    }
    return {
      border: 'border-emerald-500/80',
      ribbon: 'from-emerald-600 via-teal-500 to-cyan-500',
      badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
      btnPrimary: 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-950/50',
      accentText: 'text-emerald-400',
    };
  }, [isAltiplano, isValles]);

  // Reset quiz on modal open or retry
  const resetQuizState = () => {
    setCurrentQuestionIndex(0);
    setSelectedOptionIndex(null);
    setIsAnswerSubmitted(false);
    setIsAnswerCorrect(false);
    setCorrectAnswersCount(0);
    setQuizFinished(false);
    setHasClaimedDoubleHarvest(false);
  };

  const handleTriggerDoubleHarvest = async () => {
    if (isAdLoading || hasClaimedDoubleHarvest) return;
    setIsAdLoading(true);

    try {
      const result = await monetizationManager.showRewardedAd('double_harvest', {
        superfoodId: ingredientId,
      });

      if (result.rewarded) {
        // Dispatch atomic action to award the bonus 200g pantry stock
        modifyPantryStock(ingredientId, 200);
        retroAudio.playFanfare();
        haptics.trigger('success');
        setHasClaimedDoubleHarvest(true);

        sendNotification(
          '🌾 ¡Doble Cosecha Andina Concedida!',
          `Has duplicado tu cosecha de ${nodeDef?.shortName || 'superalimento'} a 400g en tu Alacena Virtual.`,
          'achievement'
        );

        try {
          confetti({
            particleCount: 65,
            spread: 75,
            origin: { y: 0.6 },
            colors: ['#f59e0b', '#fbbf24', '#10b981', '#38bdf8'],
          });
        } catch {
          // ignore
        }
      }
    } finally {
      setIsAdLoading(false);
    }
  };

  const handleStartQuiz = () => {
    resetQuizState();
    setActiveTab('quiz');
    retroAudio.playStageEnterSound();
    haptics.trigger('selection');
  };

  const handleSelectOption = (idx: number) => {
    if (isAnswerSubmitted) return;
    setSelectedOptionIndex(idx);
    retroAudio.playStepSound();
    haptics.trigger('light');
  };

  const currentQ = quiz.questions[currentQuestionIndex] || quiz.questions[0];

  const handleSubmitAnswer = () => {
    if (selectedOptionIndex === null || isAnswerSubmitted) return;

    const correct = selectedOptionIndex === currentQ.correctIndex;
    setIsAnswerCorrect(correct);
    setIsAnswerSubmitted(true);

    if (correct) {
      retroAudio.playCollectSound();
      haptics.trigger('success');
      setCorrectAnswersCount((prev) => prev + 1);
    } else {
      retroAudio.playLockedSound();
      haptics.trigger('warning');
    }
  };

  const handleNextQuestion = () => {
    const nextIdx = currentQuestionIndex + 1;
    if (nextIdx < 3 && nextIdx < quiz.questions.length) {
      setCurrentQuestionIndex(nextIdx);
      setSelectedOptionIndex(null);
      setIsAnswerSubmitted(false);
      setIsAnswerCorrect(false);
      retroAudio.playStepSound();
      haptics.trigger('selection');
    } else {
      // Finished 3 questions!
      setQuizFinished(true);
      const passed = correctAnswersCount + (isAnswerCorrect ? 1 : 0) >= 2;

      if (passed) {
        retroAudio.playSuccessSound();
        haptics.trigger('heavy');
        try {
          confetti({
            particleCount: 110,
            spread: 90,
            origin: { y: 0.6 },
            colors: ['#10b981', '#f59e0b', '#f43f5e', '#ffffff'],
          });
        } catch {}

        // Trigger discovery unlock
        onNodeCleared(
          ingredientId,
          rewardedRecipeInfo ? rewardedRecipeInfo.recipe : null,
          150
        );
      } else {
        retroAudio.playLockedSound();
      }
    }
  };

  if (!isOpen || !nodeDef) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-xs select-none">
        {/* Backdrop click dismiss */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0"
          onClick={onClose}
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 26, stiffness: 280 }}
          className={`relative w-full max-w-lg md:max-w-xl mx-auto bg-[#0d0a08] border-t-4 sm:border-2 ${themeColors.border} rounded-t-[32px] sm:rounded-3xl p-4 sm:p-6 shadow-[0_15px_50px_rgba(0,0,0,0.95)] z-10 flex flex-col max-h-[92vh] overflow-y-auto space-y-4`}
        >
          {/* Top Aguayo pixel ribbon */}
          <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${themeColors.ribbon} opacity-90 rounded-t-3xl`} />

          {/* Modal Header Controls */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{nodeDef.biomeEmoji}</span>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold block">
                  {nodeDef.department} • {nodeDef.altitudeDisplay}
                </span>
                <h2 className="text-base sm:text-lg font-black text-stone-100 font-display">
                  {nodeDef.name}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {onNavigateToPantry && ingredientId && (
                <button
                  type="button"
                  onClick={() => {
                    retroAudio.playStepSound();
                    onClose();
                    onNavigateToPantry(ingredientId);
                  }}
                  className="px-2.5 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center gap-1.5 transition active:scale-95 cursor-pointer shadow-xs"
                  title="Abrir este producto en la Alacena Virtual"
                >
                  <Layers className="w-3.5 h-3.5 text-amber-400" />
                  <span className="hidden sm:inline">Alacena</span>
                </button>
              )}

              <button
                onClick={() => {
                  retroAudio.playStepSound();
                  onClose();
                }}
                className="p-1.5 rounded-xl bg-stone-900/80 hover:bg-stone-800 text-stone-400 hover:text-white border border-stone-700/50 transition cursor-pointer"
                aria-label="Cerrar ventana"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Navigation view tabs: Ficha Nutricional vs Desafío Guardián (Quiz) */}
          <div className="flex items-center gap-1.5 bg-[#140e0a] p-1 rounded-xl border border-stone-800">
            <button
              onClick={() => {
                setActiveTab('info');
                retroAudio.playStepSound();
              }}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'info'
                  ? 'bg-stone-800 text-stone-100 shadow-sm'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Ficha & Beneficios</span>
            </button>

            <button
              data-testid="quiz-tab-button"
              onClick={() => {
                handleStartQuiz();
              }}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'quiz'
                  ? 'bg-amber-500 text-stone-950 font-black shadow-sm'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-orange-400 fill-orange-400" />
              <span>Desafío Guardián (3 Preguntas)</span>
            </button>
          </div>

          {/* TAB 1: FICHA NUTRICIONAL & LORE */}
          {activeTab === 'info' && (
            <div className="space-y-4">
              {/* Lore Quote Box */}
              <div className="p-3.5 rounded-2xl bg-[#17110d] border border-stone-800/80 text-xs text-stone-300 leading-relaxed italic relative">
                <span className="text-xl text-amber-500 font-serif leading-none mr-1.5">“</span>
                {quiz.introLore}
                <span className="text-xl text-amber-500 font-serif leading-none ml-1.5">”</span>
              </div>

              {/* Status Banner */}
              <div className="flex items-center justify-between p-3 rounded-2xl bg-stone-900/60 border border-stone-800 text-xs">
                <div className="flex items-center gap-2">
                  {[1, 2, 3].map((starIdx) => (
                    <Star
                      key={starIdx}
                      className={`w-4 h-4 ${
                        starIdx <= stars
                          ? 'text-yellow-400 fill-yellow-400 drop-shadow-[0_0_6px_rgba(250,204,21,0.6)]'
                          : 'text-stone-700 fill-stone-900'
                      }`}
                    />
                  ))}
                  <span className="font-mono font-bold text-stone-300 ml-1">
                    {isCompleted ? '¡Nodo Conquistado!' : isAccessible ? 'Disponible para Desafío' : 'Bloqueado'}
                  </span>
                </div>

                <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>+150 XP</span>
                </div>
              </div>

              {/* Key Bioactive Compound & Nutrients */}
              {unifiedData && (
                <div className="space-y-2">
                  <h4 className="text-xs font-mono font-bold text-stone-400 uppercase tracking-wider">
                    Perfil Biocultural de Vanguardia
                  </h4>

                  <div className="p-3 rounded-2xl bg-[#141d18] border border-emerald-600/30 text-xs">
                    <span className="text-emerald-400 font-bold block mb-0.5">
                      Molécula Clave: {unifiedData.bioactiveCompound.name}
                    </span>
                    <p className="text-stone-300 text-[11.5px] leading-relaxed">
                      {unifiedData.bioactiveCompound.mechanism}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {unifiedData.positiveNutrients.slice(0, 2).map((nutrient, i) => (
                      <div
                        key={i}
                        className="p-2.5 rounded-xl bg-stone-900/80 border border-stone-800 flex flex-col justify-between"
                      >
                        <span className="font-bold text-stone-200">{nutrient.nutrient}</span>
                        <span className="font-mono text-amber-300 text-[11px] font-semibold">
                          {nutrient.metricValue}
                        </span>
                        <span className="text-[10px] text-stone-400 mt-1">
                          {nutrient.impact}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Rewarded Recipe Preview */}
              {rewardedRecipeInfo && (
                <div className="p-3.5 rounded-2xl bg-amber-950/20 border border-amber-500/30 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold font-mono">
                    <ChefHat className="w-4 h-4" />
                    <span>Receta Ancestral de Recompensa:</span>
                  </div>
                  <h4 className="text-sm font-bold text-stone-100">
                    {rewardedRecipeInfo.recipeTitle}
                  </h4>
                  <p className="text-[11px] text-stone-400 line-clamp-2">
                    {rewardedRecipeInfo.recipe.description}
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-2">
                <button
                  onClick={handleStartQuiz}
                  className={`w-full py-3 px-4 rounded-2xl font-bold font-sans text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition active:scale-98 cursor-pointer ${themeColors.btnPrimary}`}
                >
                  <Flame className="w-4 h-4 fill-current" />
                  <span>
                    {isCompleted
                      ? 'Repetir Desafío del Guardián'
                      : 'Comenzar Desafío del Guardián (3 Preguntas)'}
                  </span>
                </button>

                {onInspectCodex && andeanIngredient && (
                  <button
                    type="button"
                    onClick={() => {
                      retroAudio.playStepSound();
                      onInspectCodex(andeanIngredient);
                    }}
                    className="w-full sm:w-auto py-3 px-4 rounded-2xl bg-[#18130f] hover:bg-[#231b15] border border-emerald-500/40 text-emerald-300 hover:text-emerald-200 font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer whitespace-nowrap shadow-sm"
                    title="Inspeccionar ficha científica y botánica detallada"
                  >
                    <BookOpen className="w-4 h-4 text-emerald-400" />
                    <span>Inspeccionar Botánica</span>
                  </button>
                )}

                {onNavigateToPantry && ingredientId && (
                  <button
                    type="button"
                    onClick={() => {
                      retroAudio.playStepSound();
                      onClose();
                      onNavigateToPantry(ingredientId);
                    }}
                    className="w-full sm:w-auto py-3 px-4 rounded-2xl bg-[#1e1713] hover:bg-[#28201a] border border-amber-500/40 text-amber-300 hover:text-amber-200 font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer whitespace-nowrap shadow-sm"
                    title="Ver este superalimento y su stock en la Alacena"
                  >
                    <Layers className="w-4 h-4 text-amber-400" />
                    <span>Ver en Alacena</span>
                  </button>
                )}

                {isCompleted && rewardedRecipeInfo && onNavigateToKitchen && (
                  <button
                    onClick={() => {
                      onClose();
                      onNavigateToKitchen(rewardedRecipeInfo.recipeId);
                    }}
                    className="w-full sm:w-auto py-3 px-4 rounded-2xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer whitespace-nowrap"
                  >
                    <ChefHat className="w-4 h-4 text-amber-400" />
                    <span>Ir a Cocinar</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: ACTIVE DESAFÍO GUARDIÁN */}
          {activeTab === 'quiz' && (
            <div className="space-y-4">
              {!quizFinished ? (
                <>
                  {/* Mode switcher: Desafío Táctil vs Trivia Rápida */}
                  <div className="flex items-center justify-between p-1 bg-stone-950/80 rounded-xl border border-stone-800 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setChallengeSubMode('interactive');
                        retroAudio.playStepSound();
                      }}
                      className={`flex-1 py-1 px-2 rounded-lg font-bold transition flex items-center justify-center gap-1.5 ${
                        challengeSubMode === 'interactive'
                          ? 'bg-amber-500 text-stone-950 shadow-xs'
                          : 'text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Micro-Desafío Táctil</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setChallengeSubMode('trivia');
                        retroAudio.playStepSound();
                      }}
                      className={`flex-1 py-1 px-2 rounded-lg font-bold transition flex items-center justify-center gap-1.5 ${
                        challengeSubMode === 'trivia'
                          ? 'bg-amber-500 text-stone-950 shadow-xs'
                          : 'text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>Trivia Clásica</span>
                    </button>
                  </div>

                  {challengeSubMode === 'interactive' ? (
                    isAncestralProcessing ? (
                      <AncestralProcessingMinigame
                        config={ancestralConfig}
                        onSuccess={handleMinigameSuccess}
                      />
                    ) : (
                      <AltitudeMatchingMinigame
                        cropName={nodeDef?.shortName || andeanIngredient?.name || 'Superalimento'}
                        cropEmoji={nodeDef?.biomeEmoji || '🌱'}
                        config={altitudeConfig}
                        onSuccess={handleMinigameSuccess}
                      />
                    )
                  ) : (
                    <>
                      {/* Step progress bar */}
                      <div className="flex items-center justify-between text-xs font-mono font-bold text-stone-400">
                        <span>Pregunta {currentQuestionIndex + 1} de 3</span>
                        <span className="text-amber-400">
                          Aciertos: {correctAnswersCount} / {currentQuestionIndex}
                        </span>
                      </div>

                  <div className="w-full h-2 bg-stone-900 rounded-full overflow-hidden border border-stone-800">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-300"
                      style={{
                        width: `${((currentQuestionIndex + (isAnswerSubmitted ? 1 : 0)) / 3) * 100}%`,
                      }}
                    />
                  </div>

                  {/* Question Prompt */}
                  <div className="p-4 rounded-2xl bg-[#15100c] border border-stone-800">
                    <p className="text-sm sm:text-base font-bold text-stone-100 leading-snug">
                      {currentQ.question}
                    </p>
                  </div>

                  {/* Multiple Choice Options */}
                  <div className="space-y-2">
                    {currentQ.options.map((option, optIdx) => {
                      const isSelected = selectedOptionIndex === optIdx;
                      const isCorrect = optIdx === currentQ.correctIndex;

                      let btnStyle =
                        'bg-stone-900/80 hover:bg-stone-800/90 border-stone-800 text-stone-200';

                      if (isAnswerSubmitted) {
                        if (isCorrect) {
                          btnStyle =
                            'bg-emerald-950/80 border-emerald-500 text-emerald-200 ring-2 ring-emerald-500/40';
                        } else if (isSelected) {
                          btnStyle =
                            'bg-rose-950/80 border-rose-500 text-rose-200 ring-2 ring-rose-500/40';
                        } else {
                          btnStyle = 'bg-stone-950/40 border-stone-900 text-stone-500 opacity-50';
                        }
                      } else if (isSelected) {
                        btnStyle =
                          'bg-amber-950/70 border-amber-500 text-amber-200 ring-2 ring-amber-500/40';
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={isAnswerSubmitted}
                          data-testid={`quiz-option-${optIdx}`}
                          onClick={() => handleSelectOption(optIdx)}
                          className={`w-full p-3 sm:p-3.5 rounded-xl text-left text-xs sm:text-sm font-sans transition-all duration-150 border flex items-start gap-2.5 cursor-pointer disabled:cursor-default ${btnStyle}`}
                        >
                          <span className="w-5 h-5 rounded-full bg-black/40 border border-stone-700/80 text-[11px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span className="flex-1 leading-snug">{option}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Epistemic Explanation when submitted */}
                  {isAnswerSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-3.5 rounded-2xl border text-xs leading-relaxed ${
                        isAnswerCorrect
                          ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                          : 'bg-rose-950/30 border-rose-500/40 text-rose-200'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 font-bold mb-1">
                        {isAnswerCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            <span>¡Respuesta Ancestral Correcta!</span>
                          </>
                        ) : (
                          <>
                            <HelpCircle className="w-4 h-4 text-rose-400" />
                            <span>Sabiduría Revelada:</span>
                          </>
                        )}
                      </div>
                      <p className="text-[11.5px] text-stone-300">
                        {currentQ.explanation}
                      </p>
                    </motion.div>
                  )}

                  {/* Submission and Next Buttons */}
                  <div className="pt-2">
                    {!isAnswerSubmitted ? (
                      <button
                        onClick={handleSubmitAnswer}
                        disabled={selectedOptionIndex === null}
                        className="w-full py-3 px-4 rounded-2xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:hover:bg-amber-500 text-stone-950 font-black font-sans text-sm shadow-md transition active:scale-98 cursor-pointer disabled:cursor-not-allowed"
                      >
                        Confirmar Respuesta
                      </button>
                    ) : (
                      <button
                        onClick={handleNextQuestion}
                        className={`w-full py-3 px-4 rounded-2xl font-bold font-sans text-sm shadow-md transition active:scale-98 cursor-pointer flex items-center justify-center gap-2 ${themeColors.btnPrimary}`}
                      >
                        <span>
                          {currentQuestionIndex < 2 ? 'Siguiente Pregunta' : 'Finalizar Desafío'}
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </>
              )}
            </>
          ) : (
            /* QUIZ SUMMARY / VICTORY CARD */
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="space-y-4 text-center py-2"
                >
                  <div className="w-16 h-16 mx-auto rounded-3xl bg-amber-500/20 border-2 border-amber-400/50 flex items-center justify-center text-3xl shadow-[0_0_25px_rgba(245,158,11,0.3)]">
                    {correctAnswersCount >= 2 ? '🏆' : '📜'}
                  </div>

                  <div>
                    <h3 className="text-lg font-black text-stone-100 font-display">
                      {correctAnswersCount >= 2
                        ? '¡Desafío del Guardián Conquistado!'
                        : 'Continúa Aprendiendo'}
                    </h3>
                    <p className="text-xs text-stone-400 mt-1">
                      Acertaste {correctAnswersCount} de 3 preguntas de sabiduría biocultural.
                    </p>
                  </div>

                  {correctAnswersCount >= 2 ? (
                    <>
                      <div className="p-4 rounded-2xl bg-[#141d16] border border-emerald-500/40 space-y-2 text-left">
                        <div className="flex items-center gap-1.5 text-emerald-300 font-bold text-xs">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span>Recompensas Desbloqueadas:</span>
                        </div>
                        <ul className="text-xs text-stone-300 space-y-1 pl-4 list-disc marker:text-emerald-400">
                          <li>
                            <strong className="text-white">+150 XP</strong> de Exploración Andina.
                          </li>
                          <li>
                            Superalimento <strong className="text-emerald-300">{nodeDef.shortName}</strong> desbloqueado en tu Alacena.
                          </li>
                          {rewardedRecipeInfo && (
                            <li>
                              Nueva receta ancestral guardada: <strong className="text-amber-300">{rewardedRecipeInfo.recipeTitle}</strong>.
                            </li>
                          )}
                          <li>Progreso guardado de forma permanente.</li>
                        </ul>
                      </div>

                      {/* Rewarded Doble Cosecha Andina Flow */}
                      <div className="pt-1">
                        {!hasClaimedDoubleHarvest ? (
                          <button
                            type="button"
                            onClick={handleTriggerDoubleHarvest}
                            disabled={isAdLoading}
                            className="w-full py-2.5 px-3.5 rounded-2xl bg-gradient-to-r from-amber-500/20 via-yellow-500/20 to-amber-500/20 hover:from-amber-500/30 hover:to-yellow-500/30 border-2 border-amber-400/60 text-amber-200 hover:text-amber-100 font-bold text-xs transition active:scale-98 flex items-center justify-center gap-2 cursor-pointer shadow-sm group disabled:opacity-50 disabled:cursor-wait"
                          >
                            <Sparkles className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform" />
                            <span>
                              {isAdLoading
                                ? 'Cargando patrocinio ancestral...'
                                : '¡Doble Cosecha Andina! 🌾✨ (Ver anuncio para duplicar a 400g)'}
                            </span>
                          </button>
                        ) : (
                          <div className="p-2.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/50 text-emerald-300 font-bold text-xs flex items-center justify-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>¡Doble Cosecha Andina concedida! (400g en tu Alacena)</span>
                          </div>
                        )}
                      </div>
                    </>
                  ) : (
                    <div className="p-3.5 rounded-2xl bg-amber-950/30 border border-amber-500/30 text-xs text-amber-200">
                      Necesitas al menos 2 aciertos para conquistar el nodo. ¡Puedes intentarlo nuevamente las veces que desees!
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row items-center gap-2 pt-2">
                    {correctAnswersCount >= 2 ? (
                      <>
                        {rewardedRecipeInfo && onNavigateToKitchen && (
                          <button
                            onClick={() => {
                              onClose();
                              onNavigateToKitchen(rewardedRecipeInfo.recipeId);
                            }}
                            className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-stone-950 font-black text-xs sm:text-sm transition active:scale-98 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                          >
                            <ChefHat className="w-4 h-4" />
                            <span>Cocinar {rewardedRecipeInfo.recipeTitle}</span>
                          </button>
                        )}
                        {onNavigateToPantry && ingredientId && (
                          <button
                            onClick={() => {
                              onClose();
                              onNavigateToPantry(ingredientId);
                            }}
                            className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-emerald-700 to-teal-700 hover:from-emerald-600 hover:to-teal-600 text-white font-bold text-xs sm:text-sm transition active:scale-98 shadow-md flex items-center justify-center gap-2 cursor-pointer border border-emerald-500/40"
                          >
                            <Layers className="w-4 h-4 text-emerald-300" />
                            <span>Ver en Alacena Virtual</span>
                          </button>
                        )}
                        <button
                          onClick={onClose}
                          className="w-full py-3 px-4 rounded-2xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-bold text-xs sm:text-sm transition active:scale-98 cursor-pointer"
                        >
                          Continuar Exploración
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={resetQuizState}
                        className="w-full py-3 px-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs sm:text-sm transition active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <RefreshCw className="w-4 h-4" />
                        <span>Reintentar Desafío</span>
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default NodeDiscoveryModal;
