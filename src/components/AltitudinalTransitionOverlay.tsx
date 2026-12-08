import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wind, ArrowUp, ArrowDown, Mountain, Compass } from 'lucide-react';
import { AltitudinalDirection } from '../utils/andeanWindAudio';

export interface AltitudinalTransitionData {
  direction: AltitudinalDirection;
  fromFloorName: string;
  toFloorName: string;
  targetAltitudeMeters: number;
  targetAltitudeDisplay: string;
  biomeEmoji: string;
  themeColor: string;
  stats: {
    oxygen: number;
    windSpeedKmH: number;
    temperatureC: number;
  };
}

interface AltitudinalTransitionOverlayProps {
  transitionData: AltitudinalTransitionData | null;
}

/**
 * AltitudinalTransitionOverlay
 * Renders cinematic wind streak particles, dynamic altimeter readings,
 * and directional travel HUD while transitioning between Andean ecological floors.
 */
export const AltitudinalTransitionOverlay: React.FC<AltitudinalTransitionOverlayProps> = ({
  transitionData,
}) => {
  return (
    <AnimatePresence>
      {transitionData && (
        <motion.div
          key="altitudinal-transition-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 pointer-events-none flex flex-col items-center justify-center overflow-hidden"
          aria-live="polite"
        >
          {/* 1. Atmospheric Wind Streak Particles */}
          <div className="absolute inset-0 overflow-hidden">
            {/* Rapid Wind Streaks flying in the direction of the journey */}
            {Array.from({ length: 12 }).map((_, i) => {
              const isAscending = transitionData.direction === 'up';
              const randomLeft = 8 + (i * 8.5) % 84;
              const randomDelay = (i * 0.08) % 0.45;
              const randomWidth = 1 + (i % 3);
              const randomHeight = 80 + (i * 22) % 180;

              return (
                <motion.div
                  key={`wind-streak-${i}`}
                  initial={{
                    y: isAscending ? 500 : -500,
                    x: (i % 2 === 0 ? 1 : -1) * (15 + i * 5),
                    opacity: 0,
                  }}
                  animate={{
                    y: isAscending ? -600 : 600,
                    x: (i % 2 === 0 ? -1 : 1) * 35,
                    opacity: [0, 0.75, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.75,
                    delay: randomDelay,
                    ease: 'easeInOut',
                  }}
                  style={{
                    left: `${randomLeft}%`,
                    width: `${randomWidth}px`,
                    height: `${randomHeight}px`,
                  }}
                  className={`absolute rounded-full blur-2xs ${
                    isAscending
                      ? 'bg-gradient-to-t from-transparent via-cyan-200 to-transparent'
                      : 'bg-gradient-to-b from-transparent via-amber-200 to-transparent'
                  }`}
                />
              );
            })}
          </div>

          {/* 2. Central Travel HUD Badge */}
          <motion.div
            initial={{ scale: 0.85, y: transitionData.direction === 'up' ? 24 : -24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: transitionData.direction === 'up' ? -20 : 20, opacity: 0 }}
            transition={{ type: 'spring', damping: 22, stiffness: 260 }}
            className="relative px-6 py-4 rounded-3xl bg-[#120d09]/95 backdrop-blur-xl border-2 border-amber-500/60 shadow-[0_20px_50px_rgba(0,0,0,0.9)] max-w-sm w-[90%] flex flex-col items-center text-center space-y-2.5 z-10"
          >
            {/* Top Indicator & Direction */}
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400">
              <Wind className="w-4 h-4 animate-spin text-amber-400" style={{ animationDuration: '3s' }} />
              <span className="tracking-wider uppercase">
                {transitionData.direction === 'up' ? 'Ascendiendo pisos' : 'Descendiendo pisos'}
              </span>
              <div
                className={`p-1 rounded-full ${
                  transitionData.direction === 'up'
                    ? 'bg-cyan-500/20 text-cyan-300'
                    : 'bg-amber-500/20 text-amber-300'
                }`}
              >
                {transitionData.direction === 'up' ? (
                  <ArrowUp className="w-3.5 h-3.5 animate-bounce" />
                ) : (
                  <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                )}
              </div>
            </div>

            {/* Destination Floor & Altitude */}
            <div className="space-y-0.5">
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl">{transitionData.biomeEmoji}</span>
                <h2 className="text-lg sm:text-xl font-black font-display text-stone-100">
                  {transitionData.toFloorName}
                </h2>
              </div>
              <div className="flex items-center justify-center gap-1.5 text-base font-mono font-extrabold text-amber-300">
                <Mountain className="w-4 h-4 text-amber-400" />
                <span>{transitionData.targetAltitudeDisplay}</span>
              </div>
            </div>

            {/* Atmospheric Telemetry */}
            <div className="grid grid-cols-3 gap-2 w-full pt-2 border-t border-[#2b1f17] text-[11px] font-mono text-stone-300">
              <div className="flex flex-col items-center bg-black/40 py-1 px-1.5 rounded-xl">
                <span className="text-stone-500 text-[9px] uppercase">Oxígeno</span>
                <span className="font-bold text-cyan-300">{transitionData.stats.oxygen}%</span>
              </div>
              <div className="flex flex-col items-center bg-black/40 py-1 px-1.5 rounded-xl">
                <span className="text-stone-500 text-[9px] uppercase">Viento</span>
                <span className="font-bold text-amber-300">
                  {transitionData.stats.windSpeedKmH} km/h
                </span>
              </div>
              <div className="flex flex-col items-center bg-black/40 py-1 px-1.5 rounded-xl">
                <span className="text-stone-500 text-[9px] uppercase">Temperatura</span>
                <span className="font-bold text-rose-300">
                  {transitionData.stats.temperatureC}°C
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-[10px] text-stone-400 font-sans italic">
              <Compass className="w-3 h-3 text-amber-400" />
              <span>Transición altitudinal en curso...</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
