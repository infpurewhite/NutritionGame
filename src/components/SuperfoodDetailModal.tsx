import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Sparkles,
  Mountain,
  Zap,
  Lock,
  Unlock,
  Scale,
  Trash2,
  RotateCcw,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  Award,
  BookOpen,
  ArrowLeft,
  Flame,
  Star,
  Utensils,
  BookmarkCheck,
  Bookmark,
  ExternalLink,
  GraduationCap,
  FlaskConical,
  Activity,
  Copy,
  Check,
  Layers,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { AndeanIngredient, AndeanBenefitCategory, AcademicSource } from '../types/nutrition';
import { ANDEAN_BENEFIT_FILTERS, BENEFIT_TO_GOAL_MAP } from '../data/andeanIngredients';
import { SUPERFOOD_ACADEMIC_DATA } from '../data/superfoodAcademicSources';
import { useNutritionGame } from '../context/NutritionGameContext';
import { getQuizForIngredient } from '../data/superfoodQuizzes';
import {
  EcologicalWorldBadge,
  EcologicalWorldIcon,
  getEcologicalWorld,
  ECOLOGICAL_WORLDS_DATA,
} from './icons/EcologicalWorldIcons';
import { ProgressiveNutritionalDisclosure } from './ProgressiveNutritionalDisclosure';
import { retroAudio } from '../utils/retroAudio';
import { haptics } from '../utils/haptics';

export interface SuperfoodDetailModalProps {
  ingredient: AndeanIngredient | null;
  isOpen: boolean;
  onClose: () => void;
  onSelectForCooking?: ((ingredientId: string) => void) | undefined;
  onNavigateToPantry?: ((ingredientId: string) => void) | undefined;
  startInQuizMode?: boolean | undefined;
  activeBenefitFilter?: string | undefined;
  onSelectBenefitFilter?: ((benefitId: string) => void) | undefined;
}

