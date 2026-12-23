import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Scroll,
  HelpCircle,
  RotateCcw,
  Volume2,
  VolumeX,
  ShieldAlert,
  ArrowRight,
  Flame,
  Star,
  Award,
  BookOpen,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { TriviaQuestion } from '../types/epistemicTrivia';
import { retroAudio } from '../utils/retroAudio';
import { haptics } from '../utils/haptics';
import { dispatchLiveOpsAction } from '../hooks/useChasquiLiveOps';

export interface EpistemicGatekeeperProps {
  question: TriviaQuestion;
  /** Returns the XP paid for the answer, if any. */
  onSuccess?: (questionId: string) => number | void;
  onFail?: (questionId: string) => void;
  onNextQuestion?: () => void;
  hasNextQuestion?: boolean;
  className?: string;
}

type AttemptStatus = 'idle' | 'error' | 'success';

interface ShuffledOption {
  text: string;
  isCorrect: boolean;
  originalIndex: number;
}

export const EpistemicGatekeeper: React.FC<EpistemicGatekeeperProps> = ({
  question,
  onSuccess,
  onFail,
  onNextQuestion,
  hasNextQuestion = false,
  className = '',
}) => {
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [attemptStatus, setAttemptStatus] = useState<AttemptStatus>('idle');
  const [attemptsCount, setAttemptsCount] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(retroAudio.isEnabled());
  const [xpEarned, setXpEarned] = useState<number>(0);

  // Deterministically shuffle options when question changes
  const shuffledOptions: ShuffledOption[] = useMemo(() => {
    const rawList: ShuffledOption[] = [
      { text: question.correctAnswer, isCorrect: true, originalIndex: 0 },
      ...question.distractors.map((distractor, idx) => ({
        text: distractor,
        isCorrect: false,
        originalIndex: idx + 1,
      })),
    ];

    // Pseudo-random deterministic shuffle using question id hash
    const seed = question.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const shuffled = [...rawList];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = (seed + i * 17) % (i + 1);
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }, [question.id, question.correctAnswer, question.distractors]);

  // Reset state on question change
  useEffect(() => {
    setSelectedOptionIndex(null);
    setAttemptStatus('idle');
    setAttemptsCount(0);
    setXpEarned(0);
  }, [question.id]);

  const handleToggleSound = () => {
    const next = retroAudio.toggleSound();
    setSoundEnabled(next);
  };

  // Handle user selecting an answer option
  const handleSelectOption = (index: number) => {
    if (attemptStatus !== 'idle') return;

    const chosen = shuffledOptions[index];
    setSelectedOptionIndex(index);
    setAttemptsCount((prev) => prev + 1);

    if (chosen.isCorrect) {
      // SUCCESS STATE
      setAttemptStatus('success');
      retroAudio.playSuccessSound();
      haptics.trigger('heavy');

      try {
        confetti({
          particleCount: 80,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#f59e0b', '#10b981', '#fbbf24', '#f97316'],
        });
      } catch {
        // Safe fallback if canvas-confetti isn't supported in environment
      }

      setXpEarned(onSuccess?.(question.id) || 0);

      // Only a first-try answer counts: after an error the answer has been shown
      if (attemptsCount === 0) {
        dispatchLiveOpsAction({
          requirementType: 'solve_trivia',
          amount: 1,
        });
      }
    } else {
      // ERROR STATE: User fell into a distractor/myth
      setAttemptStatus('error');
      retroAudio.playLockedSound();
      haptics.trigger('error');

      if (onFail) {
        onFail(question.id);
      }
    }
  };

  const handleRetrySameQuestion = () => {
    retroAudio.playStepSound();
    haptics.trigger('light');
    setSelectedOptionIndex(null);
    setAttemptStatus('idle');
  };

  return (
    <div
      id={`epistemic-gatekeeper-${question.id}`}
      className={`relative rounded-3xl bg-[#0e0906] border-4 border-[#3a281e] p-5 sm:p-7 shadow-[0_12px_0_#150c07] overflow-hidden select-none text-stone-100 ${className}`}
    >
      {/* Top Aguayo pixel ribbon */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-red-600 via-yellow-500 via-emerald-600 via-blue-600 to-purple-600 opacity-90" />

      {/* Retro Arcade Header / HUD */}
      <header className="flex items-center justify-between gap-3 pt-1 border-b-2 border-[#2b1c14] pb-4">
        <div className="flex items-center gap-3">
          {/* Classic SMB3 Question Block Medallion */}
          <div className="w-12 h-12 rounded-xl bg-gradient-to-b from-amber-400 via-yellow-500 to-amber-600 border-4 border-yellow-200 shadow-[0_4px_0_#78350f] flex items-center justify-center text-stone-950 font-black text-xl font-mono shrink-0 animate-pulse">
            ?
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-amber-500 text-stone-950 font-mono font-black text-[10px] uppercase shadow-sm">
                PREGUNTA
              </span>
              <span className="text-[11px] font-mono text-stone-400 font-bold">
                {attemptsCount > 0 ? `Intento #${attemptsCount}` : 'Desafío Activo'}
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-black text-amber-100 font-display mt-0.5 tracking-wide">
              Guardián Epistémico Andino
            </h2>
          </div>
        </div>

        {/* Header HUD Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleSound}
            aria-label={soundEnabled ? 'Silenciar audio 8-bit' : 'Activar audio 8-bit'}
            className={`p-2 rounded-xl border-2 transition cursor-pointer ${
              soundEnabled
                ? 'bg-amber-500/20 border-amber-500/60 text-amber-300'
                : 'bg-stone-900 border-stone-800 text-stone-500'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Question Display */}
      <div className="mt-5 space-y-4">
        {/* Ethnobotanical Context Badge */}
        <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
          <BookOpen className="w-4 h-4 text-amber-400" />
          <span className="font-bold uppercase tracking-wider">
            Flora de Altura & Bioquímica Ancestral
          </span>
        </div>

        {/* The Question Text */}
        <h3 className="text-sm sm:text-base font-bold text-white leading-relaxed font-sans bg-[#18110b] p-4 rounded-2xl border-2 border-[#382417] shadow-inner">
          {question.question}
        </h3>
      </div>

      {/* ERROR STATE BANNER: the answer and its explanation are always free */}
      <AnimatePresence>
        {attemptStatus === 'error' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="mt-4 p-4 rounded-2xl bg-rose-950/80 border-4 border-rose-600 shadow-[0_6px_0_#4c0519] text-rose-100 space-y-2.5"
          >
            <div className="flex items-center gap-2 text-xs font-black font-mono uppercase tracking-wider text-rose-300">
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              <span>No es correcto</span>
            </div>
            <p className="text-xs sm:text-sm text-rose-100 leading-relaxed font-sans">
              Respuesta: <strong>{question.correctAnswer}</strong>.
            </p>
            <p className="text-xs sm:text-sm text-rose-200 leading-relaxed font-sans">
              {question.explanation}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              {hasNextQuestion && onNextQuestion && (
                <button
                  onClick={onNextQuestion}
                  className="flex-1 px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs font-mono uppercase tracking-wider shadow-[0_4px_0_#78350f] flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <span>Siguiente Desafío</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={handleRetrySameQuestion}
                className="px-3.5 py-3 rounded-xl bg-[#20150f] hover:bg-[#2c1d15] text-stone-300 border-2 border-[#42291c] text-xs font-mono font-bold transition cursor-pointer flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Volver a intentar</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SUCCESS STATE BANNER: When correct answer was selected */}
      <AnimatePresence>
        {attemptStatus === 'success' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="mt-4 p-4 rounded-2xl bg-emerald-950/80 border-4 border-emerald-500 shadow-[0_6px_0_#064e3b] text-emerald-100 space-y-2"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span className="text-xs sm:text-sm font-black font-mono uppercase tracking-wider text-emerald-300">
                  ¡Correcto!
                </span>
              </div>
              {xpEarned > 0 && (
                <span className="text-[11px] font-mono font-black px-2 py-0.5 rounded-full bg-emerald-400 text-stone-950">
                  +{xpEarned} XP
                </span>
              )}
            </div>

            <p className="text-xs text-emerald-200 font-sans leading-relaxed">
              {question.explanation}
            </p>
            {xpEarned === 0 && (
              <p className="text-[11px] text-emerald-300/80 font-sans">
                Esta vez es un repaso. Cada pregunta da XP una sola vez, al acertar en el primer
                intento del día.
              </p>
            )}

            {hasNextQuestion && onNextQuestion && (
              <div className="pt-2 flex justify-end">
                <button
                  onClick={onNextQuestion}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-black text-xs font-mono uppercase tracking-wider shadow-[0_4px_0_#064e3b] flex items-center gap-2 transition cursor-pointer"
                >
                  <span>Siguiente Desafío</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4 RETRO SMB3 MULTIPLE-CHOICE OPTIONS */}
      <div className="mt-5 space-y-3">
        {shuffledOptions.map((option, index) => {
          const letterLabel = String.fromCharCode(65 + index); // 'A', 'B', 'C', 'D'
          const isSelected = selectedOptionIndex === index;
          const isCorrect = option.isCorrect;

          let buttonTheme =
            'bg-[#18110b] hover:bg-[#251910] text-stone-200 border-[#382417] shadow-[0_4px_0_#1a100a]';

          if (attemptStatus === 'success') {
            if (isCorrect) {
              buttonTheme =
                'bg-emerald-950/90 border-emerald-400 text-emerald-100 shadow-[0_4px_0_#064e3b] ring-2 ring-emerald-400/50';
            } else {
              buttonTheme = 'bg-[#120c08] border-stone-800 text-stone-500 opacity-50';
            }
          } else if (attemptStatus === 'error') {
            if (isCorrect) {
              buttonTheme = 'bg-emerald-950/90 border-emerald-400 text-emerald-100 shadow-[0_4px_0_#064e3b]';
            } else if (isSelected) {
              buttonTheme =
                'bg-rose-950 border-rose-500 text-rose-200 shadow-[0_4px_0_#4c0519] animate-shake';
            } else {
              buttonTheme = 'bg-[#120c08] border-stone-800 text-stone-500 opacity-50';
            }
          }

          return (
            <button
              key={`${question.id}-opt-${index}`}
              onClick={() => handleSelectOption(index)}
              disabled={attemptStatus !== 'idle'}
              className={`w-full text-left p-3.5 sm:p-4 rounded-2xl border-4 transition-all duration-150 flex items-start gap-3.5 group cursor-pointer ${buttonTheme}`}
            >
              {/* Option Letter Tag */}
              <span
                className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center font-mono font-black text-xs shrink-0 mt-0.5 ${
                  attemptStatus === 'success' && isCorrect
                    ? 'bg-emerald-500 text-stone-950 border-emerald-300'
                    : attemptStatus === 'error' && isSelected
                    ? 'bg-rose-500 text-stone-950 border-rose-300'
                    : 'bg-[#291b12] text-amber-300 border-[#4d3221] group-hover:border-amber-400'
                }`}
              >
                {letterLabel}
              </span>

              {/* Option Text */}
              <span className="text-xs sm:text-sm font-medium leading-snug flex-1">
                {option.text}
              </span>

              {/* Status Indicator Icon */}
              {attemptStatus === 'success' && isCorrect && (
                <span className="text-emerald-400 shrink-0 font-mono text-sm font-black">
                  ⭐ CORRECTO
                </span>
              )}
              {attemptStatus === 'error' && isSelected && (
                <span className="text-rose-400 shrink-0 font-mono text-xs font-black">
                  ✕
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default EpistemicGatekeeper;
