import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, CheckCircle2, Flame, Sun, Snowflake, Footprints } from 'lucide-react';
import { AncestralProcessingConfig } from '../../types/gameCatalog';
import { retroAudio } from '../../utils/retroAudio';
import { haptics } from '../../utils/haptics';

export interface AncestralProcessingMinigameProps {
  config: AncestralProcessingConfig;
  onSuccess: () => void;
}

export const AncestralProcessingMinigame: React.FC<AncestralProcessingMinigameProps> = ({
  config,
  onSuccess,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [stepTaps, setStepTaps] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const currentStep = config.steps[currentStepIndex];
  const targetTaps = currentStep ? currentStep.targetCount : 5;
  const progressRatio = currentStep ? Math.min(stepTaps / targetTaps, 1) : 1;

  const handleAction = () => {
    if (isCompleted || !currentStep) return;

    haptics.trigger('light');
    retroAudio.playStepSound();

    const newTaps = stepTaps + 1;
    setStepTaps(newTaps);

    if (newTaps >= targetTaps) {
      // Step completed!
      haptics.trigger('medium');
      if (currentStepIndex + 1 < config.steps.length) {
        setCurrentStepIndex((prev) => prev + 1);
        setStepTaps(0);
      } else {
        // All steps finished
        setIsCompleted(true);
        retroAudio.playSuccessSound();
        haptics.trigger('success');
        setTimeout(() => {
          onSuccess();
        }, 1200);
      }
    }
  };

  const getStepIcon = (actionType: string) => {
    switch (actionType) {
      case 'tap_freeze':
        return <Snowflake className="w-8 h-8 text-cyan-400" />;
      case 'haptic_stomp':
        return <Footprints className="w-8 h-8 text-amber-500" />;
      case 'sun_dry':
        return <Sun className="w-8 h-8 text-amber-400" />;
      default:
        return <Sparkles className="w-8 h-8 text-emerald-400" />;
    }
  };

  return (
    <div className="flex flex-col gap-4 p-4 bg-stone-900/90 border border-stone-800 rounded-2xl text-stone-100">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
            Técnica Ancestral
          </span>
          <h4 className="text-base font-bold text-stone-100">
            {config.traditionalMethodName}
          </h4>
          <span className="text-xs text-stone-400 font-serif">
            Origen: {config.culturalOrigin}
          </span>
        </div>
        <div className="flex gap-1">
          {config.steps.map((_, i) => (
            <div
              key={i}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                i < currentStepIndex
                  ? 'bg-emerald-500'
                  : i === currentStepIndex
                  ? 'bg-amber-400 animate-pulse'
                  : 'bg-stone-700'
              }`}
            />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {currentStep && !isCompleted && (
          <motion.div
            key={currentStep.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center gap-3 py-3"
          >
            <div className="p-4 bg-stone-950/80 rounded-2xl border border-stone-800 flex items-center justify-center">
              {getStepIcon(currentStep.actionType)}
            </div>

            <div className="text-center space-y-1">
              <h5 className="font-bold text-sm text-stone-200">
                Paso {currentStepIndex + 1}: {currentStep.title}
              </h5>
              <p className="text-xs text-stone-400 max-w-xs">
                {currentStep.instruction}
              </p>
            </div>

            {/* Tactile Progress Indicator */}
            <div className="w-full max-w-xs space-y-1">
              <div className="h-2 w-full bg-stone-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-emerald-500 rounded-full"
                  animate={{ width: `${progressRatio * 100}%` }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-stone-500">
                <span>Progreso</span>
                <span className="font-mono">
                  {stepTaps}/{targetTaps}
                </span>
              </div>
            </div>

            {/* Interactive Action Button */}
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={handleAction}
              className="mt-2 py-3.5 px-8 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-sm rounded-xl shadow-lg shadow-amber-500/20 active:shadow-none select-none"
            >
              ¡Presionar para Procesar!
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {isCompleted && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-4 space-y-2 bg-emerald-950/40 border border-emerald-800/60 rounded-xl p-3"
        >
          <div className="flex items-center justify-center gap-1.5 text-emerald-400 font-bold text-sm">
            <CheckCircle2 className="w-4 h-4" />
            <span>¡Proceso Ancestral Completado!</span>
          </div>
          <p className="text-xs text-emerald-300 leading-relaxed">
            {config.successLesson}
          </p>
        </motion.div>
      )}
    </div>
  );
};
