import React from 'react';
import { motion } from 'motion/react';
import { Cloud, Mountain, Wind, AlertCircle } from 'lucide-react';

export interface RetroSceneryProps {
  segmentId: string;
  nodeIndexInSegment: number;
  nodeXPercent: number;
  sectorId: string;
}

// Scenery items by ecological biome
const BIOME_SCENERY = {
  'biome-lowlands': [
    {
      emoji: '🌴',
      label: 'Palmera de Asaí',
      retroClass: 'drop-shadow-[0_4px_6px_rgba(6,78,59,0.7)]',
      swayDuration: 3.2,
      scale: 1.1,
    },
    {
      emoji: '🌳',
      label: 'Castaño Gigante',
      retroClass: 'drop-shadow-[0_4px_6px_rgba(20,83,45,0.7)]',
      swayDuration: 4.5,
      scale: 1.2,
    },
    {
      emoji: '🌿',
      label: 'Helecho Amazónico',
      retroClass: 'drop-shadow-[0_2px_4px_rgba(6,95,70,0.6)]',
      swayDuration: 2.8,
      scale: 0.95,
    },
    {
      emoji: '🌺',
      label: 'Flor Tropical',
      retroClass: 'drop-shadow-[0_2px_4px_rgba(159,18,57,0.6)]',
      swayDuration: 3.6,
      scale: 0.9,
    },
    {
      emoji: '🦋',
      label: 'Mariposa Morfo',
      retroClass: 'drop-shadow-[0_2px_4px_rgba(2,132,199,0.7)]',
      swayDuration: 2.2,
      scale: 0.85,
    },
    {
      emoji: '🪷',
      label: 'Victoria Amazónica',
      retroClass: 'drop-shadow-[0_2px_4px_rgba(13,148,136,0.6)]',
      swayDuration: 3.8,
      scale: 1.0,
    },
    {
      emoji: '🌴',
      label: 'Palmar del Pantanal',
      retroClass: 'drop-shadow-[0_4px_6px_rgba(6,78,59,0.7)]',
      swayDuration: 3.0,
      scale: 1.05,
    },
  ],

  'biome-valleys': [
    {
      emoji: '🌵',
      label: 'Cactus de Valle',
      retroClass: 'drop-shadow-[0_4px_6px_rgba(120,53,15,0.7)]',
      swayDuration: 4.2,
      scale: 1.05,
    },
    {
      emoji: '🌾',
      label: 'Arbusto de Molle',
      retroClass: 'drop-shadow-[0_3px_5px_rgba(180,83,9,0.6)]',
      swayDuration: 3.1,
      scale: 0.95,
    },
    {
      emoji: '🌸',
      label: 'Cantuta Tricolor',
      retroClass: 'drop-shadow-[0_3px_5px_rgba(225,29,72,0.6)]',
      swayDuration: 2.9,
      scale: 0.9,
    },
    {
      emoji: '🧱',
      label: 'Terraza Agrícola (Tacana)',
      retroClass: 'drop-shadow-[0_2px_4px_rgba(68,64,60,0.8)]',
      swayDuration: 5.0,
      scale: 1.0,
    },
    {
      emoji: '🪶',
      label: 'Colibrí de Quebrada',
      retroClass: 'drop-shadow-[0_2px_4px_rgba(14,165,233,0.7)]',
      swayDuration: 2.1,
      scale: 0.85,
    },
    {
      emoji: '🌵',
      label: 'Cactácea de Cinti',
      retroClass: 'drop-shadow-[0_4px_6px_rgba(120,53,15,0.7)]',
      swayDuration: 4.0,
      scale: 1.1,
    },
    {
      emoji: '🌾',
      label: 'Pasto Nativo de Valle',
      retroClass: 'drop-shadow-[0_3px_5px_rgba(180,83,9,0.6)]',
      swayDuration: 3.4,
      scale: 0.9,
    },
  ],

  'biome-highlands': [
    {
      emoji: '🌲',
      label: 'Queñual de Altura',
      retroClass: 'drop-shadow-[0_4px_8px_rgba(88,28,135,0.7)]',
      swayDuration: 4.5,
      scale: 1.15,
    },
    {
      emoji: '🌾',
      label: 'Paja Brava / Ichu',
      retroClass: 'drop-shadow-[0_3px_5px_rgba(202,138,4,0.6)]',
      swayDuration: 2.6,
      scale: 1.0,
    },
    {
      emoji: '⛰️',
      label: 'Roca Andina Sagrada',
      retroClass: 'drop-shadow-[0_4px_8px_rgba(28,25,23,0.9)]',
      swayDuration: 6.0,
      scale: 1.2,
    },
    {
      emoji: '🦙',
      label: 'Vicuña Altiplánica',
      retroClass: 'drop-shadow-[0_3px_6px_rgba(154,52,18,0.7)]',
      swayDuration: 3.5,
      scale: 1.0,
    },
    {
      emoji: '🌲',
      label: 'Bosque de Polylepis',
      retroClass: 'drop-shadow-[0_4px_8px_rgba(88,28,135,0.7)]',
      swayDuration: 4.8,
      scale: 1.1,
    },
    {
      emoji: '🪨',
      label: 'Aparapita de Puna',
      retroClass: 'drop-shadow-[0_3px_6px_rgba(41,37,36,0.9)]',
      swayDuration: 5.5,
      scale: 0.95,
    },
    {
      emoji: '🌾',
      label: 'Ichu Dorado del Salar',
      retroClass: 'drop-shadow-[0_3px_5px_rgba(202,138,4,0.6)]',
      swayDuration: 2.8,
      scale: 1.05,
    },
  ],
};

