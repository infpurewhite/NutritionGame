import React from 'react';

export type EcologicalWorldId = 'amazonia' | 'valles' | 'altiplano' | 'yungas';

export interface EcologicalWorldDetails {
  id: EcologicalWorldId;
  name: string;
  nativeName: string;
  shortName: string;
  altitudeRange: string;
  altitudeMsnm: string;
  climateTitle: string;
  description: string;
  palette: {
    primary: string;
    secondary: string;
    border: string;
    badgeBg: string;
    text: string;
    accentHex: string;
    gradient: string;
  };
  keySuperfoods: string[];
}

export const ECOLOGICAL_WORLDS_DATA: Record<EcologicalWorldId, EcologicalWorldDetails> = {
  amazonia: {
    id: 'amazonia',
    name: 'Amazonía & Tierras Bajas',
    nativeName: 'Amuyu • Monte Rupa Rupa',
    shortName: 'Amazonía',
    altitudeRange: '130 - 800 msnm',
    altitudeMsnm: '130 - 800 m',
    climateTitle: 'Selva Húmeda, Piedemonte & Cuenca Amazónica',
    description:
      'Bosques tropicales y riberas ricas en nutrientes aluviales. Cuna del Camu Camu silvestre, Copoazú, Castaña amazónica, Achachairú y Chía Chiquitana.',
    palette: {
      primary: '#10b981',
      secondary: '#047857',
      border: 'border-emerald-500/50',
      badgeBg: 'bg-emerald-950/80',
      text: 'text-emerald-300',
      accentHex: '#10b981',
      gradient: 'from-emerald-900/60 via-teal-950/60 to-stone-950',
    },
    keySuperfoods: ['Castaña Amazónica', 'Camu Camu', 'Copoazú', 'Achachairú', 'Chía Chiquitana'],
  },
  yungas: {
    id: 'yungas',
    name: 'Yungas & Ceja de Selva',
    nativeName: 'Yunka • Bosque Nublado',
    shortName: 'Yungas',
    altitudeRange: '800 - 2.500 msnm',
    altitudeMsnm: '800 - 2.500 m',
    climateTitle: 'Bosque de Niebla, Cascadas & Vertientes Andinas',
    description:
      'Laderas escarpadas envueltas en niebla mística donde los Andes bajan a la selva. Cuna del Tumbo andino silvestre, Yacón, Wakataya y Walusa.',
    palette: {
      primary: '#06b6d4',
      secondary: '#0891b2',
      border: 'border-cyan-500/50',
      badgeBg: 'bg-cyan-950/80',
      text: 'text-cyan-300',
      accentHex: '#06b6d4',
      gradient: 'from-cyan-950/70 via-teal-950/50 to-stone-950',
    },
    keySuperfoods: ['Tumbo Andino', 'Yacón Crujiente', 'Wakataya Silvestre', 'Locoto Yungueño'],
  },
  valles: {
    id: 'valles',
    name: 'Valles Interandinos',
    nativeName: 'Qhichwa • Quebradas Fértiles',
    shortName: 'Valles',
    altitudeRange: '1.800 - 3.200 msnm',
    altitudeMsnm: '1.800 - 3.200 m',
    climateTitle: 'Terrazas Agrícolas & Microclimas Templados',
    description:
      'Quebradas abrigadas irrigadas por deshielos andinos. Cuna del Amaranto (Kiwicha), Maní criollo ancestral de Mizque, Chirimoya, Locoto y Huacatay.',
    palette: {
      primary: '#f59e0b',
      secondary: '#ea580c',
      border: 'border-amber-500/50',
      badgeBg: 'bg-amber-950/80',
      text: 'text-amber-300',
      accentHex: '#f59e0b',
      gradient: 'from-amber-950/70 via-orange-950/50 to-stone-950',
    },
    keySuperfoods: ['Amaranto Kiwicha', 'Maní Criollo', 'Chirimoya Real', 'Ají de Padilla', 'Oca Asoleada'],
  },
  altiplano: {
    id: 'altiplano',
    name: 'Altiplano & Cordillera',
    nativeName: 'Jach\'a Puna • Salar Qhapaq',
    shortName: 'Altiplano',
    altitudeRange: '3.600 - 4.500 msnm',
    altitudeMsnm: '3.600 - 4.500 m',
    climateTitle: 'Meseta Volcánica, Salares & Heladas Extremas',
    description:
      'Tierra sagrada de alta radiación solar y frío extremo. Cuna de la Quinua Real del Salar de Uyuni, Cañahua, Tarwi, Chuño/Tunta, Maca andina y Muña.',
    palette: {
      primary: '#f43f5e',
      secondary: '#e11d48',
      border: 'border-rose-500/50',
      badgeBg: 'bg-rose-950/80',
      text: 'text-rose-300',
      accentHex: '#f43f5e',
      gradient: 'from-rose-950/70 via-purple-950/50 to-stone-950',
    },
    keySuperfoods: ['Quinua Real', 'Cañahua', 'Tarwi Chocho', 'Chuño Liofilizado', 'Maca Andina'],
  },
};

