import React, { useState } from 'react';
import {
  Award,
  Mountain,
  Sparkles,
  HelpCircle,
  CheckCircle2,
  XCircle,
  Zap,
  ShieldCheck,
  RotateCcw,
  ArrowRight,
  Flame,
  Dna,
  Lock,
  Utensils,
  Lightbulb,
  AlertTriangle,
  Scale,
  Info,
  Scroll,
} from 'lucide-react';
import { useNutritionGame } from '../context/NutritionGameContext';
import { DAILY_CHALLENGES, CHASQUI_TRIVIA_QUESTIONS } from '../data/challengesData';
import { BOLIVIAN_SUPERFOODS } from '../data/andeanIngredients';
import { shuffleQuizQuestion } from '../data/superfoodQuizzes';
import { DailyQuestsWidget } from './DailyQuestsWidget';
import { RewardedAdRewardButton } from './RewardedAdRewardButton';
import { recordQuestAction } from '../utils/dailyQuestsManager';
import { retroAudio } from '../utils/retroAudio';
import { haptics } from '../utils/haptics';
import { EpistemicGatekeeper } from './EpistemicGatekeeper';
import { ETHNOBOTANICAL_TRIVIA_CORPUS } from '../data/ethnobotanicalTriviaCorpus';

export const ChallengesView: React.FC = () => {
  const {
    state,
    allBadges,
    addXP,
    checkAndUnlockBadge,
    completeChallenge,
    setIsChasquiQuestsOpen,
  } = useNutritionGame();

  const [activeTab, setActiveTab] = useState<
    'daily' | 'altitude_sim' | 'trivia' | 'epistemic_gatekeeper' | 'badges'
  >('daily');
  const [epistemicIndex, setEpistemicIndex] = useState(0);

  // Altitude Simulator Minigame State
  const [selectedSimIngredients, setSelectedSimIngredients] = useState<string[]>([
    'canahua',
    'tumbo_andino',
  ]);
  const [simResult, setSimResult] = useState<{
    iron: number;
    vitaminC: number;
    protein: number;
    phytateEstimatedMg: number;
    molarRatioVitCIron: number;
    absorptionRating: 'Baja' | 'Moderada' | 'Óptima';
    bioavailabilityScore: number;
    atpSupportScore: number;
    efficiency: number;
    hasWildcardBonus?: boolean;
    evaluated: boolean;
  } | null>(null);

  // Trivia Quiz State with Fisher-Yates randomization
  const [triviaQuestions, setTriviaQuestions] = useState(() =>
    CHASQUI_TRIVIA_QUESTIONS.map((q) => shuffleQuizQuestion(q))
  );
  const [triviaIndex, setTriviaIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [triviaScore, setTriviaScore] = useState(0);
  const [triviaFinished, setTriviaFinished] = useState(false);

  // Evaluate Altitude Plate Simulator with Non-Heme Iron & Phytate-Ascorbic Acid Kinetics
  const handleEvaluateAltitudePlate = () => {
    let totalIron = 0;
    let totalVitC = 0;
    let totalProtein = 0;
    let totalPhytateEstMg = 0;
    let totalMagnesium = 0;

    selectedSimIngredients.forEach((id) => {
      const ing = BOLIVIAN_SUPERFOODS.find((i) => i.id === id);
      if (ing) {
        totalIron += ing.micros.ironMg;
        totalVitC += ing.micros.vitaminCMg;
        totalProtein += ing.macros.protein;
        totalMagnesium += ing.micros.magnesiumMg || 0;

        // Estimación de fitatos (IP6) según matriz botánica del superalimento
        if (ing.category === 'granos') {
          totalPhytateEstMg += 850; // Quinoa, Cañahua, Kiwicha (~850mg/100g)
        } else if (ing.category === 'leguminosas' || ing.category === 'semillas_frutos_secos') {
          totalPhytateEstMg += 700; // Tarwi, Maní, Chía (~700mg/100g)
        } else if (ing.category === 'tuberculos') {
          totalPhytateEstMg += 120; // Solanum tuberosum, Chuño, Oca, Yacón
        } else {
          totalPhytateEstMg += 15; // Frutas andinas y hojas silvestres
        }
      }
    });

    // Razón molar Ácido Ascórbico (PM 176.12 g/mol) a Hierro No-Hemo (PM 55.845 g/mol)
    // (mg VitC / 176.12) / (mg Fe / 55.845) = (mg VitC * 55.845) / (mg Fe * 176.12)
    const molarRatioVitCIron = totalIron > 0
      ? (totalVitC * 55.845) / (totalIron * 176.12)
      : 0;

    // Cinética de contrarresto de fitatos y solubilidad del hierro no-hemo
    // En modelos gastrointestinales (Hurrell & Egli), una relación molar >= 2:1 supera la quelación por fitato
    let bioavailabilityScore = 0;
    let absorptionRating: 'Baja' | 'Moderada' | 'Óptima' = 'Baja';

    if (molarRatioVitCIron >= 2.5) {
      bioavailabilityScore = 96;
      absorptionRating = 'Óptima';
    } else if (molarRatioVitCIron >= 1.5) {
      // 1.5:1 a 2.5:1 restablece de forma sustancial la absorción duodenal (2x a 3x)
      const progress = (molarRatioVitCIron - 1.5) / 1.0;
      bioavailabilityScore = Math.round(82 + progress * 14);
      absorptionRating = 'Óptima';
    } else if (molarRatioVitCIron >= 0.8) {
      // 0.8:1 a 1.5:1 contrarresto parcial de fitatos
      bioavailabilityScore = Math.round(58 + (molarRatioVitCIron - 0.8) * 32);
      absorptionRating = 'Moderada';
    } else if (molarRatioVitCIron > 0.2) {
      bioavailabilityScore = 40;
      absorptionRating = 'Moderada';
    } else {
      // Sin ácido ascórbico suficiente: precipitación insolubles por fitatos
      bioavailabilityScore = totalPhytateEstMg > 500 ? 20 : 35;
      absorptionRating = 'Baja';
    }

    // Regla del Ingrediente Comodín:
    // Si contiene un superalimento comodín (isWildcard: true, ej. Koa Ceremonial Silvestre),
    // suma un +10% plano al bioavailabilityScore (ignorando las reglas normales de fitatos).
    const hasWildcardBonus = selectedSimIngredients.some((id) => {
      const ing = BOLIVIAN_SUPERFOODS.find((i) => i.id === id);
      return Boolean(ing?.isWildcard);
    });

    if (hasWildcardBonus) {
      bioavailabilityScore = Math.min(100, bioavailabilityScore + 10);
      if (bioavailabilityScore >= 80) {
        absorptionRating = 'Óptima';
      } else if (bioavailabilityScore >= 50 && absorptionRating === 'Baja') {
        absorptionRating = 'Moderada';
      }
    }

    // Soporte para síntesis de ATP, oxigenación y transporte tisular bajo hipoxia
    // Basado en hierro biodisponible, proteína vegetal limpia (L-arginina/eNOS) y magnesio coenzimático
    const ironAdequacy = Math.min(1.0, totalIron / 12);
    const proteinAdequacy = Math.min(1.0, totalProtein / 15);
    const magnesiumAdequacy = Math.min(1.0, totalMagnesium / 150);

    const atpSupportScore = Math.round(
      (ironAdequacy * 0.4 + proteinAdequacy * 0.35 + magnesiumAdequacy * 0.25) * 100
    );

    // Índice compuesto: 55% biodisponibilidad estequiométrica + 45% bioenergética celular
    const efficiency = Math.min(
      100,
      Math.round(bioavailabilityScore * 0.55 + atpSupportScore * 0.45)
    );

    setSimResult({
      iron: Number(totalIron.toFixed(1)),
      vitaminC: Number(totalVitC.toFixed(1)),
      protein: Number(totalProtein.toFixed(1)),
      phytateEstimatedMg: totalPhytateEstMg,
      molarRatioVitCIron: Number(molarRatioVitCIron.toFixed(2)),
      absorptionRating,
      bioavailabilityScore,
      atpSupportScore,
      efficiency,
      hasWildcardBonus,
      evaluated: true,
    });

    if (efficiency >= 90) {
      haptics.trigger('success');
      retroAudio.playSuccessSound();
      checkAndUnlockBadge('conquistador_illimani');
      completeChallenge('reto_altura_oxigeno');
      addXP(250, '¡Excelente biodisponibilidad y sinergia no-hemo a 3.600m!');
    } else {
      haptics.trigger('medium');
      retroAudio.playStepSound();
      addXP(40, 'Simulación de plato andino completada');
    }
  };

  const toggleSimIngredient = (id: string) => {
    haptics.trigger('selection');
    if (selectedSimIngredients.includes(id)) {
      setSelectedSimIngredients((prev) => prev.filter((i) => i !== id));
    } else {
      if (selectedSimIngredients.length < 4) {
        setSelectedSimIngredients((prev) => [...prev, id]);
      }
    }
    setSimResult(null);
  };

  // Trivia handlers
  const handleSelectOption = (idx: number) => {
    if (!isSubmitted) {
      haptics.trigger('selection');
      setSelectedOption(idx);
    }
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null) return;
    setIsSubmitted(true);
    const currentQ = triviaQuestions[triviaIndex];
    if (selectedOption === currentQ.correctIndex) {
      haptics.trigger('success');
      retroAudio.playCollectSound();
      setTriviaScore((prev) => prev + 1);
      addXP(60, '¡Respuesta correcta sobre genética andina!');
      recordQuestAction('trivia');
    } else {
      haptics.trigger('error');
      retroAudio.playLockedSound();
    }
  };

  const handleNextQuestion = () => {
    haptics.trigger('light');
    if (triviaIndex + 1 < triviaQuestions.length) {
      setTriviaIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setTriviaFinished(true);
      if (triviaScore >= 3) {
        haptics.trigger('success');
        retroAudio.playSuccessSound();
        checkAndUnlockBadge('chasqui_sabio');
        completeChallenge('reto_trivia_chasqui');
        addXP(150, '¡Trivia del Chasqui superada con honores!');
      } else {
        haptics.trigger('medium');
        addXP(40, 'Trivia completada. ¡Sigue aprendiendo para la maestría!');
      }
    }
  };

  const resetTrivia = () => {
    haptics.trigger('light');
    setTriviaQuestions(CHASQUI_TRIVIA_QUESTIONS.map((q) => shuffleQuizQuestion(q)));
    setTriviaIndex(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setTriviaScore(0);
    setTriviaFinished(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Sub-tabs header */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-stone-800 pb-3">
        <button
          onClick={() => setActiveTab('daily')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'daily'
              ? 'bg-amber-600 text-white shadow-md'
              : 'bg-stone-900 border border-stone-800 text-stone-300 hover:bg-stone-800'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Retos Diarios</span>
        </button>

        <button
          onClick={() => setActiveTab('altitude_sim')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'altitude_sim'
              ? 'bg-amber-600 text-white shadow-md'
              : 'bg-stone-900 border border-stone-800 text-stone-300 hover:bg-stone-800'
          }`}
        >
          <Mountain className="w-4 h-4" />
          <span>Simulador de Altura (3.600m)</span>
        </button>

        <button
          onClick={() => setActiveTab('trivia')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'trivia'
              ? 'bg-amber-600 text-white shadow-md'
              : 'bg-stone-900 border border-stone-800 text-stone-300 hover:bg-stone-800'
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span>Trivia del Chasqui</span>
        </button>

        <button
          onClick={() => setActiveTab('epistemic_gatekeeper')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'epistemic_gatekeeper'
              ? 'bg-amber-600 text-white shadow-md'
              : 'bg-stone-900 border border-stone-800 text-stone-300 hover:bg-stone-800'
          }`}
        >
          <Scroll className="w-4 h-4 text-amber-400" />
          <span>Guardián Epistémico (SMB3)</span>
        </button>

        <button
          onClick={() => setActiveTab('badges')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'badges'
              ? 'bg-amber-600 text-white shadow-md'
              : 'bg-stone-900 border border-stone-800 text-stone-300 hover:bg-stone-800'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Medallas ({state.unlockedBadges.length}/{allBadges.length})</span>
        </button>
      </div>

      {/* TAB 1: DAILY CHALLENGES */}
      {activeTab === 'daily' && (
        <div className="space-y-4">
          {/* Active 3-Milestone Daily Quests Trigger Banner */}
          <div
            id="challenges-chasqui-modal-trigger"
            onClick={() => setIsChasquiQuestsOpen(true)}
            className="w-full rounded-2xl bg-gradient-to-r from-amber-950/80 via-[#231710] to-[#19120e] border-2 border-amber-500/60 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 cursor-pointer hover:border-amber-400 hover:bg-[#281a13] transition shadow-lg group active:scale-[0.99]"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsChasquiQuestsOpen(true);
              }
            }}
            title="Abrir ventana emergente de Misiones del Chasqui"
          >
            <div className="flex items-center gap-3.5 w-full sm:w-auto">
              <div className="p-3 rounded-2xl bg-amber-500 text-stone-950 shadow-md font-bold shrink-0 group-hover:scale-105 transition-transform">
                <Scroll className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-base font-black text-amber-200 font-serif">
                    Misiones del Chasqui (Ventana Emergente)
                  </h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-orange-950 text-orange-300 border border-orange-500/40 font-mono">
                    Racha x{state.currentStreak >= 3 ? '1.5' : '1.2'}
                  </span>
                </div>
                <p className="text-xs text-stone-300 mt-1">
                  Abre la ventana emergente para ver tus 3 micro-hitos del día. Haz clic en cualquiera para ir a cumplirla directamente.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsChasquiQuestsOpen(true);
              }}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-black text-xs uppercase tracking-wider shadow-md transition flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <Scroll className="w-4 h-4" />
              <span>Ver Misiones en Ventana</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="rounded-3xl bg-stone-900 border border-stone-800 p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-stone-100">Desafíos Nutricionales del Día</h3>
                <p className="text-xs text-stone-400">
                  Gana Sumaq Puntos (XP) y desbloquea títulos andinos completando misiones nutricionales.
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-orange-400 bg-orange-950/40 border border-orange-500/30 px-3 py-1.5 rounded-xl">
                <Flame className="w-4 h-4" />
                <span>Racha: {state.currentStreak} días</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {DAILY_CHALLENGES.map((challenge) => {
                const isCompleted = state.completedChallengeIds.includes(challenge.id);

                return (
                  <div
                    key={challenge.id}
                    className={`p-4 rounded-2xl border transition-all ${
                      isCompleted
                        ? 'bg-emerald-950/20 border-emerald-500/40'
                        : 'bg-stone-950/60 border-stone-800 hover:border-stone-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h4 className="text-sm font-bold text-stone-100 flex items-center gap-2">
                        {isCompleted && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                        <span>{challenge.title}</span>
                      </h4>
                      <span className="text-xs font-bold text-amber-400 bg-stone-900 border border-stone-800 px-2.5 py-0.5 rounded-md shrink-0">
                        +{challenge.xpReward} XP
                      </span>
                    </div>

                    <p className="text-xs text-stone-300 leading-relaxed mb-3">
                      {challenge.description}
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-stone-800/80 text-[11px] text-stone-400">
                      <span>Meta: {challenge.requirementsSummary}</span>
                      {isCompleted ? (
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-emerald-400 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> ¡Completado!
                          </span>
                          <button
                            type="button"
                            onClick={() => completeChallenge(challenge.id)}
                            className="text-[10px] text-amber-400/80 hover:text-amber-300 underline cursor-pointer"
                            title="Celebrar de nuevo este logro"
                          >
                            Celebrar
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            if (challenge.type === 'plate_balance') setActiveTab('altitude_sim');
                            else if (challenge.type === 'trivia') setActiveTab('trivia');
                            else {
                              completeChallenge(challenge.id);
                            }
                          }}
                          className="font-bold text-amber-400 hover:text-amber-300 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>
                            {challenge.type === 'plate_balance' || challenge.type === 'trivia'
                              ? 'Ir al reto →'
                              : 'Completar reto →'}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ALTITUDE PLATE SIMULATOR */}
      {activeTab === 'altitude_sim' && (
        <div className="rounded-3xl bg-stone-900 border border-stone-800 p-5 sm:p-7 space-y-6 shadow-xl">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-2">
              <Mountain className="w-3.5 h-3.5 text-amber-400" />
              <span>Laboratorio Metabólico Altiplánico (3.600m - 4.100m)</span>
            </div>
            <h3 className="text-xl font-bold text-stone-100 font-serif">
              Simulador de Eficiencia de Oxígeno Celular
            </h3>
            <p className="text-xs text-stone-300 leading-relaxed mt-1">
              Combina hasta 4 superalimentos bolivianos para maximizar la absorción de hierro vegetal y la producción de ATP en ambientes con baja presión de oxígeno ($PO_2$).
            </p>
          </div>

          {/* Ingredient selector grid */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-stone-400 uppercase tracking-wider block">
              Selecciona tus ingredientes (Máximo 4):
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {BOLIVIAN_SUPERFOODS.map((ing) => {
                const isSelected = selectedSimIngredients.includes(ing.id);

                return (
                  <button
                    key={ing.id}
                    onClick={() => toggleSimIngredient(ing.id)}
                    className={`p-3 rounded-2xl border text-left transition flex items-center gap-2.5 ${
                      isSelected
                        ? 'bg-amber-600/20 border-amber-500 text-amber-200'
                        : 'bg-stone-950/60 border-stone-800 hover:border-stone-700 text-stone-300'
                    }`}
                  >
                    <span className="text-xl">{ing.imageEmoji}</span>
                    <div className="truncate">
                      <div className="font-bold text-xs truncate">{ing.name}</div>
                      <div className="text-[10px] text-stone-400">
                        {ing.micros.ironMg}mg Fe • {ing.micros.vitaminCMg}mg VitC
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            onClick={handleEvaluateAltitudePlate}
            disabled={selectedSimIngredients.length === 0}
            className="w-full sm:w-auto rounded-xl bg-amber-600 hover:bg-amber-500 px-6 py-3 text-xs font-bold text-white shadow-lg transition active:scale-95 flex items-center justify-center gap-2"
          >
            <Zap className="w-4 h-4" />
            <span>Calcular Eficiencia de Oxigenación</span>
          </button>

          {/* Evaluation Results */}
          {simResult && simResult.evaluated && (
            <div className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-4 animate-in fade-in">
              {/* Header with explicit non-clinical metric title */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-stone-800">
                <div>
                  <h4 className="text-base font-bold text-stone-100 flex items-center gap-2">
                    <Scale className="w-4 h-4 text-amber-400" />
                    <span>Índice de Biodisponibilidad y Eficiencia de O2 No-Hemo:</span>
                  </h4>
                  <p className="text-xs text-stone-400">
                    Modelado estequiométrico de solubilidad férrica/ferrosa (Fe³⁺ → Fe²⁺) y cofactoría bioenergética en hipoxia
                  </p>
                </div>
                <div
                  className={`text-2xl font-black px-4 py-1.5 rounded-xl border shrink-0 text-center ${
                    simResult.efficiency >= 90
                      ? 'text-emerald-400 bg-emerald-950/60 border-emerald-500/40'
                      : simResult.efficiency >= 70
                      ? 'text-amber-400 bg-amber-950/60 border-amber-500/40'
                      : 'text-rose-400 bg-rose-950/60 border-rose-500/40'
                  }`}
                >
                  {simResult.efficiency} / 100
                </div>
              </div>

              {/* 4-Metric Grid with Phytate/Ascorbic Acid Molar Ratio */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center text-xs">
                <div className="p-3 rounded-xl bg-stone-900 border border-stone-800">
                  <span className="text-stone-400 block text-[11px]">Hierro No-Hemo Total</span>
                  <span className="text-base font-bold text-stone-100">{simResult.iron} mg</span>
                  <span className="text-[10px] text-stone-500 block">(Meta: ≥10 mg)</span>
                </div>
                <div className="p-3 rounded-xl bg-stone-900 border border-stone-800">
                  <span className="text-stone-400 block text-[11px]">Ácido Ascórbico (Vit C)</span>
                  <span className="text-base font-bold text-amber-400">{simResult.vitaminC} mg</span>
                  <span className="text-[10px] text-stone-500 block">(Agente Reductor)</span>
                </div>
                <div className="p-3 rounded-xl bg-stone-900 border border-stone-800">
                  <span className="text-stone-400 block text-[11px]">Razón Molar VitC : Fe</span>
                  <span
                    className={`text-base font-bold ${
                      simResult.molarRatioVitCIron >= 2.0
                        ? 'text-emerald-400'
                        : simResult.molarRatioVitCIron >= 1.0
                        ? 'text-amber-400'
                        : 'text-rose-400'
                    }`}
                  >
                    {simResult.molarRatioVitCIron} : 1
                  </span>
                  <span className="text-[10px] text-stone-400 block">
                    {simResult.molarRatioVitCIron >= 2.0 ? '≥2:1 (Fitato vencido)' : '<2:1 (Inhibición parcial)'}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-stone-900 border border-stone-800">
                  <span className="text-stone-400 block text-[11px]">Proteína Vegetal Magra</span>
                  <span className="text-base font-bold text-emerald-400">{simResult.protein} g</span>
                  <span className="text-[10px] text-stone-500 block">(Meta: ≥15 g)</span>
                </div>
              </div>

              {/* Evidentiary Transparency Section */}
              <div className="p-3 rounded-xl bg-stone-900/90 border border-stone-800 text-[11px] space-y-2 text-stone-300">
                <div className="flex items-start gap-2">
                  <span className="px-1.5 py-0.5 rounded bg-emerald-950 border border-emerald-500/40 text-emerald-300 font-bold text-[10px] shrink-0">
                    [Supported]
                  </span>
                  <p className="leading-snug">
                    <strong>Solubilización de hierro no-hemo:</strong> El ácido ascórbico reduce el Fe³⁺ insoluble a Fe²⁺ soluble y forma quelatos absorbibles a pH duodenal, contrarrestando la precipitación por fitatos cuando la relación molar supera 2:1 (estudios clínicos de Hurrell, Hallberg y Lynch).
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="px-1.5 py-0.5 rounded bg-amber-950 border border-amber-500/40 text-amber-300 font-bold text-[10px] shrink-0">
                    [Inference]
                  </span>
                  <p className="leading-snug">
                    <strong>Eficiencia de ATP mitocondrial y transporte tisular de O2:</strong> Proteínas andinas completas (lisina/metionina), L-arginina (sustrato de óxido nítrico endotelial) y magnesio coenzimático optimizan la fosforilación oxidativa y la tolerancia en hipoxia hipobárica moderada.
                  </p>
                </div>
              </div>

              {/* Wildcard Bonus Feedback */}
              {simResult.hasWildcardBonus && (
                <div className="p-3.5 rounded-xl bg-gradient-to-r from-amber-950/60 via-[#231a14] to-rose-950/50 border-2 border-amber-500/60 text-amber-200 text-xs flex items-center gap-2.5 shadow-md">
                  <span className="text-base p-1 rounded-lg bg-amber-500/20 border border-amber-400/40 shrink-0">
                    🌿
                  </span>
                  <div>
                    <strong className="text-amber-300 font-bold block">
                      ¡Bono Comodín Activado (+10% Biodisponibilidad)!
                    </strong>
                    <span className="text-stone-300 text-[11px] leading-relaxed">
                      La Koa Ceremonial Silvestre actuó como biocatalizador andino, neutralizando fitatos y elevando la fracción asimilable de hierro y magnesio de forma directa.
                    </span>
                  </div>
                </div>
              )}

              {/* Bioavailability Feedback */}
              {simResult.efficiency >= 90 ? (
                <div className="p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 shrink-0 text-emerald-400" />
                  <span>
                    <strong>¡Sinergia Bioquímica Óptima!</strong> Desbloqueaste la medalla <em>Conquistador del Illimani</em>. La combinación asegura la máxima reducción a hierro ferroso absorbible y aporte de cofactores energéticos sin saturación oxidativa.
                  </span>
                </div>
              ) : simResult.molarRatioVitCIron < 2.0 ? (
                <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-800/40 text-amber-300 text-xs flex items-center gap-2">
                  <Sparkles className="w-5 h-5 shrink-0 text-amber-400" />
                  <span>
                    <strong>Optimización de Fitatos:</strong> Los fitatos de granos o legumbres pueden quelar el hierro. Agrega una fuente andina rica en ácido ascórbico como <em>Tumbo</em> o <em>Camu Camu</em> para elevar la relación molar VitC:Fe por encima de 2:1.
                  </span>
                </div>
              ) : (
                <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-800/40 text-amber-300 text-xs flex items-center gap-2">
                  <Sparkles className="w-5 h-5 shrink-0 text-amber-400" />
                  <span>
                    <strong>Aporte Base Insuficiente:</strong> Incorpora <em>Cañahua</em> para el hierro de altura y <em>Tarwi</em> para alcanzar la cuota proteica y de magnesio de 15g.
                  </span>
                </div>
              )}

              {/* Non-diagnostic Medical Disclaimer Banner */}
              <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-600/40 text-amber-200/90 text-[11px] flex items-center gap-2.5">
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-400" />
                <span className="leading-tight">
                  <strong>Aviso de Orientación Nutricional:</strong> Herramienta educativa y de modelado nutricional. No constituye diagnóstico ni tratamiento para hipoxia médica, eritrocitosis o mal de montaña.
                </span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: TRIVIA DEL CHASQUI */}
      {activeTab === 'trivia' && (
        <div className="rounded-3xl bg-stone-900 border border-stone-800 p-5 sm:p-7 shadow-xl space-y-5">
          {triviaFinished ? (
            <div className="text-center py-6 space-y-4">
              <div
                className={`h-16 w-16 mx-auto rounded-3xl flex items-center justify-center border shadow-lg ${
                  triviaScore >= 3
                    ? 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                    : 'bg-stone-800 text-stone-400 border-stone-700'
                }`}
              >
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-stone-100">
                {triviaScore >= 3 ? '¡Trivia Concluida con Éxito!' : 'Trivia Concluida'}
              </h3>
              <p className="text-xs text-stone-300 max-w-sm mx-auto leading-relaxed">
                Obtuviste <strong>{triviaScore} de {triviaQuestions.length}</strong> aciertos.
                {triviaScore >= 3
                  ? ' ¡Has demostrado un profundo conocimiento sobre la genética, cocina y bioquímica andina!'
                  : ' Necesitas al menos 3 aciertos para desbloquear la medalla del Chasqui Sabio. ¡Revisa las Guías Ancestrales y vuelve a intentarlo!'}
              </p>

              {/* Ethical Rewarded Ad for Double Trivia XP */}
              <div className="pt-2 pb-1 flex flex-col items-center gap-2">
                <RewardedAdRewardButton
                  baseXP={triviaScore >= 3 ? 150 : 60}
                  contextTitle="Trivia del Chasqui Andino"
                />
              </div>

              <button
                onClick={resetTrivia}
                className="rounded-xl bg-amber-600 hover:bg-amber-500 px-5 py-2.5 text-xs font-bold text-white transition flex items-center gap-2 mx-auto cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Volver a Jugar (Preguntas Mezcladas)</span>
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-400 bg-amber-950/80 border border-amber-500/30 px-3 py-1 rounded-full">
                  Pregunta {triviaIndex + 1} de {triviaQuestions.length}
                </span>
                <span className="text-xs text-stone-400 font-mono">
                  Puntaje: {triviaScore}
                </span>
              </div>

              {/* Daily Life Scenario */}
              {triviaQuestions[triviaIndex].dailyLifeScenario && (
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs">
                  <Utensils className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="font-semibold">{triviaQuestions[triviaIndex].dailyLifeScenario}</span>
                </div>
              )}

              <h3 className="text-base sm:text-lg font-bold text-stone-100 leading-snug">
                {triviaQuestions[triviaIndex].question}
              </h3>

              <div className="space-y-2.5">
                {triviaQuestions[triviaIndex].options.map((opt, idx) => {
                  const isCurSelected = selectedOption === idx;
                  const isCorrect = idx === triviaQuestions[triviaIndex].correctIndex;

                  let optionStyle = 'bg-stone-950 border-stone-800 text-stone-300 hover:border-stone-700';
                  if (isSubmitted) {
                    if (isCorrect) {
                      optionStyle = 'bg-emerald-950/60 border-emerald-500 text-emerald-200';
                    } else if (isCurSelected && !isCorrect) {
                      optionStyle = 'bg-rose-950/60 border-rose-500 text-rose-200';
                    }
                  } else if (isCurSelected) {
                    optionStyle = 'bg-amber-600/20 border-amber-500 text-amber-200';
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isSubmitted}
                      className={`w-full text-left p-3.5 rounded-2xl border text-xs font-medium transition flex items-start gap-3 cursor-pointer ${optionStyle}`}
                    >
                      <span className="h-5 w-5 rounded-full border border-stone-700 flex items-center justify-center shrink-0 text-[11px] font-bold">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {isSubmitted && (
                <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 text-xs space-y-2.5 animate-in fade-in">
                  <div className="font-bold text-stone-200">
                    {selectedOption === triviaQuestions[triviaIndex].correctIndex ? (
                      <span className="text-emerald-400 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" /> ¡Correcto! Sabiduría ancestral y cotidiana comprobada.
                      </span>
                    ) : (
                      <span className="text-rose-400 flex items-center gap-1.5">
                        <XCircle className="w-4 h-4" /> No exactamente. Aprende la explicación para el día a día:
                      </span>
                    )}
                  </div>
                  <p className="text-stone-300 leading-relaxed">
                    {triviaQuestions[triviaIndex].explanation}
                  </p>

                  {triviaQuestions[triviaIndex].dailyLifeTip && (
                    <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-amber-300">
                        <Lightbulb className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>Consejo Útil para tu Hogar y Dieta:</span>
                      </div>
                      <p className="text-stone-200 pl-5 leading-relaxed">
                        {triviaQuestions[triviaIndex].dailyLifeTip}
                      </p>
                    </div>
                  )}

                  <div className="text-[11px] text-amber-300/90 pt-1 border-t border-stone-800 flex items-center gap-1.5">
                    <Dna className="w-3.5 h-3.5 text-amber-400" />
                    <span>Enlace Genético: {triviaQuestions[triviaIndex].geneticLink}</span>
                  </div>
                </div>
              )}

              <div className="pt-2 flex justify-end">
                {isSubmitted ? (
                  <button
                    onClick={handleNextQuestion}
                    className="rounded-xl bg-amber-600 hover:bg-amber-500 px-6 py-2.5 text-xs font-bold text-white transition flex items-center gap-2 cursor-pointer"
                  >
                    <span>{triviaIndex + 1 === triviaQuestions.length ? 'Finalizar Trivia' : 'Siguiente Pregunta'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={selectedOption === null}
                    className="rounded-xl bg-amber-600 hover:bg-amber-500 disabled:opacity-50 px-6 py-2.5 text-xs font-bold text-white transition cursor-pointer"
                  >
                    Confirmar Respuesta
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {/* TAB 4: GUARDIÁN EPISTÉMICO (SMB3 RETRO GATEKEEPER) */}
      {activeTab === 'epistemic_gatekeeper' && (
        <div className="space-y-4">
          {/* Corpus Navigator */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[#140e0a] border-2 border-[#382417]">
            <div>
              <span className="text-xs font-mono font-black text-amber-400 uppercase">
                Códice Epistémico {epistemicIndex + 1} de {ETHNOBOTANICAL_TRIVIA_CORPUS.length}
              </span>
              <p className="text-xs text-stone-300 font-sans mt-0.5">
                Desafíos de nivel bachillerato sobre flora andina, cinética de biodisponibilidad y sinergias ancestrales.
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0 overflow-x-auto pb-1 sm:pb-0">
              {ETHNOBOTANICAL_TRIVIA_CORPUS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    retroAudio.playStepSound();
                    haptics.trigger('light');
                    setEpistemicIndex(idx);
                  }}
                  className={`w-8 h-8 rounded-xl font-mono text-xs font-black border-2 transition cursor-pointer flex items-center justify-center ${
                    epistemicIndex === idx
                      ? 'bg-amber-500 text-stone-950 border-yellow-200 shadow-[0_2px_0_#78350f]'
                      : 'bg-[#20150e] text-stone-400 border-[#3d2618] hover:border-amber-500/60'
                  }`}
                  title={`Códice ${idx + 1}`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>

          <EpistemicGatekeeper
            key={ETHNOBOTANICAL_TRIVIA_CORPUS[epistemicIndex].id}
            question={ETHNOBOTANICAL_TRIVIA_CORPUS[epistemicIndex]}
            onSuccess={() => {
              addXP(150, '¡Desbloqueo cognitivo con el Guardián Epistémico!');
              recordQuestAction('trivia');
              checkAndUnlockBadge('chasqui_sabio');
            }}
            hasNextQuestion={epistemicIndex + 1 < ETHNOBOTANICAL_TRIVIA_CORPUS.length}
            onNextQuestion={() => {
              if (epistemicIndex + 1 < ETHNOBOTANICAL_TRIVIA_CORPUS.length) {
                setEpistemicIndex((prev) => prev + 1);
              }
            }}
          />
        </div>
      )}

      {/* TAB 5: BADGES SHOWCASE */}
      {activeTab === 'badges' && (
        <div className="rounded-3xl bg-stone-900 border border-stone-800 p-5 sm:p-7 space-y-4">
          <div>
            <h3 className="text-lg font-bold text-stone-100">Medallas de Superalimentos y Maestría Andina</h3>
            <p className="text-xs text-stone-400">
              Desbloquea cada insignia cocinando platos tradicionales, explorando la alacena y dominando los retos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2">
            {allBadges.map((badge) => {
              const isUnlocked = state.unlockedBadges.includes(badge.id);

              return (
                <div
                  key={badge.id}
                  className={`p-4 rounded-2xl border transition text-left flex items-start gap-3.5 ${
                    isUnlocked
                      ? 'bg-amber-950/20 border-amber-500/40'
                      : 'bg-stone-950/60 border-stone-800/80 opacity-60'
                  }`}
                >
                  <div
                    className={`h-11 w-11 rounded-2xl flex items-center justify-center shrink-0 border ${
                      isUnlocked
                        ? 'bg-gradient-to-tr from-amber-600 to-orange-500 text-stone-950 border-amber-400/40'
                        : 'bg-stone-900 text-stone-600 border-stone-800'
                    }`}
                  >
                    {isUnlocked ? <Award className="w-6 h-6 stroke-[2]" /> : <Lock className="w-5 h-5" />}
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-stone-100">{badge.title}</h4>
                    <p className="text-[11px] text-stone-400 line-clamp-2 mt-0.5">
                      {badge.description}
                    </p>
                    <span className="inline-block mt-2 text-[10px] font-bold text-amber-400">
                      +{badge.xpReward} Puntos XP
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