export const SuperfoodDetailModal: React.FC<SuperfoodDetailModalProps> = ({
  ingredient,
  isOpen,
  onClose,
  onSelectForCooking,
  onNavigateToPantry,
  startInQuizMode = false,
  activeBenefitFilter = 'todos',
  onSelectBenefitFilter,
}) => {
  const {
    state,
    activeGoalDef,
    unlockIngredient,
    addXP,
    modifyPantryStock,
    setPantryStock,
    clearPantryStock,
    isSuperfoodOffline,
    toggleOfflineSuperfood,
  } = useNutritionGame();

  // Top-level tabs: 'beneficios' | 'trivia' | 'cocina'
  const [mainTab, setMainTab] = useState<'beneficios' | 'trivia' | 'cocina'>('beneficios');

  // Internal layer navigation inside Beneficios:
  // Layer 2: Beneficios con mayor detalle
  // Layer 3: Información Nutricional (Perfil Nutricional)
  // Layer 4: Información Científica
  // Layer 5: Fuentes Académicas (Título del artículo más link)
  const [currentLayer, setCurrentLayer] = useState<2 | 3 | 4 | 5>(2);

  // Citation copied feedback state
  const [copiedDoi, setCopiedDoi] = useState<string | null>(null);

  // Quiz state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [hasSubmittedAnswer, setHasSubmittedAnswer] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizRound, setQuizRound] = useState(0);
  const [comboStreak, setComboStreak] = useState(0);
  const [wisdomStars, setWisdomStars] = useState(0);

  // Sync mode and layers when modal opens or ingredient changes
  useEffect(() => {
    if (isOpen) {
      if (startInQuizMode) {
        setMainTab('trivia');
      } else {
        setMainTab('beneficios');
        setCurrentLayer(2);
      }
      setCurrentQuestionIndex(0);
      setSelectedOptionIndex(null);
      setHasSubmittedAnswer(false);
      setQuizFinished(false);
      setComboStreak(0);
      setWisdomStars(0);
      setCopiedDoi(null);
    }
  }, [isOpen, ingredient?.id, startInQuizMode]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent background body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Determine if benefit filter is active
  const isBenefitFilterActive = Boolean(
    activeBenefitFilter &&
    activeBenefitFilter !== 'todos' &&
    activeBenefitFilter in BENEFIT_TO_GOAL_MAP
  );

  // When benefit filter is active, score is strictly aligned with the indicated benefit!
  const effectiveGoal = isBenefitFilterActive
    ? BENEFIT_TO_GOAL_MAP[activeBenefitFilter as AndeanBenefitCategory]
    : state.activeGoal;

  const activeBenefitDef = useMemo(() => {
    if (!isBenefitFilterActive) return null;
    return ANDEAN_BENEFIT_FILTERS.find((b) => b.id === activeBenefitFilter) || null;
  }, [isBenefitFilterActive, activeBenefitFilter]);

  const quizData = useMemo(() => {
    if (!ingredient) return null;
    return getQuizForIngredient(ingredient.id, ingredient.name);
  }, [ingredient, quizRound]);

  // Retrieve academic sources and scientific data
  const academicData = useMemo(() => {
    if (!ingredient) return null;
    return SUPERFOOD_ACADEMIC_DATA[ingredient.id] || {
      scientificValidation: ingredient.scientificValidation || {
        summary: `Estudios de caracterización bioquímica en ${ingredient.name} (${ingredient.scientificName}) avalan su alto valor biológico y densidad de micronutrientes esenciales.`,
        laboratoryEvidence: 'Evaluaciones cromatográficas confirman la estabilidad de sus fitoquímicos y macronutrientes.',
        metabolicPathway: 'Modulación de la captación de glucosa celular y soporte mitocondrial.',
        altitudeBiomarker: 'Optimización del equilibrio electrolítico y resistencia celular.',
      },
      academicSources: ingredient.academicSources || [],
    };
  }, [ingredient]);

  if (!isOpen || !ingredient) {
    return null;
  }

  const isUnlocked = state.unlockedIngredients.includes(ingredient.id);
  const currentStock = state.pantryStock[ingredient.id] || 0;
  const analysis = ingredient.goalAnalyses[effectiveGoal];

  // Quiz helper logic
  const currentQuestion = quizData?.questions[currentQuestionIndex];
  const isAnswerCorrect =
    selectedOptionIndex !== null && currentQuestion
      ? selectedOptionIndex === currentQuestion.correctIndex
      : false;

  const handleSelectOption = (idx: number) => {
    if (hasSubmittedAnswer && isAnswerCorrect) return;
    setSelectedOptionIndex(idx);
    setHasSubmittedAnswer(true);

    const isCorrect = idx === currentQuestion?.correctIndex;
    if (isCorrect) {
      setComboStreak((prev) => prev + 1);
      setWisdomStars((prev) => Math.min(3, prev + 1));
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.65 },
          colors: ['#10b981', '#f59e0b', '#38bdf8', '#fbbf24'],
        });
      } catch {
        // ignore
      }
    } else {
      setComboStreak(0);
    }
  };

  const handleNextQuestion = () => {
    if (!quizData) return;

    if (currentQuestionIndex < quizData.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOptionIndex(null);
      setHasSubmittedAnswer(false);
    } else {
      setQuizFinished(true);
      try {
        confetti({
          particleCount: 140,
          spread: 90,
          origin: { y: 0.55 },
          colors: ['#f59e0b', '#10b981', '#f43f5e', '#38bdf8'],
        });
      } catch {
        // ignore
      }

      if (!isUnlocked) {
        unlockIngredient(ingredient.id);
        modifyPantryStock(ingredient.id, 200);
        addXP(150, `¡Desafío vivencial de ${ingredient.name} completado! Sabiduría práctica para tu día a día.`);
        try {
          const cleared: string[] = JSON.parse(localStorage.getItem('nutriandina_cleared_nodes') || '[]');
          if (!cleared.includes(ingredient.id)) {
            cleared.push(ingredient.id);
            localStorage.setItem('nutriandina_cleared_nodes', JSON.stringify(cleared));
          }
        } catch {}
      } else {
        addXP(50, `¡Repaso vivencial de ${ingredient.name} completado!`);
      }
    }
  };

  const handleStartUnlockQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOptionIndex(null);
    setHasSubmittedAnswer(false);
    setQuizFinished(false);
    setComboStreak(0);
    setWisdomStars(0);
    setQuizRound((prev) => prev + 1);
    setMainTab('trivia');
  };

  const handleCopyCitation = (source: AcademicSource) => {
    const citationText = `${source.authors} (${source.year}). ${source.title}. ${source.journal}. ${source.doiOrUrl}`;
    navigator.clipboard.writeText(citationText);
    haptics.trigger('success');
    setCopiedDoi(source.doiOrUrl);
    setTimeout(() => {
      setCopiedDoi(null);
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && ingredient && (
        <motion.div
          id="superfood-detail-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto bg-black/85 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
            id="superfood-detail-modal-card"
            layoutId={`superfood-card-${ingredient.id}`}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{
              type: 'spring',
              stiffness: 380,
              damping: 30,
              mass: 0.8,
            }}
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl bg-[#161210] border border-[#382b23] shadow-2xl p-5 sm:p-7 text-left space-y-4 my-auto scroll-smooth custom-scrollbar"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-superfood-title"
          >
            {/* Top Aguayo Ribbon Decor */}
            <span className="absolute top-0 left-0 right-0 h-1.5 aguayo-ribbon rounded-t-3xl" />

            {/* Top Header Bar */}
            <div className="flex items-center justify-between gap-3 pt-1 border-b border-stone-800/80 pb-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-2xl p-1.5 rounded-xl bg-[#1a1410] border border-[#33261e] shrink-0">
                  {ingredient.imageEmoji}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 id="modal-superfood-title" className="text-base sm:text-xl font-black text-stone-100 font-serif break-words whitespace-normal leading-tight">
                      {ingredient.name}
                    </h2>
                    {isUnlocked ? (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 shrink-0 hidden sm:flex items-center gap-1">
                        <Unlock className="w-3 h-3" /> Desbloqueado
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-950/80 border border-amber-600/40 text-amber-300 shrink-0 hidden sm:flex items-center gap-1">
                        <Lock className="w-3 h-3" /> Bloqueado
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-rose-300 font-mono italic break-words whitespace-normal mt-0.5">
                    {ingredient.scientificName}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {onNavigateToPantry && (
                  <button
                    type="button"
                    onClick={() => {
                      haptics.trigger('selection');
                      onClose();
                      onNavigateToPantry(ingredient.id);
                    }}
                    className="px-2.5 py-1.5 rounded-xl text-xs font-bold border border-amber-500/40 bg-[#1e1713] hover:bg-[#28201a] text-amber-300 hover:text-amber-200 transition flex items-center gap-1.5 cursor-pointer shadow-xs min-h-[44px]"
                    title="Ver este superalimento y su inventario en la Alacena Virtual"
                  >
                    <Layers className="w-3.5 h-3.5 text-amber-400" />
                    <span className="hidden sm:inline">Alacena</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => toggleOfflineSuperfood(ingredient.id)}
                  className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 cursor-pointer min-h-[44px] ${
                    isSuperfoodOffline(ingredient.id)
                      ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                      : 'bg-stone-900 border-stone-700 text-stone-300 hover:border-amber-500/50'
                  }`}
                  title={
                    isSuperfoodOffline(ingredient.id)
                      ? 'Guardado para acceso offline sin internet'
                      : 'Guardar para acceso offline'
                  }
                >
                  {isSuperfoodOffline(ingredient.id) ? (
                    <>
                      <BookmarkCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="hidden sm:inline">Offline</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="w-3.5 h-3.5 text-stone-400" />
                      <span className="hidden sm:inline">Guardar</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  id="modal-close-button"
                  onClick={() => {
                    haptics.trigger('light');
                    onClose();
                  }}
                  aria-label="Cerrar ventana emergente"
                  className="p-1.5 rounded-xl bg-stone-900/90 border border-stone-700/80 text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Main Tabs Navigation Bar: Beneficios con mayor detalle, Trivia, Cocina */}
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[#120f0d] border border-[#2a221c]">
              <button
                type="button"
                id="tab-btn-beneficios"
                onClick={() => {
                  haptics.trigger('selection');
                  setMainTab('beneficios');
                }}
                className={`py-2 px-2 sm:px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer min-h-[44px] ${
                  mainTab === 'beneficios'
                    ? 'bg-amber-600/25 text-amber-300 border border-amber-500/40 shadow-sm'
                    : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/40'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="truncate">Beneficios</span>
              </button>

              <button
                type="button"
                id="tab-btn-trivia"
                onClick={() => {
                  haptics.trigger('selection');
                  setMainTab('trivia');
                }}
                className={`py-2 px-2 sm:px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer min-h-[44px] ${
                  mainTab === 'trivia'
                    ? 'bg-amber-600/25 text-amber-300 border border-amber-500/40 shadow-sm'
                    : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/40'
                }`}
              >
                <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="truncate">Trivia</span>
              </button>

              <button
                type="button"
                id="tab-btn-cocina"
                onClick={() => {
                  haptics.trigger('selection');
                  setMainTab('cocina');
                }}
                className={`py-2 px-2 sm:px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer min-h-[44px] ${
                  mainTab === 'cocina'
                    ? 'bg-amber-600/25 text-amber-300 border border-amber-500/40 shadow-sm'
                    : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/40'
                }`}
              >
                <Utensils className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="truncate">Cocina</span>
              </button>
            </div>

            {/* ========================================================================= */}
            {/* INTERACTIVE STEPPER / BREADCRUMB (Visible in Beneficios tab)              */}
            {/* ========================================================================= */}
            {mainTab === 'beneficios' && (
              <div className="rounded-2xl bg-stone-950/80 border border-stone-800/90 p-3 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-amber-300 flex items-center gap-1.5 uppercase tracking-wider">
                    <Layers className="w-3.5 h-3.5 text-amber-400" />
                    Ruta de Aprendizaje & Fuentes:
                  </span>
                  <span className="font-mono text-stone-400 bg-stone-900 px-2 py-0.5 rounded border border-stone-800 text-[10px]">
                    Nivel {currentLayer} de 5
                  </span>
                </div>

                {/* The 5 Levels Breadcrumbs */}
                <div className="flex items-center gap-1 overflow-x-auto pb-1 text-[10.5px] scrollbar-none">
                  {/* Nivel 1: Alacena */}
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-2 py-1 rounded-lg font-medium text-stone-400 hover:text-stone-200 bg-stone-900/90 border border-stone-800 shrink-0 flex items-center gap-1 transition hover:border-stone-600"
                    title="Nivel 1: Lista de Alacena (Clic para regresar)"
                  >
                    <span>1. Alacena</span>
                  </button>

                  <ChevronRight className="w-3 h-3 text-stone-600 shrink-0" />

                  {/* Nivel 2: Beneficios con mayor detalle */}
                  <button
                    type="button"
                    onClick={() => setCurrentLayer(2)}
                    className={`px-2 py-1 rounded-lg font-bold shrink-0 transition flex items-center gap-1 ${
                      currentLayer === 2
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-sm'
                        : 'text-stone-400 hover:text-stone-200 bg-stone-900/60 border border-stone-800/80'
                    }`}
                    title="Nivel 2: Beneficios con Mayor Detalle"
                  >
                    <span>2. Beneficios</span>
                  </button>

                  <ChevronRight className="w-3 h-3 text-stone-600 shrink-0" />

                  {/* Nivel 3: Información Nutricional */}
                  <button
                    type="button"
                    onClick={() => setCurrentLayer(3)}
                    className={`px-2 py-1 rounded-lg font-bold shrink-0 transition flex items-center gap-1 ${
                      currentLayer === 3
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow-sm'
                        : 'text-stone-400 hover:text-stone-200 bg-stone-900/60 border border-stone-800/80'
                    }`}
                    title="Nivel 3: Información Nutricional Completa"
                  >
                    <span>3. Nutrición</span>
                  </button>

                  <ChevronRight className="w-3 h-3 text-stone-600 shrink-0" />

                  {/* Nivel 4: Información Científica */}
                  <button
                    type="button"
                    onClick={() => setCurrentLayer(4)}
                    className={`px-2 py-1 rounded-lg font-bold shrink-0 transition flex items-center gap-1 ${
                      currentLayer === 4
                        ? 'bg-sky-500/20 text-sky-300 border border-sky-500/50 shadow-sm'
                        : 'text-stone-400 hover:text-stone-200 bg-stone-900/60 border border-stone-800/80'
                    }`}
                    title="Nivel 4: Información Científica y Bioquímica"
                  >
                    <span>4. Info Científica</span>
                  </button>

                  <ChevronRight className="w-3 h-3 text-stone-600 shrink-0" />

                  {/* Nivel 5: Fuentes Académicas */}
                  <button
                    type="button"
                    onClick={() => setCurrentLayer(5)}
                    className={`px-2 py-1 rounded-lg font-bold shrink-0 transition flex items-center gap-1 ${
                      currentLayer === 5
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/50 shadow-sm'
                        : 'text-stone-400 hover:text-stone-200 bg-stone-900/60 border border-stone-800/80'
                    }`}
                    title="Nivel 5: Fuentes Académicas (Título del artículo y enlace)"
                  >
                    <GraduationCap className="w-3 h-3 text-rose-400" />
                    <span>5. Fuentes Académicas</span>
                  </button>
                </div>
              </div>
            )}

            {/* ========================================================================= */}
            {/* CONTENT AREA BASED ON ACTIVE TAB & ACTIVE LAYER                          */}
            {/* ========================================================================= */}
            <AnimatePresence mode="wait">
              {/* TAB 1: BENEFICIOS (CON NIVELES 2, 3, 4, 5) */}
              {mainTab === 'beneficios' && (
                <motion.div
                  key={`layer-${currentLayer}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-4"
                >
                  {/* --------------------------------------------------------------------- */}
                  {/* NIVEL 2: BENEFICIOS CON MAYOR DETALLE                                 */}
                  {/* --------------------------------------------------------------------- */}
                  {currentLayer === 2 && (
                    <div className="space-y-4">
                      {/* Image Hero with Pure White Background */}
                      <motion.div
                        layoutId={`superfood-img-container-${ingredient.id}`}
                        className="relative w-full h-48 sm:h-56 rounded-2xl overflow-hidden border border-stone-300/40 shadow-xl bg-white flex items-center justify-center p-3 group"
                      >
                        <motion.img
                          layoutId={`superfood-img-${ingredient.id}`}
                          src={ingredient.imageUrl}
                          alt={ingredient.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105 drop-shadow-sm"
                        />

                        {/* Ecological World Floating Badge with Stylized SVG Icon */}
                        <div className="absolute top-3 left-3 z-10">
                          <EcologicalWorldBadge
                            world={getEcologicalWorld(ingredient)}
                            size="md"
                            showAltitude={true}
                            showNativeName={false}
                            className="shadow-xl backdrop-blur-md"
                          />
                        </div>

                        {/* Region & Altitude Tag Badge Overlay */}
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-xs">
                          <span className="px-2.5 py-1 rounded-lg bg-stone-950/90 backdrop-blur-md border border-stone-800 text-stone-200 font-medium truncate shadow-md">
                            📍 {ingredient.regionBolivia}
                          </span>
                          <span className="px-2.5 py-1 rounded-lg bg-amber-950/95 backdrop-blur-md border border-amber-600/50 text-amber-300 font-bold shrink-0 shadow-md">
                            ⛰️ {ingredient.altitudeRange}
                          </span>
                        </div>
                      </motion.div>

                      {/* Ecological World Biocultural Card with Custom Stylized SVG Icon */}
                      {(() => {
                        const worldId = getEcologicalWorld(ingredient);
                        const worldInfo = ECOLOGICAL_WORLDS_DATA[worldId];
                        return (
                          <div className={`p-3.5 rounded-2xl border ${worldInfo.palette.border} ${worldInfo.palette.badgeBg} flex items-start gap-3 shadow-md`}>
                            <EcologicalWorldIcon world={worldId} size={42} glow={true} className="shrink-0 mt-0.5" />
                            <div className="space-y-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className={`text-xs font-black uppercase tracking-wider ${worldInfo.palette.text}`}>
                                  {worldInfo.name}
                                </span>
                                <span className="text-[10px] font-mono text-stone-400">
                                  ({worldInfo.altitudeRange})
                                </span>
                              </div>
                              <div className="text-[11px] font-semibold text-stone-300">
                                {worldInfo.climateTitle}
                              </div>
                              <p className="text-[11px] text-stone-400 leading-relaxed">
                                {worldInfo.description}
                              </p>
                            </div>
                          </div>
                        );
                      })()}

                      {/* Brief description & Origin Lore */}
                      <div className="p-3.5 rounded-2xl bg-stone-950/60 border border-stone-800 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                            Breve Descripción del Ítem
                          </span>
                          {ingredient.isEndemicBolivia && (
                            <span className="px-2 py-0.5 rounded-full bg-rose-950/80 border border-rose-500/40 text-amber-300 text-[10px] font-bold">
                              🇧🇴 Autóctono de Bolivia
                            </span>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
                          {ingredient.description}
                        </p>
                        {ingredient.quechuaAymaraName && (
                          <p className="text-xs text-stone-400 italic">
                            Nombre originario: <strong className="text-stone-300">{ingredient.quechuaAymaraName}</strong>
                          </p>
                        )}
                      </div>

                      {/* Progressive Disclosure Russian Doll Nutritional Profile (Nivel 1 -> Nivel 2 -> Nivel 3) */}
                      <ProgressiveNutritionalDisclosure
                        ingredient={ingredient}
                        onOpenAcademicSources={() => setCurrentLayer(5)}
                      />

                      {/* Specific Categorized Benefits Section */}
                      <div className="p-3.5 rounded-2xl bg-[#1c1613] border border-[#33261e] space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-stone-300 uppercase tracking-wider flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                            Beneficios Específicos Comprobados:
                          </span>
                          {isBenefitFilterActive && activeBenefitDef && (
                            <span className="text-[10px] text-amber-300 font-semibold bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 rounded-full">
                              Filtro: {activeBenefitDef.shortTitle}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {ingredient.specificBenefits?.map((benId) => {
                            const benDef = ANDEAN_BENEFIT_FILTERS.find((b) => b.id === benId);
                            if (!benDef) return null;
                            const isThisActive = activeBenefitFilter === benId;
                            return (
                              <button
                                key={benId}
                                type="button"
                                onClick={() => {
                                  if (onSelectBenefitFilter) {
                                    onSelectBenefitFilter(isThisActive ? 'todos' : benId);
                                  }
                                }}
                                className={`text-xs px-2.5 py-1 rounded-lg border font-medium flex items-center gap-1.5 transition ${
                                  onSelectBenefitFilter ? 'cursor-pointer' : 'cursor-default'
                                } ${
                                  isThisActive
                                    ? `${benDef.bgClass} ${benDef.borderClass} ${benDef.textClass} font-bold ring-2 ring-amber-400/50 shadow-sm`
                                    : `${benDef.bgClass} ${benDef.borderClass} ${benDef.textClass} ${onSelectBenefitFilter ? 'hover:opacity-100 opacity-80' : ''}`
                                }`}
                              >
                                <span>{benDef.badgeLabel}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Dynamic Health Analysis for Current Active Goal or Filtered Benefit */}
                      <div className="rounded-2xl bg-gradient-to-br from-rose-950/30 via-[#1c1714] to-amber-950/30 border border-rose-500/40 p-4 space-y-3 relative overflow-hidden">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                            <Zap className="w-4 h-4 text-amber-400" />
                            <span>
                              Impacto en: {isBenefitFilterActive && activeBenefitDef ? activeBenefitDef.title : activeGoalDef.shortTitle}
                            </span>
                          </div>
                          <span className="text-xs font-black text-amber-300 bg-gradient-to-r from-rose-950/90 to-amber-950/90 px-2.5 py-0.5 rounded-md border border-rose-500/40 shadow-sm">
                            Puntuación: {analysis.score} / 100
                          </span>
                        </div>

                        <h4 className="text-sm font-bold text-stone-100">
                          {analysis.headline}
                        </h4>

                        <div className="text-xs text-stone-300 leading-relaxed bg-[#14110f] p-3 rounded-xl border border-[#2a221d]">
                          <strong className="text-stone-200 block mb-1">Mecanismo Biológico en Hipoxia / Altura:</strong>
                          {analysis.scientificMechanism}
                        </div>

                        <div className="text-xs text-amber-200/90 leading-relaxed bg-gradient-to-r from-rose-950/30 to-amber-950/20 p-3 rounded-xl border border-amber-900/30">
                          <strong className="text-amber-300 block mb-1">Relevancia Genética Andina (EPAS1 / HIF):</strong>
                          {analysis.geneticRelevance}
                        </div>
                      </div>

                      {/* Direct Step Navigation Shortcuts */}
                      <div className="p-3 rounded-2xl bg-stone-950/80 border border-stone-800 flex items-center justify-between gap-3">
                        <div className="space-y-0.5">
                          <span className="text-xs font-bold text-stone-300 flex items-center gap-1.5">
                            <Layers className="w-3.5 h-3.5 text-amber-400" />
                            Vistas Académicas Adicionales
                          </span>
                          <p className="text-[11px] text-stone-400">
                            Explora tablas independientes de laboratorio o el compendio de literatura indexada.
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            id="advance-to-layer-4"
                            onClick={() => setCurrentLayer(4)}
                            className="px-3 py-1.5 rounded-xl bg-sky-950 hover:bg-sky-900 border border-sky-600/40 text-sky-300 text-xs font-bold transition flex items-center gap-1 shadow-sm cursor-pointer"
                          >
                            <span>Laboratorio</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            id="advance-to-layer-5"
                            onClick={() => setCurrentLayer(5)}
                            className="px-3 py-1.5 rounded-xl bg-rose-950 hover:bg-rose-900 border border-rose-600/40 text-rose-300 text-xs font-bold transition flex items-center gap-1 shadow-sm cursor-pointer"
                          >
                            <GraduationCap className="w-3.5 h-3.5" />
                            <span>Fuentes</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* --------------------------------------------------------------------- */}
                  {/* NIVEL 3: INFORMACIÓN NUTRICIONAL COMPLETA (PERFIL NUTRICIONAL)        */}
                  {/* --------------------------------------------------------------------- */}
                  {currentLayer === 3 && (
                    <div className="space-y-4">
                      {/* Layer Nav Bar */}
                      <div className="flex items-center justify-between bg-stone-950 p-2.5 rounded-xl border border-stone-800">
                        <button
                          type="button"
                          onClick={() => setCurrentLayer(2)}
                          className="text-xs font-semibold text-stone-400 hover:text-amber-300 flex items-center gap-1 transition cursor-pointer"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>Volver a Beneficios (Nivel 2)</span>
                        </button>
                        <span className="text-xs font-bold text-emerald-300 flex items-center gap-1">
                          <Activity className="w-3.5 h-3.5 text-emerald-400" />
                          Perfil Nutricional Completo
                        </span>
                      </div>

                      {/* Progressive Nutritional Disclosure (Nivel 1 -> Nivel 2 -> Nivel 3) */}
                      <ProgressiveNutritionalDisclosure
                        ingredient={ingredient}
                        onOpenAcademicSources={() => setCurrentLayer(5)}
                      />

                      {/* CTA to Step to Layer 4: Información Científica */}
                      <div className="p-3 rounded-2xl bg-gradient-to-r from-sky-950/40 to-stone-900 border border-sky-500/40 flex items-center justify-between gap-3">
                        <div className="space-y-0.5">
                          <span className="text-xs font-black text-sky-300 flex items-center gap-1.5">
                            <FlaskConical className="w-3.5 h-3.5 text-sky-400" />
                            Nivel 4: Información Científica
                          </span>
                          <p className="text-[11px] text-stone-300">
                            Bioquímica de laboratorio, vías moleculares y biomarcadores de altura.
                          </p>
                        </div>
                        <button
                          type="button"
                          id="advance-to-layer-4"
                          onClick={() => setCurrentLayer(4)}
                          className="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold transition flex items-center gap-1 shrink-0 shadow-md cursor-pointer active:scale-95"
                        >
                          <span>Ver Info Científica</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* --------------------------------------------------------------------- */}
                  {/* NIVEL 4: INFORMACIÓN CIENTÍFICA (BIOQUÍMICA Y LABORATORIO)            */}
                  {/* --------------------------------------------------------------------- */}
                  {currentLayer === 4 && (
                    <div className="space-y-4">
                      {/* Layer Nav Bar */}
                      <div className="flex items-center justify-between bg-stone-950 p-2.5 rounded-xl border border-stone-800">
                        <button
                          type="button"
                          onClick={() => setCurrentLayer(3)}
                          className="text-xs font-semibold text-stone-400 hover:text-amber-300 flex items-center gap-1 transition cursor-pointer"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>Volver a Nutrición (Nivel 3)</span>
                        </button>
                        <span className="text-xs font-bold text-sky-300 flex items-center gap-1">
                          <FlaskConical className="w-3.5 h-3.5 text-sky-400" />
                          Bioquímica & Laboratorio
                        </span>
                      </div>

                      {/* Scientific Biochemical Summary */}
                      <div className="p-3.5 rounded-2xl bg-gradient-to-br from-sky-950/30 to-[#14110f] border border-sky-600/30 space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="p-1 rounded-lg bg-sky-500/20 text-sky-400">
                            <Sparkles className="w-4 h-4" />
                          </div>
                          <span className="text-xs font-bold text-sky-300 uppercase tracking-wider">
                            Resumen Bioquímico de Adaptación Andina
                          </span>
                        </div>
                        <p className="text-xs text-stone-200 leading-relaxed">
                          {academicData?.scientificValidation.summary}
                        </p>
                      </div>

                      {/* Laboratory Evidence & Analytical Methods */}
                      <div className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800 space-y-2">
                        <span className="text-xs font-bold text-stone-300 uppercase tracking-wider block">
                          🔬 Evidencia Experimental de Laboratorio
                        </span>
                        <div className="text-xs text-stone-300 leading-relaxed bg-[#14110f] p-3 rounded-xl border border-[#2a221d]">
                          {academicData?.scientificValidation.laboratoryEvidence}
                        </div>
                      </div>

                      {/* Cellular Pathway & Altitude Biomarkers */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-1.5">
                          <strong className="text-amber-300 block flex items-center gap-1">
                            <Zap className="w-3.5 h-3.5 text-amber-400" />
                            Vía Metabólica Celular:
                          </strong>
                          <p className="text-stone-300 text-[11px] leading-relaxed">
                            {academicData?.scientificValidation.metabolicPathway}
                          </p>
                        </div>

                        <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-1.5">
                          <strong className="text-emerald-300 block flex items-center gap-1">
                            <Mountain className="w-3.5 h-3.5 text-emerald-400" />
                            Biomarcador de Altura:
                          </strong>
                          <p className="text-stone-300 text-[11px] leading-relaxed">
                            {academicData?.scientificValidation.altitudeBiomarker}
                          </p>
                        </div>
                      </div>

                      {/* CTA to Step to Layer 5: Fuentes Académicas */}
                      <div className="p-3.5 rounded-2xl bg-gradient-to-r from-rose-950/40 via-amber-950/30 to-stone-900 border border-rose-500/40 flex items-center justify-between gap-3">
                        <div className="space-y-0.5">
                          <span className="text-xs font-black text-rose-300 flex items-center gap-1.5">
                            <GraduationCap className="w-4 h-4 text-rose-400" />
                            Nivel 5: Fuentes Académicas (Artículos Científicos)
                          </span>
                          <p className="text-[11px] text-stone-300">
                            Publicaciones revisadas por pares, títulos formales y enlaces DOI / PubMed oficiales.
                          </p>
                        </div>
                        <button
                          type="button"
                          id="advance-to-layer-5"
                          onClick={() => setCurrentLayer(5)}
                          className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white text-xs font-bold transition flex items-center gap-1 shrink-0 shadow-md cursor-pointer active:scale-95"
                        >
                          <span>Ver Fuentes</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* --------------------------------------------------------------------- */}
                  {/* NIVEL 5: FUENTES ACADÉMICAS (TÍTULO DEL ARTÍCULO MÁS LINK)            */}
                  {/* --------------------------------------------------------------------- */}
                  {currentLayer === 5 && (
                    <div className="space-y-4">
                      {/* Layer Nav Bar */}
                      <div className="flex items-center justify-between bg-stone-950 p-2.5 rounded-xl border border-stone-800">
                        <button
                          type="button"
                          onClick={() => setCurrentLayer(4)}
                          className="text-xs font-semibold text-stone-400 hover:text-amber-300 flex items-center gap-1 transition cursor-pointer"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>Volver a Info Científica (Nivel 4)</span>
                        </button>
                        <span className="text-xs font-bold text-rose-300 flex items-center gap-1">
                          <GraduationCap className="w-3.5 h-3.5 text-rose-400" />
                          Nivel 5: Fuentes Académicas
                        </span>
                      </div>

                      {/* Header Context Banner */}
                      <div className="p-3.5 rounded-2xl bg-gradient-to-r from-rose-950/40 to-stone-950 border border-rose-600/40 space-y-1">
                        <h4 className="text-xs font-bold text-rose-200 uppercase tracking-wider flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5 text-rose-400" />
                          Evidencia Académica Indexada: {ingredient.name}
                        </h4>
                        <p className="text-xs text-stone-300 leading-relaxed">
                          La información nutricional y los mecanismos biológicos presentados en NutriAndina están fundamentados en investigaciones científicas publicadas en revistas internacionales revisadas por pares (Peer-Reviewed).
                        </p>
                      </div>

                      {/* Academic Articles List */}
                      <div className="space-y-3">
                        {academicData?.academicSources.map((source, sIdx) => {
                          const isCopied = copiedDoi === source.doiOrUrl;
                          return (
                            <div
                              key={sIdx}
                              className="rounded-2xl bg-stone-950 border border-stone-800/90 p-4 space-y-2.5 hover:border-amber-500/40 transition-colors shadow-md"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-rose-500/10 text-rose-300 border border-rose-500/30">
                                  Artículo #{sIdx + 1} • {source.year}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleCopyCitation(source)}
                                  className="text-[11px] text-stone-400 hover:text-amber-300 transition flex items-center gap-1 cursor-pointer"
                                  title="Copiar referencia al portapapeles"
                                >
                                  {isCopied ? (
                                    <>
                                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                                      <span className="text-emerald-400 font-bold">¡Copiado!</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3.5 h-3.5" />
                                      <span>Copiar Cita</span>
                                    </>
                                  )}
                                </button>
                              </div>

                              {/* Formal Article Title */}
                              <h5 className="text-sm font-bold text-stone-100 leading-snug">
                                {source.title}
                              </h5>

                              {/* Authors & Journal */}
                              <div className="text-xs text-stone-400 space-y-0.5">
                                <p className="italic text-stone-300">
                                  {source.authors}
                                </p>
                                <p className="font-semibold text-amber-300/90">
                                  {source.journal} ({source.year})
                                </p>
                              </div>

                              {/* Key Finding Box */}
                              <div className="text-xs text-stone-300 leading-relaxed bg-[#130f0d] p-3 rounded-xl border border-stone-800/80">
                                <strong className="text-amber-400 block mb-1">Hallazgo Clave del Estudio:</strong>
                                "{source.keyFinding}"
                              </div>

                              {/* Clickable Academic Link / DOI Button */}
                              <div className="pt-1 flex items-center justify-between flex-wrap gap-2">
                                <a
                                  href={source.doiOrUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 hover:border-amber-400 text-amber-300 hover:text-amber-200 text-xs font-bold transition shadow-sm"
                                >
                                  <span>Abrir Publicación Oficial (DOI / Link)</span>
                                  <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
                                </a>

                                <span className="text-[10px] text-stone-500 font-mono truncate max-w-[200px]">
                                  {source.doiOrUrl}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Return to any Layer */}
                      <div className="pt-2 border-t border-stone-800 flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setCurrentLayer(2)}
                          className="text-xs text-stone-400 hover:text-amber-300 transition cursor-pointer flex items-center gap-1"
                        >
                          <ArrowLeft className="w-3 h-3" />
                          <span>Volver a Beneficios (Nivel 2)</span>
                        </button>

                        <button
                          type="button"
                          onClick={onClose}
                          className="px-3 py-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-300 text-xs font-semibold border border-stone-700 transition cursor-pointer"
                        >
                          Cerrar y Regresar a la Alacena
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* TAB 2: TRIVIA (DESAFÍO VIVENCIAL DE SABIDURÍA ANCESTRAL) */}
              {mainTab === 'trivia' && quizData && (
                <motion.div
                  key="tab-trivia"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-4"
                >
                  {/* Quiz Header & Gamification Score */}
                  <div className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
                          <Award className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                            <h4 className="text-sm font-black text-amber-300">
                              Desafío Vivencial: {ingredient.name}
                            </h4>
                          </div>
                          <p className="text-[11px] text-stone-400">
                            Aprende conviviendo: cocina, hábitos y salud cotidiana
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {comboStreak > 1 && (
                          <span className="px-2 py-1 rounded-lg bg-orange-500/20 border border-orange-500/40 text-orange-300 text-xs font-black animate-pulse flex items-center gap-1">
                            <Flame className="w-3 h-3 text-orange-400" />
                            x{comboStreak}
                          </span>
                        )}
                        <span className="px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-black">
                          +150 XP
                        </span>
                      </div>
                    </div>

                    {/* 3 Progress Dots */}
                    <div className="space-y-1 pt-1 border-t border-stone-800">
                      <div className="flex items-center justify-between text-[11px] font-bold text-stone-300">
                        <span className="flex items-center gap-1 text-amber-400">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>Pregunta {currentQuestionIndex + 1} de {quizData.questions.length}</span>
                        </span>
                        <span className="text-stone-400">
                          {Math.round(((currentQuestionIndex + (hasSubmittedAnswer && isAnswerCorrect ? 1 : 0)) / quizData.questions.length) * 100)}% completado
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {quizData.questions.map((_, qIdx) => {
                          const isPassed = qIdx < currentQuestionIndex || (qIdx === currentQuestionIndex && hasSubmittedAnswer && isAnswerCorrect);
                          const isCurrent = qIdx === currentQuestionIndex;
                          return (
                            <div
                              key={qIdx}
                              className={`h-2 rounded-full transition-all duration-300 ${
                                isPassed
                                  ? 'bg-emerald-500 shadow-sm'
                                  : isCurrent
                                  ? 'bg-amber-500 animate-pulse'
                                  : 'bg-stone-800'
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* If Quiz is Finished: Celebration */}
                  {quizFinished ? (
                    <div className="rounded-2xl bg-gradient-to-b from-amber-950/40 via-stone-900 to-stone-950 border border-amber-500/50 p-6 text-center space-y-4 shadow-xl">
                      <div className="flex items-center justify-center gap-2">
                        <Star className="w-6 h-6 fill-amber-400 text-amber-400 animate-bounce" />
                        <Star className="w-8 h-8 fill-amber-400 text-amber-400 animate-bounce delay-100" />
                        <Star className="w-6 h-6 fill-amber-400 text-amber-400 animate-bounce delay-200" />
                      </div>

                      <div className="space-y-1">
                        <h3 className="text-xl font-black text-stone-100 font-serif">
                          ¡Maestría de Convivencia Alcanzada!
                        </h3>
                        <p className="text-xs text-amber-300 font-bold max-w-sm mx-auto">
                          Has aprendido a convivir con {ingredient.name} e integrarlo en tu salud diaria.
                        </p>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800 space-y-2 max-w-sm mx-auto text-left text-xs">
                        <div className="flex items-center justify-between text-stone-300">
                          <span>Recompensa ganada:</span>
                          <strong className="text-amber-400 font-black">+150 XP</strong>
                        </div>
                        <div className="flex items-center justify-between text-stone-300">
                          <span>Alacena personal:</span>
                          <strong className="text-emerald-400">Ración disponible</strong>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setMainTab('beneficios');
                            setCurrentLayer(2);
                          }}
                          className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs shadow-lg transition active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Ver Ficha de Beneficios</span>
                        </button>
                        <button
                          type="button"
                          onClick={onClose}
                          className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-semibold text-xs border border-stone-700 transition cursor-pointer"
                        >
                          Cerrar
                        </button>
                      </div>
                    </div>
                  ) : currentQuestion ? (
                    /* Active Question Card */
                    <div className="space-y-3">
                      <div className="p-4 rounded-2xl bg-[#14110f] border border-[#2a221d] space-y-2">
                        <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block">
                          Situación Práctica
                        </span>
                        <p className="text-sm font-bold text-stone-100 leading-snug">
                          {currentQuestion.situation || currentQuestion.question}
                        </p>
                      </div>

                      {/* Options */}
                      <div className="space-y-2">
                        {currentQuestion.options.map((optText, optIdx) => {
                          const isSelected = selectedOptionIndex === optIdx;
                          const isCorrect = optIdx === currentQuestion.correctIndex;
                          const showCorrectness = hasSubmittedAnswer && isSelected;

                          let btnStyle = 'bg-stone-950 border-stone-800 text-stone-200 hover:border-amber-500/40';
                          if (hasSubmittedAnswer) {
                            if (isCorrect) {
                              btnStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-200 ring-1 ring-emerald-500';
                            } else if (isSelected && !isCorrect) {
                              btnStyle = 'bg-rose-950/80 border-rose-500 text-rose-200';
                            }
                          }

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              onClick={() => handleSelectOption(optIdx)}
                              className={`w-full text-left p-3.5 rounded-xl border text-xs font-medium transition-all flex items-start gap-3 cursor-pointer ${btnStyle}`}
                            >
                              <span className="w-5 h-5 rounded-full bg-stone-800 border border-stone-700 flex items-center justify-center text-[10px] font-mono shrink-0 mt-0.5">
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                              <span className="flex-1 leading-snug">{optText}</span>
                              {showCorrectness && (
                                <span className="shrink-0 mt-0.5">
                                  {isCorrect ? (
                                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                                  ) : (
                                    <AlertCircle className="w-4 h-4 text-rose-400" />
                                  )}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Practical Feedback Box */}
                      {hasSubmittedAnswer && (
                        <div
                          className={`p-3.5 rounded-xl text-xs space-y-1 border ${
                            isAnswerCorrect
                              ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                              : 'bg-rose-950/40 border-rose-500/40 text-rose-200'
                          }`}
                        >
                          <strong className="block font-bold">
                            {isAnswerCorrect ? '¡Excelente elección!' : 'Sugerencia práctica:'}
                          </strong>
                          <p className="text-stone-300 leading-relaxed text-[11.5px]">
                            {currentQuestion.practicalTip || currentQuestion.explanation}
                          </p>
                        </div>
                      )}

                      {/* Next Button */}
                      {hasSubmittedAnswer && (
                        <div className="pt-2 flex justify-end">
                          <button
                            type="button"
                            onClick={handleNextQuestion}
                            className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-md"
                          >
                            <span>
                              {currentQuestionIndex < quizData.questions.length - 1
                                ? 'Siguiente Situación'
                                : 'Completar y Reclamar Maestría'}
                            </span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  ) : null}
                </motion.div>
              )}

              {/* TAB 3: COCINA (TRADICIÓN CULINARIA, RACIONES & RECETAS) */}
              {mainTab === 'cocina' && (
                <motion.div
                  key="tab-cocina"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-4"
                >
                  {/* Cultural & Culinary Lore */}
                  <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 space-y-2">
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block flex items-center gap-1.5">
                      <Utensils className="w-3.5 h-3.5 text-amber-400" />
                      Tradición Culinaria Boliviana
                    </span>
                    <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
                      {ingredient.culinaryTradition}
                    </p>
                    <div className="pt-2 text-[11px] text-stone-400 flex items-center gap-1.5 border-t border-stone-900">
                      <Mountain className="w-3.5 h-3.5 text-stone-500" />
                      <span>Piso ecológico y altitud de cosecha: {ingredient.altitudeRange}</span>
                    </div>
                  </div>

                  {/* Pantry Stock & Portion Manager */}
                  <div className="rounded-2xl bg-[#14110f] border border-[#3d322b] p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400">
                          <Scale className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-stone-200 uppercase tracking-wider block leading-none">
                            Ración en Alacena Personal
                          </span>
                          <span className="text-[10.5px] text-stone-400">
                            Control de inventario para tus preparaciones
                          </span>
                        </div>
                      </div>

                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                          currentStock === 0
                            ? 'bg-rose-950/60 border-rose-500/40 text-rose-300'
                            : currentStock < 150
                            ? 'bg-amber-950/60 border-amber-500/40 text-amber-300'
                            : 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                        }`}
                      >
                        {currentStock === 0
                          ? 'Agotado (0g)'
                          : currentStock < 150
                          ? 'Ración Baja'
                          : 'Ración Óptima'}
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-stone-950 p-3 rounded-xl border border-stone-800">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl font-black text-stone-100 font-mono">
                          {currentStock}
                        </span>
                        <span className="text-xs font-bold text-amber-400">gramos</span>
                        <span className="text-[10px] text-stone-400 ml-2">
                          (~{Math.round(currentStock / 80)} porciones estándar)
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 flex-wrap">
                        <button
                          type="button"
                          onClick={() => modifyPantryStock(ingredient.id, -100)}
                          disabled={currentStock <= 0}
                          className="px-2.5 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 disabled:opacity-30 disabled:cursor-not-allowed text-stone-200 text-xs font-bold transition active:scale-95 cursor-pointer"
                          title="Restar 100 gramos"
                        >
                          -100g
                        </button>
                        <button
                          type="button"
                          onClick={() => modifyPantryStock(ingredient.id, -50)}
                          disabled={currentStock <= 0}
                          className="px-2.5 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 disabled:opacity-30 disabled:cursor-not-allowed text-stone-200 text-xs font-bold transition active:scale-95 cursor-pointer"
                          title="Restar 50 gramos"
                        >
                          -50g
                        </button>
                        <button
                          type="button"
                          onClick={() => modifyPantryStock(ingredient.id, 50)}
                          className="px-2.5 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-bold transition active:scale-95 cursor-pointer"
                          title="Añadir 50 gramos"
                        >
                          +50g
                        </button>
                        <button
                          type="button"
                          onClick={() => modifyPantryStock(ingredient.id, 100)}
                          className="px-2.5 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-bold transition active:scale-95 cursor-pointer"
                          title="Añadir 100 gramos"
                        >
                          +100g
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-stone-400 pt-1">
                      <div className="flex items-center gap-2">
                        <span>Fijar valor exacto:</span>
                        <input
                          type="number"
                          min="0"
                          max="5000"
                          step="50"
                          value={currentStock}
                          onChange={(e) => {
                            const val = Math.max(0, parseInt(e.target.value, 10) || 0);
                            setPantryStock(ingredient.id, val);
                          }}
                          className="w-20 bg-stone-900 border border-stone-700 rounded-lg px-2 py-1 text-xs text-stone-100 font-mono text-center focus:outline-none focus:border-amber-500"
                        />
                        <span>g</span>
                      </div>

                      <div className="flex items-center gap-2">
                        {currentStock > 0 ? (
                          <button
                            type="button"
                            onClick={() => clearPantryStock(ingredient.id)}
                            className="px-2.5 py-1 rounded-lg bg-rose-950/50 hover:bg-rose-900/60 border border-rose-800/40 text-rose-300 text-xs font-semibold flex items-center gap-1 transition cursor-pointer active:scale-95"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Vaciar (0g)</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setPantryStock(ingredient.id, 300)}
                            className="px-2.5 py-1 rounded-lg bg-emerald-950/60 hover:bg-emerald-900/70 border border-emerald-700/40 text-emerald-300 text-xs font-semibold flex items-center gap-1 transition cursor-pointer active:scale-95"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Ración base (300g)</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Cooking CTA Button */}
                  {onSelectForCooking && (
                    <button
                      type="button"
                      id="cook-with-ingredient-btn"
                      onClick={() => {
                        onClose();
                        onSelectForCooking(ingredient.id);
                      }}
                      className="w-full rounded-xl bg-gradient-to-r from-amber-600 via-rose-600 to-amber-700 hover:brightness-110 py-3 text-xs sm:text-sm font-black text-white shadow-xl transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Utensils className="w-4 h-4" />
                      <span>Cocinar Receta con {ingredient.name}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}

                  {/* Direct Pantry Management Link */}
                  {onNavigateToPantry && (
                    <button
                      type="button"
                      onClick={() => {
                        haptics.trigger('selection');
                        onClose();
                        onNavigateToPantry(ingredient.id);
                      }}
                      className="w-full rounded-xl bg-[#201814] hover:bg-[#2c221c] border border-amber-500/40 py-2.5 text-xs font-bold text-amber-300 transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                    >
                      <Layers className="w-4 h-4 text-amber-400" />
                      <span>Gestionar {ingredient.name} en la Alacena Virtual</span>
                      <ChevronRight className="w-3.5 h-3.5 text-amber-400" />
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SuperfoodDetailModal;