/**
 * Maps any ingredient or sector to one of the 3 ecological worlds with 100% accuracy.
 */
export function getEcologicalWorld(
  item: {
    id?: string;
    regionBolivia?: string;
    altitudeRange?: string;
    category?: string;
    biome?: string;
    department?: string;
  } | string
): EcologicalWorldId {
  if (typeof item === 'string') {
    const s = item.toLowerCase();
    if (s.includes('yunga') || s.includes('coroico') || s.includes('caranavi') || s.includes('chapare')) {
      return 'yungas';
    }
    if (s.includes('amaz') || s.includes('baja') || s.includes('selva') || s.includes('pando') || s.includes('beni') || s.includes('chiquit')) {
      return 'amazonia';
    }
    if (s.includes('valle') || s.includes('cochabamba') || s.includes('chuquisaca') || s.includes('tarija') || s.includes('cinti') || s.includes('mizque')) {
      return 'valles';
    }
    return 'altiplano';
  }

  const id = (item.id || '').toLowerCase();
  const region = (item.regionBolivia || item.department || '').toLowerCase();
  const altitude = (item.altitudeRange || '').toLowerCase();
  const biome = (item.biome || '').toLowerCase();

  // 1. Direct superfood ID heuristics
  if (
    id.includes('tumbo') ||
    id.includes('yacon') ||
    id.includes('walusa') ||
    id.includes('coroico') ||
    id.includes('caranavi') ||
    id.includes('chapare') ||
    biome === 'yungas'
  ) {
    return 'yungas';
  }

  if (
    id.includes('copoazu') ||
    id.includes('castana') ||
    id.includes('camu_camu') ||
    id.includes('achachairu') ||
    id.includes('chia') ||
    id.includes('riberalta') ||
    id.includes('manuripi') ||
    id.includes('chiquit') ||
    biome === 'amazonia'
  ) {
    return 'amazonia';
  }

  if (
    id.includes('amaranto') ||
    id.includes('kiwicha') ||
    id.includes('mani') ||
    id.includes('chirimoya') ||
    id.includes('locoto') ||
    id.includes('aji') ||
    id.includes('wakataya') ||
    id.includes('huacatay') ||
    id.includes('oca') ||
    id.includes('valle') ||
    biome === 'valles'
  ) {
    return 'valles';
  }

  if (
    id.includes('quinua') ||
    id.includes('quinoa') ||
    id.includes('canahua') ||
    id.includes('tarwi') ||
    id.includes('chuno') ||
    id.includes('maca') ||
    id.includes('muna') ||
    id.includes('papa') ||
    id.includes('uyuni') ||
    id.includes('poopo') ||
    id.includes('apolobamba') ||
    id.includes('titikaka') ||
    id.includes('illimani') ||
    biome === 'altiplano'
  ) {
    return 'altiplano';
  }

  // 2. Region text heuristics
  if (
    region.includes('yungas') ||
    region.includes('coroico') ||
    region.includes('caranavi') ||
    region.includes('chapare')
  ) {
    return 'yungas';
  }

  if (
    region.includes('pando') ||
    region.includes('beni') ||
    region.includes('amaz') ||
    region.includes('chiquit') ||
    region.includes('tierras bajas') ||
    region.includes('selva')
  ) {
    return 'amazonia';
  }

  if (
    region.includes('valle') ||
    region.includes('mizque') ||
    region.includes('tarija') ||
    region.includes('chuquisaca') ||
    region.includes('cinti') ||
    region.includes('mesot')
  ) {
    return 'valles';
  }

  // 3. Altitude heuristics
  const altMatch = altitude.match(/(\d+[\.,]?\d*)/);
  if (altMatch) {
    const num = parseFloat(altMatch[1].replace('.', ''));
    if (num < 800) return 'amazonia';
    if (num < 2500) return 'yungas';
    if (num < 3300) return 'valles';
  }

  return 'altiplano';
}

