import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Droplets,
  Flame,
  Layers,
  CheckCircle2,
  AlertCircle,
  Wind,
} from 'lucide-react';
import { HandlingStep } from '../data/uncommonIngredientsGuides';

interface AncestralAnimationStageProps {
  step: HandlingStep;
  ingredientId: string;
  ingredientName: string;
  onStepComplete?: () => void;
}

export const AncestralAnimationStage: React.FC<AncestralAnimationStageProps> = ({
  step,
  ingredientId,
  ingredientName,
  onStepComplete,
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [cycleCount, setCycleCount] = useState(0);
  const [progressPercent, setProgressPercent] = useState(25);
  const [interactiveFrictionScore, setInteractiveFrictionScore] = useState(0);

  // Auto-progress animation cycle for stage demonstration
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgressPercent((prev) => {
          if (prev >= 100) {
            setCycleCount((c) => c + 1);
            if (onStepComplete) onStepComplete();
            return 100;
          }
          return prev + 5;
        });
      }, 400);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, onStepComplete]);

  // Reset progress on step change
  useEffect(() => {
    setProgressPercent(15);
    setCycleCount(0);
    setInteractiveFrictionScore(0);
  }, [step.stepNumber, ingredientId]);

  const handleManualInteraction = () => {
    setInteractiveFrictionScore((prev) => Math.min(100, prev + 20));
    setProgressPercent((prev) => Math.min(100, prev + 15));
  };

  return (
    <div className="rounded-2xl bg-gradient-to-b from-[#1c1613] via-[#161210] to-[#0f0c0a] border border-amber-600/30 p-4 sm:p-5 shadow-inner relative overflow-hidden flex flex-col justify-between min-h-[280px] sm:min-h-[320px]">
      {/* Subtle backdrop grid & Aguayo ribbon top */}
      <div className="absolute top-0 left-0 right-0 h-1 aguayo-ribbon-subtle z-10" />

      {/* Top Header of the Stage */}
      <div className="flex items-center justify-between z-10 text-xs border-b border-stone-800/80 pb-2.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="font-bold text-amber-300 font-mono tracking-wide">
            GUÍA VISUAL ANIMADA EN VIVO
          </span>
          <span className="text-[10px] text-stone-400 hidden sm:inline">
            • Técnica: {step.animationType.replace('_', ' ').toUpperCase()}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 rounded-lg bg-stone-900 border border-stone-700 text-stone-300 hover:text-white transition"
            title={isPlaying ? 'Pausar animación' : 'Reproducir animación'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 text-amber-400" />}
          </button>
          <button
            onClick={() => {
              setProgressPercent(15);
              setInteractiveFrictionScore(0);
            }}
            className="p-1.5 rounded-lg bg-stone-900 border border-stone-700 text-stone-300 hover:text-white transition"
            title="Reiniciar animación"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ANIMATED CANVAS STAGE */}
      <div className="relative flex-1 flex items-center justify-center py-6 select-none overflow-hidden">
        {/* SCENARIO 1: SOAKING & REHYDRATION (Chuño, Tarwi, Maca) */}
        {step.animationType === 'soaking' && (
          <div className="relative flex flex-col items-center justify-center w-full">
            {/* Water ripples behind */}
            <div className="absolute w-44 h-44 rounded-full border border-cyan-500/20 anim-water-ripple pointer-events-none" />
            <div className="absolute w-56 h-56 rounded-full border border-cyan-400/10 anim-water-ripple pointer-events-none" />

            {/* Clay Bowl Graphic */}
            <div className="relative w-48 h-32 rounded-b-[70px] rounded-t-xl bg-gradient-to-b from-[#3a281d] via-[#2a1d15] to-[#1a110c] border-2 border-[#5c3e2e] shadow-2xl overflow-hidden flex items-center justify-center pt-2">
              {/* Water surface with liquid reflection */}
              <div className="absolute top-2 left-2 right-2 h-20 rounded-b-[60px] bg-gradient-to-b from-cyan-600/35 via-cyan-800/40 to-blue-950/60 border-t border-cyan-400/50 backdrop-blur-xs flex items-center justify-center">
                {/* Floating Bubbles */}
                <div className="absolute left-6 top-8 w-2 h-2 rounded-full bg-cyan-200/60 anim-bubble-1" />
                <div className="absolute right-10 top-10 w-1.5 h-1.5 rounded-full bg-cyan-200/50 anim-bubble-2" />
                <div className="absolute left-16 top-6 w-2.5 h-2.5 rounded-full bg-cyan-200/70 anim-bubble-3" />

                {/* Expanding Soaked Ingredient Graphic */}
                {ingredientId === 'chuno_tunta' ? (
                  <div
                    className="relative transition-all duration-700 flex items-center justify-center"
                    style={{
                      transform: `scale(${0.9 + (progressPercent / 100) * 0.3})`,
                    }}
                  >
                    <div className="w-16 h-14 rounded-2xl bg-gradient-to-br from-[#403328] to-[#1f1712] border border-[#6b5545] shadow-lg flex items-center justify-center text-amber-200/90 font-serif font-bold text-xs p-1 text-center">
                      🥔 Chuño
                    </div>
                    <span className="absolute -top-3 right-0 text-[10px] bg-cyan-950/90 border border-cyan-500/60 text-cyan-300 font-mono px-1.5 py-0.2 rounded-full">
                      +{Math.round(progressPercent * 1.5)}% vol
                    </span>
                  </div>
                ) : (
                  <div
                    className="relative transition-all duration-700 flex items-center justify-center"
                    style={{
                      transform: `scale(${0.9 + (progressPercent / 100) * 0.25})`,
                    }}
                  >
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-700 to-amber-950 border border-amber-500/50 shadow-lg flex items-center justify-center text-amber-200 text-xs font-bold">
                      {ingredientId === 'tarwi_chocho' ? '🫘 Tarwi' : '🌾 Grano'}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-3 text-[11px] text-cyan-300/90 font-mono flex items-center gap-1.5">
              <Droplets className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>
                Hidratación celular profunda: {progressPercent}% (Almidón resistente RS3 activándose)
              </span>
            </div>
          </div>
        )}

        {/* SCENARIO 2: FRICTION WASHING & SAPONIN REMOVAL (Quinua Real & Tarwi) */}
        {step.animationType === 'friction_washing' && (
          <div className="relative flex flex-col items-center justify-center w-full">
            {/* Water stream from above */}
            <div className="absolute -top-4 w-12 h-16 bg-gradient-to-b from-cyan-400/50 to-transparent blur-[1px] animate-pulse" />

            {/* Basin with Quinoa & Hands */}
            <div className="relative w-56 h-32 rounded-3xl bg-gradient-to-b from-[#241a14] to-[#120d0a] border-2 border-amber-900/60 p-3 shadow-2xl flex items-center justify-center overflow-hidden">
              {/* Water in basin with opacity changing based on saponin removal */}
              <div
                className="absolute inset-x-2 bottom-2 top-4 rounded-2xl transition-colors duration-700 flex items-center justify-center"
                style={{
                  backgroundColor:
                    progressPercent < 60
                      ? 'rgba(255, 255, 255, 0.22)' // White foam of saponin
                      : 'rgba(6, 182, 212, 0.25)', // Pure crystal water
                }}
              >
                {/* Saponin foam bubbles rising */}
                {progressPercent < 70 && (
                  <>
                    <div className="absolute left-8 top-4 w-3.5 h-3.5 rounded-full bg-white/80 border border-white/60 anim-bubble-1" />
                    <div className="absolute right-10 top-6 w-4 h-4 rounded-full bg-white/70 border border-white/50 anim-bubble-2" />
                    <div className="absolute left-20 top-2 w-3 h-3 rounded-full bg-white/90 border border-white/70 anim-bubble-3" />
                  </>
                )}

                {/* Rubbing Hands & Quinoa Grains Illustration */}
                <div className="relative flex items-center justify-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-amber-800/80 border-2 border-amber-500/70 flex items-center justify-center text-lg shadow-md anim-batan-rock">
                    👐
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-xl">🌾</span>
                    <span className="text-[9px] font-bold text-amber-200 font-mono">
                      Quinua Real
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Saponin Removal Live Status */}
            <div className="mt-3 flex items-center gap-2">
              <span
                className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border transition font-mono ${
                  progressPercent < 60
                    ? 'bg-amber-950/80 border-amber-500/50 text-amber-300'
                    : 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
                }`}
              >
                {progressPercent < 60
                  ? `🧼 Fricción enérgica: Saponina expulsada (${100 - progressPercent}%)`
                  : '✨ ¡Agua 100% Cristalina! Saponina eliminada'}
              </span>
              <button
                onClick={handleManualInteraction}
                className="text-[10px] bg-amber-600/30 hover:bg-amber-600/50 text-amber-200 border border-amber-500/40 px-2 py-0.5 rounded-md active:scale-95 transition"
              >
                Frotar +
              </button>
            </div>
          </div>
        )}

        {/* SCENARIO 3: BATÁN AND GRANITE STONE CRUSHING (Chuño Picao, Tarwi crema, Pito) */}
        {step.animationType === 'batan_crushing' && (
          <div className="relative flex flex-col items-center justify-center w-full">
            {/* Batán Granite Base */}
            <div className="relative w-60 h-20 rounded-b-[40px] rounded-t-xl bg-gradient-to-r from-[#292624] via-[#383330] to-[#252220] border-2 border-stone-600/80 shadow-2xl flex items-center justify-center mt-8">
              <div className="absolute top-1 left-4 right-4 h-5 rounded-full bg-[#1c1917] border-t border-stone-500/40" />

              {/* Crushed Ingredient Particles */}
              <div className="absolute -top-3 z-10 flex items-center justify-center gap-1.5">
                {ingredientId === 'chuno_tunta' ? (
                  /* 4 Pieces of "Chuño Picao" */
                  <div className="flex items-center gap-1">
                    <span className="text-xs bg-[#362a22] border border-[#544336] text-amber-200 px-1.5 py-0.5 rounded shadow">
                      🥔 Trozo 1
                    </span>
                    <span className="text-xs bg-[#362a22] border border-[#544336] text-amber-200 px-1.5 py-0.5 rounded shadow">
                      🥔 Trozo 2
                    </span>
                    <span className="text-xs bg-[#362a22] border border-[#544336] text-amber-200 px-1.5 py-0.5 rounded shadow">
                      🥔 Trozo 3
                    </span>
                  </div>
                ) : (
                  /* Fine Pito Flour */
                  <div className="flex items-center gap-1 text-[10px] text-amber-300 font-mono bg-amber-950/80 border border-amber-600/60 px-2 py-0.5 rounded-full shadow">
                    <Sparkles className="w-3 h-3 text-amber-400" />
                    <span>Molienda en Frío: Pito Ultrafino</span>
                  </div>
                )}
              </div>

              {/* Upper Granite Stone ("Uña de Batán") with Rocking / Impact Animation */}
              <div
                className={`absolute -top-14 w-28 h-12 rounded-t-[35px] rounded-b-xl bg-gradient-to-b from-[#4d4743] via-[#3d3834] to-[#2b2724] border-2 border-stone-500 shadow-2xl flex items-center justify-center ${
                  isPlaying ? (ingredientId === 'chuno_tunta' ? 'anim-batan-impact' : 'anim-batan-rock') : ''
                }`}
              >
                <span className="text-[10px] font-bold text-stone-300 tracking-wider">
                  UÑA DE BATÁN
                </span>
              </div>
            </div>

            <div className="mt-4 text-[11px] text-amber-300 font-mono flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>
                {ingredientId === 'chuno_tunta'
                  ? 'Golpe certero sin triturar: conserva almidón RS3 esponjoso'
                  : 'Molienda en frío de granito: preserva vitaminas y ácidos grasos'}
              </span>
            </div>
          </div>
        )}

        {/* SCENARIO 4: CLAY ROASTING & TOASTING (Quinua, Cañahua, Maca) */}
        {step.animationType === 'clay_roasting' && (
          <div className="relative flex flex-col items-center justify-center w-full">
            {/* Fire embers glow underneath */}
            <div className="absolute bottom-2 w-48 h-8 rounded-full bg-gradient-to-r from-red-600/30 via-amber-500/50 to-orange-600/30 blur-md animate-pulse" />

            {/* Rising Steam Wisps */}
            <div className="absolute -top-3 flex items-center gap-3">
              <div className="w-1.5 h-7 rounded-full bg-stone-300/40 anim-steam-1" />
              <div className="w-2 h-9 rounded-full bg-amber-200/50 anim-steam-2" />
              <div className="w-1.5 h-6 rounded-full bg-stone-300/40 anim-steam-1" />
            </div>

            {/* Clay Pan (Tiesto de Barro) */}
            <div className="relative w-56 h-24 rounded-b-[45px] rounded-t-lg bg-gradient-to-b from-[#422216] via-[#2f170e] to-[#1a0c07] border-2 border-[#693320] shadow-2xl flex items-center justify-center p-3 overflow-hidden">
              <div className="absolute top-1 left-3 right-3 h-14 rounded-b-[35px] bg-[#221009] border-t border-[#783922] flex items-center justify-center">
                {/* Jumping crackling grains */}
                <div className="flex items-center justify-center gap-2">
                  <span className="text-lg anim-grain-1">🌾</span>
                  <span className="text-sm anim-grain-2">✨</span>
                  <span className="text-lg anim-grain-3">🌾</span>
                  <span className="text-sm anim-grain-1">✨</span>
                  <span className="text-lg anim-grain-2">🌾</span>
                </div>
              </div>
            </div>

            <div className="mt-3 text-[11px] text-amber-300/90 font-mono flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span>
                Tostado en tiesto: Despertando notas de avellana y digestibilidad ({progressPercent}%)
              </span>
            </div>
          </div>
        )}

        {/* SCENARIO 5: POPPING GRAIN & EMBRYO RELEASE (Quinua Al Dente) */}
        {step.animationType === 'popping_grain' && (
          <div className="relative flex flex-col items-center justify-center w-full">
            {/* Glowing Ring Embryo expanding */}
            <div className="relative w-28 h-28 rounded-full border-2 border-amber-400/80 anim-ring-pulse flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-600 via-amber-700 to-amber-900 border-2 border-amber-400 shadow-xl flex flex-col items-center justify-center text-center p-1">
                <span className="text-xl">🌾</span>
                <span className="text-[9px] font-bold text-amber-100 font-serif">Al Dente</span>
              </div>
            </div>

            <div className="mt-3 text-[11px] text-amber-300 font-mono flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>
                Anillo embrionario translúcido liberado • Proporción 1:2 perfecta
              </span>
            </div>
          </div>
        )}

        {/* SCENARIO 6: PEELING & PURIFYING (Tarwi, Chuño, Yacón) */}
        {step.animationType === 'peeling' && (
          <div className="relative flex flex-col items-center justify-center w-full">
            <div className="relative flex items-center justify-center gap-4">
              {/* Outer peel sliding off */}
              <div className="w-16 h-16 rounded-2xl bg-[#362920] border border-dashed border-stone-600 flex items-center justify-center opacity-60 text-xs text-stone-400">
                Cutícula
              </div>

              <div className="text-amber-400 text-lg">➔</div>

              {/* Pure Inner Core */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 border-2 border-amber-300 shadow-xl flex flex-col items-center justify-center text-white">
                <span className="text-lg">✨</span>
                <span className="text-[10px] font-bold">Núcleo Puro</span>
              </div>
            </div>

            <div className="mt-3 text-[11px] text-emerald-300 font-mono flex items-center gap-1.5">
              <Wind className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span>
                Purificación manual ancestral: 0% impurezas, 100% biodisponibilidad
              </span>
            </div>
          </div>
        )}
      </div>

      {/* STAGE FOOTER: PROGRESS STEP BAR & CULTURAL DETAIL */}
      <div className="z-10 space-y-2 border-t border-stone-800/80 pt-2.5">
        <div className="flex items-center justify-between text-[11px] text-stone-400">
          <span className="font-medium text-stone-300">
            Paso {step.stepNumber}: <strong className="text-amber-300">{step.title}</strong>
          </span>
          <span className="font-mono text-amber-400 font-bold">
            Tiempo recomendado: {step.durationLabel}
          </span>
        </div>

        {/* Animated Progress Bar */}
        <div className="w-full bg-stone-900 h-2 rounded-full overflow-hidden border border-stone-800">
          <div
            className="h-full rounded-full transition-all duration-300 bg-gradient-to-r from-rose-600 via-amber-500 to-emerald-400"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Nutritional Protection Badge */}
        <div className="flex items-center gap-1.5 text-[10.5px] text-stone-300 bg-black/40 px-2.5 py-1 rounded-xl border border-stone-800">
          <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
          <span>
            <strong className="text-amber-300">Beneficio Celular: </strong>
            {step.keyNutrientProtection}
          </span>
        </div>
      </div>
    </div>
  );
};
