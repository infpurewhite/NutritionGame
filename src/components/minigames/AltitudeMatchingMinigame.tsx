import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mountain, CheckCircle2, Thermometer, Wind, Sparkles } from 'lucide-react';
import { AltitudeMatchingConfig } from '../../types/gameCatalog';
import { retroAudio } from '../../utils/retroAudio';
import { haptics } from '../../utils/haptics';

const MAX_ATTEMPTS = 2;

export interface AltitudeMatchingMinigameProps {
  cropName: string;
  cropEmoji: string;
  config: AltitudeMatchingConfig;
  onSuccess: () => void;
}

export const AltitudeMatchingMinigame: React.FC<AltitudeMatchingMinigameProps> = ({
  cropName,
  cropEmoji,
  config,
  onSuccess,
}) => {
  const [currentAltitude, setCurrentAltitude] = useState<number>(2000);
  const [hasSucceeded, setHasSucceeded] = useState<boolean>(false);
  const [missedGuesses, setMissedGuesses] = useState<number[]>([]);

  const lastMiss = missedGuesses[missedGuesses.length - 1];
  const hasFailed = missedGuesses.length >= MAX_ATTEMPTS;
  const isLocked = hasSucceeded || hasFailed;

  // Derived indicators
  const isWithinZone =
    currentAltitude >= config.targetMinAltitude &&
    currentAltitude <= config.targetMaxAltitude;

  // Temperature estimate: approx 26°C at sea level, drops ~6.5°C per 1000m
  const estimatedTemp = Math.round(26 - (currentAltitude / 1000) * 6.5);
  // Atmospheric pressure / oxygen relative percentage
  const estimatedOxygen = Math.round(100 - (currentAltitude / 4500) * 45);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isLocked) return;
    const val = parseInt(e.target.value, 10);
    setCurrentAltitude(val);

    // Subtle audio feedback during adjustment
    if (val % 300 === 0) {
      retroAudio.playStepSound();
    }
  };

  const handleConfirmAltitude = () => {
    if (isLocked || currentAltitude === lastMiss) return;
    if (isWithinZone) {
      setHasSucceeded(true);
      retroAudio.playSuccessSound();
      haptics.trigger('success');
      setTimeout(() => {
        onSuccess();
      }, 1000);
    } else {
      setMissedGuesses((prev) => [...prev, currentAltitude]);
      retroAudio.playLockedSound();
      haptics.trigger('warning');
    }
  };

  return (
    <div className="flex flex-col gap-4 p-4 bg-stone-900/90 border border-stone-800 rounded-2xl text-stone-100">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
            Micro-Desafío Altitudinal
          </span>
          <h4 className="text-base font-bold text-stone-100">
            Calibra el Piso Ecológico de {cropName}
          </h4>
        </div>
        <span className="text-3xl select-none">{cropEmoji}</span>
      </div>

      <p className="text-xs text-stone-400 leading-relaxed bg-stone-950/60 p-2.5 rounded-xl border border-stone-800/80">
        💡 {config.clue}
      </p>

      {/* Dynamic Climate & Altitude Readout Gauges */}
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="bg-stone-950/80 p-2.5 rounded-xl border border-stone-800">
          <div className="flex items-center justify-center gap-1 text-stone-400 text-[11px] mb-1">
            <Mountain className="w-3.5 h-3.5 text-emerald-400" />
            <span>Altitud</span>
          </div>
          <span className="font-mono font-bold text-stone-200 text-sm">
            {currentAltitude} m
          </span>
        </div>

        <div className="bg-stone-950/80 p-2.5 rounded-xl border border-stone-800">
          <div className="flex items-center justify-center gap-1 text-stone-400 text-[11px] mb-1">
            <Thermometer className="w-3.5 h-3.5 text-amber-400" />
            <span>Temp. Prom.</span>
          </div>
          <span className="font-mono font-bold text-stone-200 text-sm">
            {estimatedTemp} °C
          </span>
        </div>

        <div className="bg-stone-950/80 p-2.5 rounded-xl border border-stone-800">
          <div className="flex items-center justify-center gap-1 text-stone-400 text-[11px] mb-1">
            <Wind className="w-3.5 h-3.5 text-cyan-400" />
            <span>Oxígeno O₂</span>
          </div>
          <span className="font-mono font-bold text-stone-200 text-sm">
            {estimatedOxygen}%
          </span>
        </div>
      </div>

      {/* Altitude Slider Graphic */}
      <div className="space-y-2 py-2">
        <div className="relative h-6 flex items-center">
          {/* The target zone is the answer, so it only appears once the challenge ends */}
          {isLocked && (
            <div
              data-testid="altitude-target-zone"
              className="absolute h-3 bg-emerald-500/25 border border-emerald-500/50 rounded-full pointer-events-none"
              style={{
                left: `${((config.targetMinAltitude - 200) / 4300) * 100}%`,
                width: `${((config.targetMaxAltitude - config.targetMinAltitude) / 4300) * 100}%`,
              }}
            />
          )}
          <input
            type="range"
            min={200}
            max={4500}
            step={50}
            value={currentAltitude}
            onChange={handleSliderChange}
            aria-label="Altitud en metros"
            disabled={isLocked}
            className="w-full accent-emerald-500 cursor-pointer h-2 bg-stone-800 rounded-lg appearance-none"
          />
        </div>

        <div className="flex justify-between text-[10px] text-stone-500 font-mono">
          <span>200m (Tierras Bajas)</span>
          <span>2,500m (Valles)</span>
          <span>4,200m (Altiplano)</span>
        </div>
      </div>

      {lastMiss !== undefined && !hasSucceeded && (
        <p role="status" className="text-xs text-amber-200 bg-amber-950/40 border border-amber-500/30 rounded-xl p-2.5 leading-relaxed">
          {hasFailed
            ? `No era ahí. ${config.scientificContext} Puedes conquistar el nodo con la Trivia Clásica.`
            : `A ${lastMiss} m no es. Se cultiva más ${lastMiss < config.targetMinAltitude ? 'arriba' : 'abajo'}. Te queda 1 intento.`}
        </p>
      )}

      {/* Interactive Confirmation Button */}
      <button
        onClick={handleConfirmAltitude}
        disabled={isLocked}
        className={`w-full py-3 px-4 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all shadow-md active:scale-98 ${
          hasSucceeded
            ? 'bg-emerald-600 text-white cursor-default'
            : 'bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold disabled:opacity-40 disabled:cursor-not-allowed'
        }`}
      >
        {hasSucceeded ? (
          <>
            <CheckCircle2 className="w-4 h-4 text-white" />
            <span>¡Piso Ecológico Conquistado!</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            <span>{hasFailed ? 'Sin intentos' : 'Confirmar altitud'}</span>
          </>
        )}
      </button>

      {hasSucceeded && (
        <motion.p
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs text-emerald-400 text-center font-medium"
        >
          {config.scientificContext}
        </motion.p>
      )}
    </div>
  );
};