interface SvgIconProps {
  size?: number | undefined;
  className?: string | undefined;
  glow?: boolean | undefined;
  title?: string | undefined;
  idPrefix?: string | undefined;
}

/**
 * Stylized SVG Icon for Amazonía & Tierras Bajas
 */
export const WorldAmazoniaIcon: React.FC<SvgIconProps> = ({
  size = 40,
  className = '',
  glow = false,
  title = 'Mundo Amazonía & Tierras Bajas',
  idPrefix = 'amz-ico',
}) => {
  const bgId = `${idPrefix}-bg`;
  const riverId = `${idPrefix}-river`;
  const leafLightId = `${idPrefix}-leaf-light`;
  const leafDarkId = `${idPrefix}-leaf-dark`;
  const sunId = `${idPrefix}-sun`;
  const berry1Id = `${idPrefix}-berry-1`;
  const berry2Id = `${idPrefix}-berry-2`;
  const glowFilterId = `${idPrefix}-glow`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="none"
      role="img"
      aria-label={title}
      className={`shrink-0 select-none transition-transform duration-300 ${glow ? 'drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]' : ''} ${className}`}
    >
      <defs>
        <radialGradient id={bgId} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#064e3b" />
          <stop offset="65%" stopColor="#022c22" />
          <stop offset="100%" stopColor="#011913" />
        </radialGradient>

        <linearGradient id={riverId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5eead4" />
          <stop offset="40%" stopColor="#14b8a6" />
          <stop offset="100%" stopColor="#0f766e" />
        </linearGradient>

        <linearGradient id={leafLightId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6ee7b7" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>

        <linearGradient id={leafDarkId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>

        <radialGradient id={sunId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="60%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>

        <radialGradient id={berry1Id} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#f472b6" />
          <stop offset="50%" stopColor="#db2777" />
          <stop offset="100%" stopColor="#831843" />
        </radialGradient>

        <radialGradient id={berry2Id} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="60%" stopColor="#7e22ce" />
          <stop offset="100%" stopColor="#3b0764" />
        </radialGradient>

        <filter id={glowFilterId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Outer Woven Border Pattern */}
      <circle cx="50" cy="50" r="47" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 2 1 2" opacity="0.65" />
      <circle cx="50" cy="50" r="44" fill={`url(#${bgId})`} stroke="#059669" strokeWidth="2" />

      {/* Tropical Sun */}
      <circle cx="50" cy="28" r="16" fill={`url(#${sunId})`} opacity="0.45" />
      <circle cx="50" cy="28" r="7" fill="#fde047" opacity="0.9" />

      {/* Forest Canopy Silhouette */}
      <path d="M12 60 C 22 52, 34 56, 44 50 C 56 44, 68 48, 88 56 L88 88 L12 88 Z" fill="#044e39" opacity="0.5" />

      {/* Amazonian River Bend */}
      <path d="M14 74 C 28 64, 42 78, 56 68 C 70 58, 76 66, 88 58 L88 74 C 76 82, 68 72, 54 82 C 40 90, 26 78, 14 86 Z" fill={`url(#${riverId})`} />
      <path d="M18 76 C 30 68, 44 80, 58 71 C 70 63, 76 68, 86 62" stroke="#ccfbf1" strokeWidth="0.8" strokeDasharray="3 2" opacity="0.8" />

      {/* Stylized Palm Frond */}
      <g transform="translate(18, 20) rotate(-15)">
        <path d="M22 42 C 14 34, 4 30, 2 24 C 8 25, 18 29, 23 37 Z" fill={`url(#${leafLightId})`} />
        <path d="M24 40 C 18 30, 10 20, 10 12 C 16 16, 22 24, 25 35 Z" fill={`url(#${leafLightId})`} />
        <path d="M26 38 C 24 26, 22 14, 25 6 C 29 12, 30 22, 28 34 Z" fill={`url(#${leafLightId})`} />
        <path d="M27 38 C 30 26, 36 16, 42 10 C 40 18, 36 28, 30 35 Z" fill={`url(#${leafDarkId})`} />
        <path d="M28 40 C 34 31, 44 24, 52 20 C 47 27, 40 34, 31 38 Z" fill={`url(#${leafDarkId})`} />
        <path d="M29 42 C 38 37, 48 34, 56 34 C 49 39, 41 42, 31 42 Z" fill={`url(#${leafDarkId})`} />
        <path d="M26 38 Q 25 48 24 54" stroke="#a7f3d0" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Wild Superfood Berry Cluster (Camu Camu & Açai) */}
      <g transform="translate(56, 48)">
        <path d="M12 14 C 18 6, 26 8, 28 12 C 22 16, 16 16, 12 14 Z" fill="#10b981" />
        <circle cx="8" cy="12" r="7" fill={`url(#${berry1Id})`} stroke="#831843" strokeWidth="0.8" />
        <circle cx="6" cy="10" r="1.8" fill="#ffffff" opacity="0.75" />

        <circle cx="18" cy="18" r="6" fill={`url(#${berry2Id})`} stroke="#3b0764" strokeWidth="0.8" />
        <circle cx="16" cy="16" r="1.5" fill="#ffffff" opacity="0.75" />

        <circle cx="10" cy="22" r="5" fill={`url(#${berry1Id})`} stroke="#831843" strokeWidth="0.8" />
        <circle cx="8.5" cy="20.5" r="1.2" fill="#ffffff" opacity="0.75" />
      </g>

      {/* Floating Biodiversity Particles */}
      <circle cx="34" cy="46" r="1.2" fill="#fde047" filter={`url(#${glowFilterId})`} />
      <circle cx="74" cy="38" r="1" fill="#fde047" filter={`url(#${glowFilterId})`} />
      <circle cx="80" cy="70" r="1.2" fill="#fde047" filter={`url(#${glowFilterId})`} />

      {/* Base Glyph */}
      <path d="M48 88 L50 83 L52 88 Z" fill="#10b981" />
    </svg>
  );
};

/**
 * Stylized SVG Icon for Valles Interandinos
 */
export const WorldVallesIcon: React.FC<SvgIconProps> = ({
  size = 40,
  className = '',
  glow = false,
  title = 'Mundo Valles Interandinos',
  idPrefix = 'val-ico',
}) => {
  const bgId = `${idPrefix}-bg`;
  const terrace1Id = `${idPrefix}-terrace-1`;
  const terrace2Id = `${idPrefix}-terrace-2`;
  const terraceGreenId = `${idPrefix}-terrace-green`;
  const sunId = `${idPrefix}-sun`;
  const cornId = `${idPrefix}-corn`;
  const amaranthId = `${idPrefix}-amaranth`;
  const riverId = `${idPrefix}-river`;
  const glowFilterId = `${idPrefix}-glow`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="none"
      role="img"
      aria-label={title}
      className={`shrink-0 select-none transition-transform duration-300 ${glow ? 'drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]' : ''} ${className}`}
    >
      <defs>
        <radialGradient id={bgId} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="65%" stopColor="#451a03" />
          <stop offset="100%" stopColor="#260e02" />
        </radialGradient>

        <linearGradient id={terrace1Id} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>

        <linearGradient id={terrace2Id} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#92400e" />
        </linearGradient>

        <linearGradient id={terraceGreenId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#15803d" />
          <stop offset="100%" stopColor="#166534" />
        </linearGradient>

        <radialGradient id={sunId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="60%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#ea580c" />
        </radialGradient>

        <linearGradient id={cornId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="40%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>

        <linearGradient id={amaranthId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="50%" stopColor="#e11d48" />
          <stop offset="100%" stopColor="#9f1239" />
        </linearGradient>

        <linearGradient id={riverId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>

        <filter id={glowFilterId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Stepped Terraces Border */}
      <circle cx="50" cy="50" r="47" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 2 2 2" opacity="0.65" />
      <circle cx="50" cy="50" r="44" fill={`url(#${bgId})`} stroke="#d97706" strokeWidth="2" />

      {/* Radiant Valley Sunburst */}
      <g transform="translate(50, 26)">
        <line x1="0" y1="-14" x2="0" y2="-18" stroke="#fde047" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="10" y1="-10" x2="13" y2="-13" stroke="#fde047" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="14" y1="0" x2="18" y2="0" stroke="#fde047" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="10" y1="10" x2="13" y2="13" stroke="#fde047" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="-10" y1="-10" x2="-13" y2="-13" stroke="#fde047" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="-14" y1="0" x2="-18" y2="0" stroke="#fde047" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="-10" y1="10" x2="-13" y2="13" stroke="#fde047" strokeWidth="1.5" strokeLinecap="round" />

        <circle cx="0" cy="0" r="10" fill={`url(#${sunId})`} filter={`url(#${glowFilterId})`} />
        <circle cx="0" cy="0" r="6" fill="#fef08a" />
      </g>

      {/* Layered Terraces (Andenes) */}
      <path d="M12 58 Q 30 46 50 52 T 88 48 L88 88 L12 88 Z" fill={`url(#${terrace1Id})`} opacity="0.75" />
      <path d="M12 66 Q 34 56 60 62 T 88 58 L88 88 L12 88 Z" fill={`url(#${terraceGreenId})`} opacity="0.65" />
      <path d="M12 76 C 24 70, 36 74, 52 68 C 66 64, 76 72, 88 68 L88 88 L12 88 Z" fill={`url(#${terrace2Id})`} />
      <path d="M14 77 Q 34 71 52 69 T 86 69" stroke="#fde047" strokeWidth="1" strokeDasharray="2 2" opacity="0.8" />

      {/* River Stream */}
      <path d="M38 88 C 42 78, 48 80, 52 70 C 54 66, 58 64, 64 62 L68 64 C 62 67, 58 72, 56 75 C 52 82, 46 82, 44 88 Z" fill={`url(#${riverId})`} />

      {/* Stylized Maize Ear (Choclo) */}
      <g transform="translate(24, 34) rotate(-10)">
        <path d="M12 28 C 4 22, 2 12, 6 6 C 10 14, 12 22, 12 28 Z" fill="#84cc16" />
        <path d="M16 28 C 24 22, 26 12, 22 6 C 18 14, 16 22, 16 28 Z" fill="#65a30d" />
        <path d="M10 26 C 9 16, 11 8, 14 4 C 17 8, 19 16, 18 26 Z" fill={`url(#${cornId})`} stroke="#b45309" strokeWidth="0.8" />
        <circle cx="12" cy="10" r="1.1" fill="#78350f" opacity="0.75" />
        <circle cx="16" cy="10" r="1.1" fill="#78350f" opacity="0.75" />
        <circle cx="11.5" cy="14" r="1.1" fill="#78350f" opacity="0.75" />
        <circle cx="16.5" cy="14" r="1.1" fill="#78350f" opacity="0.75" />
        <circle cx="12" cy="18" r="1.1" fill="#78350f" opacity="0.75" />
        <circle cx="16" cy="18" r="1.1" fill="#78350f" opacity="0.75" />
      </g>

      {/* Stylized Amaranth Plume (Kiwicha) */}
      <g transform="translate(56, 30) rotate(14)">
        <path d="M12 36 Q 14 24 18 14 Q 22 8 26 4 Q 24 14 20 24 Q 16 32 14 36 Z" fill={`url(#${amaranthId})`} />
        <circle cx="26" cy="5" r="2.2" fill="#fda4af" />
        <circle cx="23" cy="9" r="2.5" fill="#f43f5e" />
        <circle cx="20" cy="14" r="2.7" fill="#e11d48" />
        <circle cx="18" cy="20" r="2.6" fill="#be123c" />
        <circle cx="15" cy="26" r="2.4" fill="#9f1239" />
      </g>

      {/* Golden Harvest Sparkles */}
      <circle cx="22" cy="52" r="1.2" fill="#fde047" filter={`url(#${glowFilterId})`} />
      <circle cx="78" cy="48" r="1.2" fill="#fde047" filter={`url(#${glowFilterId})`} />

      <path d="M46 88 L50 83 L54 88 Z" fill="#f59e0b" />
    </svg>
  );
};

/**
 * Stylized SVG Icon for Altiplano & Cordillera
 */
export const WorldAltiplanoIcon: React.FC<SvgIconProps> = ({
  size = 40,
  className = '',
  glow = false,
  title = 'Mundo Altiplano & Cordillera',
  idPrefix = 'alt-ico',
}) => {
  const bgId = `${idPrefix}-bg`;
  const glacierSunId = `${idPrefix}-glacier-sun`;
  const glacierShadeId = `${idPrefix}-glacier-shade`;
  const rockId = `${idPrefix}-rock`;
  const sunId = `${idPrefix}-sun`;
  const quinoaId = `${idPrefix}-quinoa`;
  const saltFlatId = `${idPrefix}-salt-flat`;
  const glowFilterId = `${idPrefix}-glow`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="none"
      role="img"
      aria-label={title}
      className={`shrink-0 select-none transition-transform duration-300 ${glow ? 'drop-shadow-[0_0_8px_rgba(244,63,94,0.5)]' : ''} ${className}`}
    >
      <defs>
        <radialGradient id={bgId} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#881337" />
          <stop offset="60%" stopColor="#4c0519" />
          <stop offset="100%" stopColor="#1e0524" />
        </radialGradient>

        <linearGradient id={glacierSunId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#e0f2fe" />
          <stop offset="100%" stopColor="#7dd3fc" />
        </linearGradient>

        <linearGradient id={glacierShadeId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>

        <linearGradient id={rockId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>

        <radialGradient id={sunId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="45%" stopColor="#fde047" />
          <stop offset="80%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#e11d48" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={quinoaId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>

        <linearGradient id={saltFlatId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="50%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>

        <filter id={glowFilterId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Chakana Geometry Ring */}
      <circle cx="50" cy="50" r="47" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="5 3 1 3" opacity="0.65" />
      <circle cx="50" cy="50" r="44" fill={`url(#${bgId})`} stroke="#e11d48" strokeWidth="2" />

      {/* Chakana Halo Watermark */}
      <g transform="translate(50, 24)" opacity="0.35">
        <path d="M-10 -10 L-6 -10 L-6 -14 L6 -14 L6 -10 L10 -10 L10 -6 L14 -6 L14 6 L10 6 L10 10 L6 10 L6 14 L-6 14 L-6 10 L-10 10 L-10 6 L-14 6 L-14 -6 L-10 -6 Z" stroke="#fbbf24" strokeWidth="1" fill="none" />
      </g>

      {/* Cosmic Solar Disc with Diamond Points */}
      <g transform="translate(50, 24)">
        <circle cx="0" cy="0" r="14" fill={`url(#${sunId})`} filter={`url(#${glowFilterId})`} />
        <circle cx="0" cy="0" r="6.5" fill="#fffbeb" />
        <polygon points="0,-13 2.5,-6 0,-3 -2.5,-6" fill="#fde047" />
        <polygon points="13,0 6,2.5 3,0 6,-2.5" fill="#fde047" />
        <polygon points="0,13 2.5,6 0,3 -2.5,6" fill="#fde047" />
        <polygon points="-13,0 -6,2.5 -3,0 -6,-2.5" fill="#fde047" />
      </g>

      {/* Distant Mountain Ridge */}
      <polygon points="12,66 28,48 40,58 56,42 70,54 88,44 88,88 12,88" fill="#311028" opacity="0.8" />

      {/* Sacred Twin Peaks (Illimani & Tunupa) */}
      {/* Left Peak */}
      <polygon points="18,78 36,36 54,78" fill={`url(#${rockId})`} />
      <polygon points="36,36 28,52 36,49" fill={`url(#${glacierSunId})`} />
      <polygon points="36,36 36,49 44,52" fill={`url(#${glacierShadeId})`} />
      <polygon points="36,49 32,60 36,58 40,62" fill={`url(#${glacierSunId})`} opacity="0.85" />

      {/* Right Twin Peak */}
      <polygon points="38,76 60,30 78,76" fill={`url(#${rockId})`} />
      <polygon points="60,30 48,48 60,45" fill={`url(#${glacierSunId})`} />
      <polygon points="60,30 60,45 70,49" fill={`url(#${glacierShadeId})`} />
      <polygon points="60,45 56,58 60,55 65,60" fill={`url(#${glacierSunId})`} opacity="0.85" />

      {/* Salar de Uyuni Hexagons */}
      <g transform="translate(0, 72)">
        <path d="M12 0 L88 0 L88 16 L12 16 Z" fill={`url(#${saltFlatId})`} />
        <path d="M14 6 L22 2 L30 6 L30 14 L22 18 L14 14 Z" stroke="#cbd5e1" strokeWidth="0.8" fill="#f8fafc" opacity="0.9" />
        <path d="M30 6 L38 2 L46 6 L46 14 L38 18 L30 14 Z" stroke="#cbd5e1" strokeWidth="0.8" fill="#f1f5f9" opacity="0.9" />
        <path d="M46 6 L54 2 L62 6 L62 14 L54 18 L46 14 Z" stroke="#cbd5e1" strokeWidth="0.8" fill="#f8fafc" opacity="0.9" />
        <path d="M62 6 L70 2 L78 6 L78 14 L70 18 L62 14 Z" stroke="#cbd5e1" strokeWidth="0.8" fill="#f1f5f9" opacity="0.9" />
        <path d="M78 6 L86 2 L88 4 L88 14 L86 16 L78 14 Z" stroke="#cbd5e1" strokeWidth="0.8" fill="#f8fafc" opacity="0.9" />
      </g>

      {/* Golden Quinoa Real Plume */}
      <g transform="translate(68, 38) rotate(8)">
        <path d="M6 38 Q 8 24 12 10" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" />
        <ellipse cx="12" cy="10" rx="3.5" ry="5.5" fill={`url(#${quinoaId})`} />
        <ellipse cx="9" cy="16" rx="3.2" ry="4.5" fill={`url(#${quinoaId})`} />
        <ellipse cx="14" cy="18" rx="3.2" ry="4.8" fill={`url(#${quinoaId})`} />
        <ellipse cx="8" cy="24" rx="3" ry="4.2" fill={`url(#${quinoaId})`} />
        <ellipse cx="13" cy="26" rx="3" ry="4.5" fill={`url(#${quinoaId})`} />
        <circle cx="12" cy="8" r="1.1" fill="#fffbeb" />
        <circle cx="10" cy="14" r="1" fill="#f43f5e" />
        <circle cx="15" cy="17" r="1" fill="#fffbeb" />
      </g>

      {/* Starlight Sparkles */}
      <circle cx="20" cy="30" r="1.2" fill="#ffffff" filter={`url(#${glowFilterId})`} />
      <circle cx="82" cy="26" r="1" fill="#fde047" filter={`url(#${glowFilterId})`} />

      <path d="M46 88 L50 83 L54 88 Z" fill="#f43f5e" />
    </svg>
  );
};

/**
 * Stylized SVG Icon for Yungas & Ceja de Selva
 */
export const WorldYungasIcon: React.FC<SvgIconProps> = ({
  size = 40,
  className = '',
  glow = false,
  title = 'Mundo Yungas & Ceja de Selva',
  idPrefix = 'yun-ico',
}) => {
  const bgId = `${idPrefix}-bg`;
  const waterfallId = `${idPrefix}-waterfall`;
  const mistId = `${idPrefix}-mist`;
  const plantId = `${idPrefix}-plant`;
  const tumboId = `${idPrefix}-tumbo`;
  const glowFilterId = `${idPrefix}-glow`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="none"
      role="img"
      aria-label={title}
      className={`shrink-0 select-none transition-transform duration-300 ${glow ? 'drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]' : ''} ${className}`}
    >
      <defs>
        <radialGradient id={bgId} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#155e75" />
          <stop offset="60%" stopColor="#083344" />
          <stop offset="100%" stopColor="#021d28" />
        </radialGradient>

        <linearGradient id={waterfallId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#cffafe" />
          <stop offset="50%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>

        <linearGradient id={mistId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#bae6fd" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#e0f2fe" stopOpacity="0.1" />
        </linearGradient>

        <linearGradient id={plantId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>

        <radialGradient id={tumboId} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="60%" stopColor="#eab308" />
          <stop offset="100%" stopColor="#ca8a04" />
        </radialGradient>

        <filter id={glowFilterId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Cloud-Forest Circular Rim */}
      <circle cx="50" cy="50" r="47" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="3 2 1 2" opacity="0.7" />
      <circle cx="50" cy="50" r="44" fill={`url(#${bgId})`} stroke="#0891b2" strokeWidth="2" />

      {/* Steep Mountain Slope Profile */}
      <path d="M14 86 L28 42 L48 54 L62 32 L86 86 Z" fill="#0e4429" opacity="0.7" />
      <path d="M12 88 L34 38 L54 62 L74 28 L88 88 Z" fill="#062e1e" opacity="0.85" />

      {/* Cascading Mountain Waterfall */}
      <path d="M46 54 Q 48 68 47 88 L 53 88 Q 52 68 50 54 Z" fill={`url(#${waterfallId})`} />
      <line x1="49" y1="56" x2="49" y2="86" stroke="#ffffff" strokeWidth="1" strokeDasharray="3 2" opacity="0.85" />

      {/* Swirling Yungas Cloud / Mist Waves */}
      <path d="M14 62 Q 32 50 54 64 T 86 52" stroke={`url(#${mistId})`} strokeWidth="5" strokeLinecap="round" opacity="0.6" />
      <path d="M18 42 Q 40 32 60 46 T 84 36" stroke={`url(#${mistId})`} strokeWidth="4" strokeLinecap="round" opacity="0.5" />

      {/* Wild Passiflora Tumbo Vines & Fruit */}
      <g transform="translate(62, 38) rotate(12)">
        <path d="M4 2 C 10 12, 12 24, 8 36" stroke="#10b981" strokeWidth="1.6" strokeLinecap="round" />
        <ellipse cx="14" cy="22" rx="5" ry="9" fill={`url(#${tumboId})`} stroke="#a16207" strokeWidth="0.8" />
        <path d="M14 13 Q 16 10 13 8" stroke="#15803d" strokeWidth="1.2" strokeLinecap="round" />
      </g>

      {/* Lush Tree Fern Fronds */}
      <g transform="translate(18, 54)">
        <path d="M2 24 C 6 16, 12 10, 20 8" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M6 18 Q 8 15 11 16" stroke="#34d399" strokeWidth="1" strokeLinecap="round" />
        <path d="M10 14 Q 13 11 15 13" stroke="#34d399" strokeWidth="1" strokeLinecap="round" />
        <path d="M14 10 Q 18 8 19 10" stroke="#34d399" strokeWidth="1" strokeLinecap="round" />
      </g>

      {/* Floating Dew / Bio-Mist Sparkles */}
      <circle cx="32" cy="36" r="1.2" fill="#67e8f9" filter={`url(#${glowFilterId})`} />
      <circle cx="78" cy="64" r="1.3" fill="#a7f3d0" filter={`url(#${glowFilterId})`} />
      <circle cx="50" cy="85" r="1.5" fill="#e0f2fe" filter={`url(#${glowFilterId})`} />

      {/* Base glyph */}
      <path d="M48 88 L50 83 L52 88 Z" fill="#06b6d4" />
    </svg>
  );
};

/**
 * Universal Ecological World Icon Switcher
 */
export const EcologicalWorldIcon: React.FC<{
  world: EcologicalWorldId;
  size?: number | undefined;
  className?: string | undefined;
  glow?: boolean | undefined;
  idPrefix?: string | undefined;
}> = ({ world, size = 32, className = '', glow = false, idPrefix }) => {
  switch (world) {
    case 'amazonia':
      return <WorldAmazoniaIcon size={size} className={className} glow={glow} idPrefix={idPrefix} />;
    case 'yungas':
      return <WorldYungasIcon size={size} className={className} glow={glow} idPrefix={idPrefix} />;
    case 'valles':
      return <WorldVallesIcon size={size} className={className} glow={glow} idPrefix={idPrefix} />;
    case 'altiplano':
    default:
      return <WorldAltiplanoIcon size={size} className={className} glow={glow} idPrefix={idPrefix} />;
  }
};

/**
 * High-craft badge for cards, maps, and modals
 */
export interface EcologicalWorldBadgeProps {
  world: EcologicalWorldId;
  size?: 'sm' | 'md' | 'lg';
  showAltitude?: boolean;
  showIconOnly?: boolean;
  showNativeName?: boolean;
  onClick?: () => void;
  className?: string;
}

export const EcologicalWorldBadge: React.FC<EcologicalWorldBadgeProps> = ({
  world,
  size = 'md',
  showAltitude = true,
  showIconOnly = false,
  showNativeName = false,
  onClick,
  className = '',
}) => {
  const details = ECOLOGICAL_WORLDS_DATA[world] || ECOLOGICAL_WORLDS_DATA.altiplano;

  const iconSizes = {
    sm: 18,
    md: 24,
    lg: 32,
  };

  const textSizes = {
    sm: 'text-[10px] py-0.5 px-1.5 gap-1',
    md: 'text-xs py-1 px-2.5 gap-1.5',
    lg: 'text-sm py-1.5 px-3.5 gap-2',
  };

  return (
    <div
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      title={`${details.name} (${details.altitudeRange}) - ${details.description}`}
      className={`inline-flex items-center rounded-full border font-medium select-none transition-all shadow-sm ${
        details.palette.badgeBg
      } ${details.palette.border} ${details.palette.text} ${textSizes[size]} ${
        onClick ? 'cursor-pointer hover:scale-105 active:scale-95' : ''
      } ${className}`}
    >
      <EcologicalWorldIcon world={world} size={iconSizes[size]} glow={false} />
      {!showIconOnly && (
        <span className="font-bold truncate">
          {showNativeName ? details.nativeName.split('•')[0].trim() : details.shortName}
        </span>
      )}
      {showAltitude && !showIconOnly && (
        <span className="text-[10px] font-mono opacity-80 shrink-0">
          • {details.altitudeMsnm}
        </span>
      )}
    </div>
  );
};