/**
 * RetroFlankingScenery
 * Flanks the serpentine trail with native flora, fauna, and landscape elements.
 */
export const RetroFlankingScenery: React.FC<RetroSceneryProps> = ({
  segmentId,
  nodeIndexInSegment,
  nodeXPercent,
}) => {
  const normalizedKey =
    segmentId === 'piso_1_amazonia' || segmentId === 'biome-lowlands'
      ? 'biome-lowlands'
      : segmentId === 'piso_2_valles' || segmentId === 'biome-valleys'
      ? 'biome-valleys'
      : 'biome-highlands';

  const items = BIOME_SCENERY[normalizedKey] || BIOME_SCENERY['biome-lowlands'];
  const item = items[nodeIndexInSegment % items.length];

  // Determine flanking position opposite to node position
  const isNodeOnLeft = nodeXPercent < 45;
  const isNodeOnRight = nodeXPercent > 55;

  // Opposite side or flank placement
  const flankPositionClass = isNodeOnLeft
    ? 'right-3 sm:right-6'
    : isNodeOnRight
    ? 'left-3 sm:left-6'
    : nodeIndexInSegment % 2 === 0
    ? 'left-3 sm:left-6'
    : 'right-3 sm:right-6';

  return (
    <div
      className={`absolute top-1/2 -translate-y-1/2 ${flankPositionClass} pointer-events-none z-0 hidden xs:flex flex-col items-center select-none`}
      aria-hidden="true"
    >
      <motion.div
        animate={{
          rotate: [-2, 3, -2],
          y: [-1, 2, -1],
        }}
        transition={{
          repeat: Infinity,
          duration: item.swayDuration,
          ease: 'easeInOut',
        }}
        className="flex flex-col items-center opacity-85 hover:opacity-100 transition-opacity"
      >
        <span
          className={`text-2xl sm:text-3xl filter ${item.retroClass} leading-none`}
          style={{ transform: `scale(${item.scale})` }}
        >
          {item.emoji}
        </span>
        <span className="text-[8.5px] font-mono font-bold tracking-tight text-stone-400/80 bg-stone-950/80 px-1 rounded-sm mt-0.5 whitespace-nowrap border border-stone-800/60">
          {item.label}
        </span>
      </motion.div>
    </div>
  );
};

/**
 * DynamicHighAltitudeFog
 * Renders realistic dynamic high-altitude fog, low O2 atmospheric warning,
 * and drifting retro pixel clouds for Piso 3 (Altiplano Sagrado).
 */
export const DynamicHighAltitudeFog: React.FC = () => {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl z-1 select-none"
      aria-hidden="true"
    >
      {/* 1. Low Oxygen Ambient Gradient Layer */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/25 via-purple-950/20 to-transparent mix-blend-screen" />

      {/* 2. Low O2 Altitude Badge */}
      <div className="absolute top-2 left-3 sm:left-4 z-20 flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-indigo-950/90 border border-indigo-500/40 shadow-sm backdrop-blur-xs">
        <Wind className="w-3 h-3 text-cyan-300 animate-pulse" />
        <span className="text-[9px] font-mono font-bold text-cyan-200 tracking-wider">
          PUNA ALTA • 3.800+ msnm • Hipoxia Natural
        </span>
      </div>

      {/* 3. Drifting Pixel Mist Fog Patches */}
      <motion.div
        animate={{
          x: ['-5%', '5%', '-5%'],
          opacity: [0.22, 0.38, 0.22],
        }}
        transition={{
          repeat: Infinity,
          duration: 16,
          ease: 'easeInOut',
        }}
        className="absolute -top-6 -left-10 w-[120%] h-36 bg-gradient-to-r from-transparent via-cyan-100/10 to-transparent blur-xl pointer-events-none"
      />

      <motion.div
        animate={{
          x: ['5%', '-8%', '5%'],
          opacity: [0.18, 0.32, 0.18],
        }}
        transition={{
          repeat: Infinity,
          duration: 22,
          ease: 'easeInOut',
        }}
        className="absolute top-1/3 -right-10 w-[115%] h-32 bg-gradient-to-l from-transparent via-purple-200/10 to-transparent blur-xl pointer-events-none"
      />

      {/* 4. Floating Horizontal Retro Clouds */}
      <motion.div
        initial={{ x: '-20%' }}
        animate={{ x: '110%' }}
        transition={{
          repeat: Infinity,
          duration: 38,
          ease: 'linear',
        }}
        className="absolute top-10 flex items-center gap-1 opacity-40 text-stone-300"
      >
        <Cloud className="w-8 h-8 fill-stone-300/30 text-stone-200 drop-shadow-md" />
        <span className="text-[9px] font-mono text-stone-400">☁️ viento frío</span>
      </motion.div>

      <motion.div
        initial={{ x: '-30%' }}
        animate={{ x: '110%' }}
        transition={{
          repeat: Infinity,
          duration: 48,
          delay: 14,
          ease: 'linear',
        }}
        className="absolute top-2/3 flex items-center gap-1 opacity-35 text-stone-300"
      >
        <Cloud className="w-11 h-11 fill-cyan-200/20 text-cyan-100 drop-shadow-md" />
        <span className="text-[9px] font-mono text-cyan-300">☁️ neblina de altura</span>
      </motion.div>
    </div>
  );
};
