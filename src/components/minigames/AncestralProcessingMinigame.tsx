import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { AncestralProcessingConfig } from '../../types/gameCatalog';
import { retroAudio } from '../../utils/retroAudio';
import { haptics } from '../../utils/haptics';

const MAX_MISTAKES = 1;

export interface AncestralProcessingMinigameProps {
  config: AncestralProcessingConfig;
  onSuccess: () => void;
}

const shuffle = <T,>(items: readonly T[]): T[] => {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j]!, result[i]!];
  }
  return result;
};

/** The player rebuilds the order of a traditional technique; one option does not belong. */
export const AncestralProcessingMinigame: React.FC<AncestralProcessingMinigameProps> = ({
  config,
  onSuccess,
}) => {
  const [options, setOptions] = useState(() => shuffle([...config.steps, config.decoy]));
  const [placedCount, setPlacedCount] = useState<number>(0);
  const [mistakes, setMistakes] = useState<number>(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const isCompleted = placedCount === config.steps.length;
  const hasFailed = mistakes > MAX_MISTAKES;
  const placedSteps = config.steps.slice(0, placedCount);

  const handleChoose = (optionId: string) => {
    if (isCompleted || hasFailed) return;

    if (optionId === config.steps[placedCount]?.id) {
      const nextCount = placedCount + 1;
      setPlacedCount(nextCount);
      setFeedback(null);
      if (nextCount === config.steps.length) {
        retroAudio.playSuccessSound();
        haptics.trigger('success');
        setTimeout(onSuccess, 1800);
      } else {
        retroAudio.playStepSound();
        haptics.trigger('light');
      }
      return;
    }

    retroAudio.playLockedSound();
    haptics.trigger('warning');
    setMistakes((prev) => prev + 1);
    setFeedback(
      optionId === config.decoy.id
        ? `"${config.decoy.title}" no es parte de esta técnica.`
        : 'Ese paso va más adelante. Piensa qué hace falta antes.'
    );
  };

  const handleRestart = () => {
    retroAudio.playStepSound();
    setOptions(shuffle([...config.steps, config.decoy]));
    setPlacedCount(0);
    setMistakes(0);
    setFeedback(null);
  };

  return (
    <div className="flex flex-col gap-4 p-4 bg-stone-900/90 border border-stone-800 rounded-2xl text-stone-100">
      <div>
        <span className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
          Técnica Ancestral
        </span>
        <h4 className="text-base font-bold text-stone-100">{config.traditionalMethodName}</h4>
        <p className="text-xs text-stone-400 mt-1">
          Toca los pasos en el orden correcto. Uno no pertenece a esta técnica.
        </p>
      </div>

      {placedSteps.length > 0 && (
        <ol className="space-y-1.5">
          {placedSteps.map((step, i) => (
            <li
              key={step.id}
              className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-800/60 text-xs text-emerald-200"
            >
              <strong>
                {i + 1}. {step.title}.
              </strong>{' '}
              {step.instruction}
            </li>
          ))}
        </ol>
      )}

      {!isCompleted && !hasFailed && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {options
            .filter((option) => !placedSteps.some((step) => step.id === option.id))
            .map((option) => (
              <button
                key={option.id}
                type="button"
                data-testid={`process-step-${option.id}`}
                onClick={() => handleChoose(option.id)}
                className="min-h-11 p-3 rounded-xl bg-stone-950/80 hover:bg-stone-800 border border-stone-700 text-left text-sm font-bold text-stone-100 transition active:scale-98 cursor-pointer"
              >
                {option.title}
              </button>
            ))}
        </div>
      )}

      {feedback && (
        <p
          role="status"
          className="text-xs text-amber-200 bg-amber-950/40 border border-amber-500/30 rounded-xl p-2.5 leading-relaxed"
        >
          {feedback}
          {hasFailed && ` El orden es: ${config.steps.map((step) => step.title).join(' → ')}.`}
        </p>
      )}

      {hasFailed && (
        <button
          type="button"
          onClick={handleRestart}
          className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Empezar de nuevo</span>
        </button>
      )}

      {isCompleted && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-2 bg-emerald-950/40 border border-emerald-800/60 rounded-xl p-3"
        >
          <div className="flex items-center justify-center gap-1.5 text-emerald-400 font-bold text-sm">
            <CheckCircle2 className="w-4 h-4" />
            <span>¡Orden correcto!</span>
          </div>
          <p className="text-xs text-emerald-300 leading-relaxed">{config.successLesson}</p>
        </motion.div>
      )}
    </div>
  );
};
