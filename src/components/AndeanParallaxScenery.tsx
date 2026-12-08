import React, { useMemo } from 'react';
import { motion } from 'motion/react';

interface AndeanParallaxSceneryProps {
  scrollY: number;
  maxScroll: number;
  currentAltitude: number;
  totalPathHeight: number;
}

/**
 * AndeanParallaxScenery
 * Multi-layer atmospheric and mountain parallax system for the vertical altitudinal journey.
 *
 * Layers:
 * 1. Sky & Celestial Gradient (Amazonian emerald dusk -> Valley terracotta -> Altiplano cosmic night)
 * 2. Distant Cordillera Peaks (Illimani & Sajama silhouettes moving at 0.10x parallax)
 * 3. Mid Foothills & Terraces (Moving at 0.22x parallax)
 * 4. Microclimate Atmospheric Particles (spores in selva, pollen in valles, snow & wind streaks in altiplano)
 */
export const AndeanParallaxScenery: React.FC<AndeanParallaxSceneryProps> = ({
  scrollY,
  maxScroll,
  currentAltitude,
  totalPathHeight,
}) => {
  // Normalized progression (0 = 140m Amazonía, 1 = 4300m Altiplano)
  const progress = useMemo(() => {
    if (maxScroll <= 0) return 0;
    return Math.max(0, Math.min(1, scrollY / maxScroll));
  }, [scrollY, maxScroll]);

  // Parallax translation offsets
  const farMountainsY = scrollY * 0.12;
  const midFoothillsY = scrollY * 0.25;
  const cloudsY = scrollY * 0.42;

  // Sky colors interpolate with altitude
  const skyBackground = useMemo(() => {
    if (progress < 0.35) {
      // Piso 1: Tierras Bajas & Amazonía (Deep warm rainforest mist & sunrise emerald)
      return 'linear-gradient(to bottom, #062319 0%, #0d2e23 45%, #153e30 100%)';
    } else if (progress < 0.68) {
      // Piso 2: Valles Interandinos (Warm canyon clay, terracotta, and gold)
      return 'linear-gradient(to bottom, #1d1009 0%, #29160d 45%, #351e12 100%)';
    } else {
      // Piso 3: Altiplano Sagrado & Cumbres (Cosmic dark indigo, sharp violet night, starry expanse)
      return 'linear-gradient(to bottom, #0c0b1a 0%, #151228 45%, #1d1838 100%)';
    }
  }, [progress]);

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0"
      style={{ height: `${totalPathHeight}px` }}
      aria-hidden="true"
    >
      {/* 1. Dynamic Atmosphere Sky Canvas */}
      <div
        className="fixed inset-0 z-0 transition-colors duration-700 ease-out"
        style={{
          background: skyBackground,
          opacity: 0.95,
        }}
      />

      {/* Subtle Starfield & Southern Cross for Altiplano (Fades in at high altitude) */}
      <div
        className="fixed inset-0 z-0 transition-opacity duration-700 pointer-events-none"
        style={{
          opacity: Math.max(0, (progress - 0.55) * 2.2),
        }}
      >
        <div className="absolute top-12 left-1/4 w-1.5 h-1.5 bg-cyan-200 rounded-full animate-ping opacity-75" />
        <div className="absolute top-20 right-1/3 w-1 h-1 bg-white rounded-full opacity-80" />
        <div className="absolute top-36 left-1/2 w-1.5 h-1.5 bg-amber-200 rounded-full opacity-90 shadow-[0_0_8px_#fef08a]" />
        <div className="absolute top-48 right-1/4 w-2 h-2 bg-indigo-200 rounded-full opacity-95 shadow-[0_0_10px_#a5b4fc]" />
        {/* Chakana constellation hint */}
        <div className="absolute top-16 right-16 opacity-40 font-mono text-[9px] text-cyan-200 tracking-widest">
          ✦ CRUZ DEL SUR ✦
        </div>
      </div>

      {/* 2. Parallax Layer 1: Distant Snow-Capped Andean Cordillera Peaks (Slowest: 0.12x) */}
      <div
        className="absolute left-0 right-0 w-full pointer-events-none will-change-transform"
        style={{
          top: '80px',
          transform: `translateY(${farMountainsY}px)`,
        }}
      >
        <svg
          className="w-full h-80 sm:h-96 opacity-25 drop-shadow-[0_15px_25px_rgba(0,0,0,0.8)]"
          viewBox="0 0 1200 400"
          preserveAspectRatio="none"
          fill="none"
        >
          {/* Far Illimani & Sajama Mountain Outlines */}
          <path
            d="M0,380 L180,190 L260,250 L420,110 L510,180 L680,80 L760,160 L920,140 L1080,240 L1200,380 L1200,400 L0,400 Z"
            fill={progress > 0.6 ? '#221f42' : progress > 0.3 ? '#331d14' : '#102e23'}
          />
          {/* Glacier Snowcap Highlights */}
          <path
            d="M420,110 L380,160 L460,160 Z"
            fill="#f8fafc"
            opacity={progress > 0.4 ? '0.7' : '0.3'}
          />
          <path
            d="M680,80 L635,140 L725,140 Z"
            fill="#ffffff"
            opacity={progress > 0.4 ? '0.85' : '0.4'}
          />
          <path
            d="M920,140 L880,190 L960,190 Z"
            fill="#e2e8f0"
            opacity={progress > 0.4 ? '0.6' : '0.2'}
          />
        </svg>
      </div>

      {/* 3. Parallax Layer 2: Mid-distance Foothills, Valleys & Terraces (0.25x) */}
      <div
        className="absolute left-0 right-0 w-full pointer-events-none will-change-transform"
        style={{
          top: '320px',
          transform: `translateY(${midFoothillsY}px)`,
        }}
      >
        <svg
          className="w-full h-72 sm:h-80 opacity-30"
          viewBox="0 0 1200 350"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0,320 Q220,170 440,240 T880,180 T1200,300 L1200,350 L0,350 Z"
            fill={progress > 0.6 ? '#1b1730' : progress > 0.3 ? '#2c1910' : '#0e241c'}
          />
          {/* Terraced andenes horizontal contours */}
          <path
            d="M100,280 Q300,230 500,270 M600,240 Q800,200 1050,250"
            stroke="#f59e0b"
            strokeWidth="1.5"
            strokeDasharray="4 8"
            opacity="0.3"
          />
        </svg>
      </div>

      {/* 4. Parallax Layer 3: Drifting Alpine Mist & Cloud Waves (0.42x) */}
      <div
        className="absolute left-0 right-0 w-full pointer-events-none will-change-transform"
        style={{
          top: '550px',
          transform: `translateY(${cloudsY}px)`,
        }}
      >
        <div className="w-full flex justify-between px-6 opacity-25">
          <motion.div
            animate={{ x: [0, 45, 0] }}
            transition={{ repeat: Infinity, duration: 18, ease: 'easeInOut' }}
            className="w-48 sm:w-64 h-16 bg-white/20 blur-xl rounded-full"
          />
          <motion.div
            animate={{ x: [0, -60, 0] }}
            transition={{ repeat: Infinity, duration: 24, ease: 'easeInOut' }}
            className="w-60 sm:w-80 h-20 bg-amber-200/15 blur-2xl rounded-full"
          />
        </div>
      </div>

      {/* 5. Altitudinal Particle System (Reacts dynamically to current altitude) */}
      <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
        {/* Tierras Bajas: Tropical Bioluminescent Fireflies / Spores */}
        {currentAltitude <= 1400 && (
          <>
            <motion.div
              animate={{
                y: [0, -80, 0],
                x: [0, 25, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              className="absolute bottom-1/4 left-1/6 w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]"
            />
            <motion.div
              animate={{
                y: [0, -110, 0],
                x: [0, -35, 0],
                opacity: [0.1, 0.7, 0.1],
              }}
              transition={{ repeat: Infinity, duration: 8, delay: 2, ease: 'easeInOut' }}
              className="absolute bottom-1/3 right-1/4 w-1.5 h-1.5 rounded-full bg-teal-300 shadow-[0_0_8px_#5eead4]"
            />
          </>
        )}

        {/* Valles: Floating Pollen & Cantuta Blossom Petals */}
        {currentAltitude > 1400 && currentAltitude < 3200 && (
          <>
            <motion.div
              animate={{
                y: [0, 140],
                x: [0, 50, -30],
                rotate: [0, 180],
                opacity: [0, 0.7, 0],
              }}
              transition={{ repeat: Infinity, duration: 9, ease: 'linear' }}
              className="absolute top-1/4 left-1/5 text-xs opacity-70"
            >
              🌸
            </motion.div>
            <motion.div
              animate={{
                y: [0, 160],
                x: [0, -40, 20],
                opacity: [0, 0.8, 0],
              }}
              transition={{ repeat: Infinity, duration: 7, delay: 3, ease: 'linear' }}
              className="absolute top-1/3 right-1/5 w-1.5 h-1.5 rounded-full bg-amber-300/80 shadow-[0_0_6px_#fde047]"
            />
          </>
        )}

        {/* Altiplano & Cumbres: Drifting Snow Flurries & Alpine Wind Gusts */}
        {currentAltitude >= 3200 && (
          <>
            <motion.div
              animate={{
                x: [-120, 260],
                y: [0, 70],
                opacity: [0, 0.85, 0],
              }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
              className="absolute top-24 left-1/4 w-28 h-0.5 bg-gradient-to-r from-transparent via-cyan-200/60 to-transparent blur-2xs"
            />
            <motion.div
              animate={{
                x: [160, -220],
                y: [0, 90],
                opacity: [0, 0.75, 0],
              }}
              transition={{ repeat: Infinity, duration: 4.2, delay: 1.5, ease: 'easeInOut' }}
              className="absolute top-44 right-1/6 w-36 h-0.5 bg-gradient-to-r from-transparent via-white/70 to-transparent blur-2xs"
            />
            <motion.div
              animate={{
                y: [0, 200],
                x: [0, 30, -20],
                opacity: [0, 0.9, 0],
              }}
              transition={{ repeat: Infinity, duration: 5, ease: 'linear' }}
              className="absolute top-16 left-1/3 text-[11px] opacity-75"
            >
              ❄️
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
};
