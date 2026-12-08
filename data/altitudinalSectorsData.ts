import { EcologicalWorldId } from '../components/icons/EcologicalWorldIcons';
import {
  PositiveNutrient,
  BioactiveCompound,
  ProductTrivia,
  UnifiedSuperfoodData,
  UNIFIED_SUPERFOODS_CATALOG,
  getUnifiedSuperfoodData,
} from './unifiedSuperfoodCatalog';

export type {
  PositiveNutrient,
  BioactiveCompound,
  ProductTrivia,
  UnifiedSuperfoodData,
};
export { UNIFIED_SUPERFOODS_CATALOG, getUnifiedSuperfoodData };

export interface VerticalNodeDef {
  sectorId: string;
  ingredientId: string;
  sectorNumber: number;
  levelNumber: number;
  worldKey: EcologicalWorldId;
  name: string;
  shortName: string; // Max 2 words label underneath
  department: string;
  altitudeMeters: number;
  altitudeDisplay: string;
  xPercent: number; // 0-100 percentage horizontally
  biomeType: 'salar' | 'puna' | 'cumbre' | 'lago' | 'valle' | 'canon' | 'yungas' | 'selva';
  biomeEmoji: string;
  unifiedData?: UnifiedSuperfoodData;
  colorScheme: {
    bgGradient: string;
    border: string;
    shadow3D: string;
    accentText: string;
    ringColor: string;
  };
}

// 21 Superfood Sectors in TOP-TO-BOTTOM NATURAL EXPLORATION ORDER:
// Piso 1: Tierras Bajas & Amazonía (140m - 1.200m) -> 7 superalimentos
// Piso 2: Valles Interandinos (1.600m - 2.700m) -> 6 superalimentos
// Piso 3: Altiplano Sagrado & Cumbres (3.400m - 4.300m) -> 8 superalimentos
export const ALTITUDINAL_SECTORS_ORDER: VerticalNodeDef[] = [
  // ==========================================
  // PISO 1: TIERRAS BAJAS & AMAZONÍA (7 Nodos)
  // ==========================================
  {
    sectorId: 'sector_castana',
    ingredientId: 'castana_amazonica',
    sectorNumber: 1,
    levelNumber: 1,
    worldKey: 'amazonia',
    name: 'Selva Húmeda del Manuripi & Riberalta',
    shortName: 'Castaña Amazónica',
    department: 'Pando & Beni',
    altitudeMeters: 140,
    altitudeDisplay: '140 msnm',
    xPercent: 50,
    biomeType: 'selva',
    biomeEmoji: '🌰',
    colorScheme: {
      bgGradient: 'from-emerald-500 via-green-700 to-[#064e3b]',
      border: 'border-emerald-400',
      shadow3D: 'shadow-[0_8px_0_#064e3b]',
      accentText: 'text-emerald-300',
      ringColor: 'ring-emerald-400',
    },
  },
  {
    sectorId: 'sector_yacon',
    ingredientId: 'yacon_boliviano',
    sectorNumber: 2,
    levelNumber: 1,
    worldKey: 'amazonia',
    name: 'Piedemonte Húmedo del Chapare',
    shortName: 'Yacón Bioactivo',
    department: 'Beni & Cochabamba',
    altitudeMeters: 300,
    altitudeDisplay: '300 msnm',
    xPercent: 28,
    biomeType: 'yungas',
    biomeEmoji: '🍠',
    colorScheme: {
      bgGradient: 'from-teal-400 via-emerald-600 to-teal-800',
      border: 'border-teal-300',
      shadow3D: 'shadow-[0_8px_0_#134e4a]',
      accentText: 'text-teal-300',
      ringColor: 'ring-teal-400',
    },
  },
  {
    sectorId: 'sector_chia',
    ingredientId: 'chia_chiquitana',
    sectorNumber: 3,
    levelNumber: 1,
    worldKey: 'amazonia',
    name: 'Llanos y Sabanas de Chiquitos',
    shortName: 'Chía Chiquitana',
    department: 'Santa Cruz',
    altitudeMeters: 350,
    altitudeDisplay: '350 msnm',
    xPercent: 72,
    biomeType: 'selva',
    biomeEmoji: '🌱',
    colorScheme: {
      bgGradient: 'from-cyan-400 via-teal-600 to-cyan-800',
      border: 'border-cyan-300',
      shadow3D: 'shadow-[0_8px_0_#164e63]',
      accentText: 'text-cyan-300',
      ringColor: 'ring-cyan-400',
    },
  },
  {
    sectorId: 'sector_achachairu',
    ingredientId: 'achachairu',
    sectorNumber: 4,
    levelNumber: 1,
    worldKey: 'amazonia',
    name: 'Huertos Tropicales de Porongo',
    shortName: 'Achachairú Dorado',
    department: 'Santa Cruz',
    altitudeMeters: 400,
    altitudeDisplay: '400 msnm',
    xPercent: 32,
    biomeType: 'selva',
    biomeEmoji: '🥭',
    colorScheme: {
      bgGradient: 'from-amber-400 via-yellow-600 to-amber-800',
      border: 'border-amber-300',
      shadow3D: 'shadow-[0_8px_0_#78350f]',
      accentText: 'text-amber-300',
      ringColor: 'ring-amber-400',
    },
  },
  {
    sectorId: 'sector_camu_camu',
    ingredientId: 'camu_camu_boliviano',
    sectorNumber: 5,
    levelNumber: 1,
    worldKey: 'amazonia',
    name: 'Riberas del Madre de Dios',
    shortName: 'Camu Camu Puro',
    department: 'Pando',
    altitudeMeters: 550,
    altitudeDisplay: '550 msnm',
    xPercent: 68,
    biomeType: 'selva',
    biomeEmoji: '🍒',
    colorScheme: {
      bgGradient: 'from-rose-500 via-pink-700 to-rose-900',
      border: 'border-rose-400',
      shadow3D: 'shadow-[0_8px_0_#4c0519]',
      accentText: 'text-rose-300',
      ringColor: 'ring-rose-400',
    },
  },
  {
    sectorId: 'sector_copoazu',
    ingredientId: 'copoazu_amazonico',
    sectorNumber: 6,
    levelNumber: 1,
    worldKey: 'amazonia',
    name: 'Selva Virgen de Alto Beni',
    shortName: 'Copoazú Exótico',
    department: 'La Paz & Beni',
    altitudeMeters: 800,
    altitudeDisplay: '800 msnm',
    xPercent: 28,
    biomeType: 'selva',
    biomeEmoji: '🥥',
    colorScheme: {
      bgGradient: 'from-emerald-600 via-teal-700 to-green-950',
      border: 'border-emerald-400',
      shadow3D: 'shadow-[0_8px_0_#064e3b]',
      accentText: 'text-emerald-300',
      ringColor: 'ring-emerald-400',
    },
  },
  {
    sectorId: 'sector_tumbo',
    ingredientId: 'tumbo_andino',
    sectorNumber: 7,
    levelNumber: 1,
    worldKey: 'yungas',
    name: 'Bosques Nublados de Coroico & Caranavi',
    shortName: 'Tumbo de Yungas',
    department: 'La Paz Yungas',
    altitudeMeters: 1200,
    altitudeDisplay: '1.200 msnm',
    xPercent: 55,
    biomeType: 'yungas',
    biomeEmoji: '🍈',
    colorScheme: {
      bgGradient: 'from-lime-400 via-emerald-600 to-lime-800',
      border: 'border-lime-300',
      shadow3D: 'shadow-[0_8px_0_#365314]',
      accentText: 'text-lime-300',
      ringColor: 'ring-lime-400',
    },
  },

  // ==========================================
  // PISO 2: VALLES INTERANDINOS (6 Nodos)
  // ==========================================
  {
    sectorId: 'sector_mani',
    ingredientId: 'mani_criollo',
    sectorNumber: 8,
    levelNumber: 2,
    worldKey: 'valles',
    name: 'Valle Fértil de Mizque & Cliza',
    shortName: 'Maní Criollo',
    department: 'Cochabamba',
    altitudeMeters: 1600,
    altitudeDisplay: '1.600 msnm',
    xPercent: 72,
    biomeType: 'valle',
    biomeEmoji: '🥜',
    colorScheme: {
      bgGradient: 'from-amber-400 via-yellow-600 to-amber-800',
      border: 'border-amber-300',
      shadow3D: 'shadow-[0_8px_0_#78350f]',
      accentText: 'text-amber-300',
      ringColor: 'ring-amber-400',
    },
  },
  {
    sectorId: 'sector_aji',
    ingredientId: 'aji_nativo_padilla',
    sectorNumber: 9,
    levelNumber: 2,
    worldKey: 'valles',
    name: 'Quebradas Ancestrales de Padilla',
    shortName: 'Ají de Padilla',
    department: 'Chuquisaca',
    altitudeMeters: 1900,
    altitudeDisplay: '1.900 msnm',
    xPercent: 28,
    biomeType: 'canon',
    biomeEmoji: '🌶️',
    colorScheme: {
      bgGradient: 'from-orange-500 via-red-600 to-orange-800',
      border: 'border-orange-400',
      shadow3D: 'shadow-[0_8px_0_#7c2d12]',
      accentText: 'text-orange-300',
      ringColor: 'ring-orange-400',
    },
  },
  {
    sectorId: 'sector_oca',
    ingredientId: 'oca_andina',
    sectorNumber: 10,
    levelNumber: 2,
    worldKey: 'valles',
    name: 'Terrazas Templadas de Valle Alto',
    shortName: 'Oca Andina',
    department: 'Cochabamba & Chuquisaca',
    altitudeMeters: 2200,
    altitudeDisplay: '2.200 msnm',
    xPercent: 68,
    biomeType: 'valle',
    biomeEmoji: '🍠',
    colorScheme: {
      bgGradient: 'from-amber-500 via-orange-600 to-amber-900',
      border: 'border-amber-400',
      shadow3D: 'shadow-[0_8px_0_#78350f]',
      accentText: 'text-amber-300',
      ringColor: 'ring-amber-400',
    },
  },
  {
    sectorId: 'sector_amaranto',
    ingredientId: 'amaranto_kiwicha',
    sectorNumber: 11,
    levelNumber: 2,
    worldKey: 'valles',
    name: 'Andenes Sagrados de Cliza',
    shortName: 'Amaranto Kiwicha',
    department: 'Cochabamba',
    altitudeMeters: 2400,
    altitudeDisplay: '2.400 msnm',
    xPercent: 30,
    biomeType: 'valle',
    biomeEmoji: '🌾',
    colorScheme: {
      bgGradient: 'from-rose-500 via-red-700 to-rose-950',
      border: 'border-rose-400',
      shadow3D: 'shadow-[0_8px_0_#4c0519]',
      accentText: 'text-rose-300',
      ringColor: 'ring-rose-400',
    },
  },
  {
    sectorId: 'sector_chirimoya',
    ingredientId: 'chirimoya_valle',
    sectorNumber: 12,
    levelNumber: 2,
    worldKey: 'valles',
    name: 'Valle Encantado de Comarapa',
    shortName: 'Chirimoya Real',
    department: 'Santa Cruz Valles',
    altitudeMeters: 2500,
    altitudeDisplay: '2.500 msnm',
    xPercent: 72,
    biomeType: 'valle',
    biomeEmoji: '🍐',
    colorScheme: {
      bgGradient: 'from-emerald-400 via-green-600 to-emerald-800',
      border: 'border-emerald-300',
      shadow3D: 'shadow-[0_8px_0_#064e3b]',
      accentText: 'text-emerald-300',
      ringColor: 'ring-emerald-400',
    },
  },
  {
    sectorId: 'sector_wakataya',
    ingredientId: 'wakataya_huacatay',
    sectorNumber: 13,
    levelNumber: 2,
    worldKey: 'valles',
    name: 'Huertos de Aromas Interandinos',
    shortName: 'Wakataya Sagrada',
    department: 'La Paz Valles & Cochabamba',
    altitudeMeters: 2700,
    altitudeDisplay: '2.700 msnm',
    xPercent: 48,
    biomeType: 'valle',
    biomeEmoji: '🌿',
    colorScheme: {
      bgGradient: 'from-teal-500 via-green-700 to-teal-900',
      border: 'border-teal-400',
      shadow3D: 'shadow-[0_8px_0_#134e4a]',
      accentText: 'text-teal-300',
      ringColor: 'ring-teal-400',
    },
  },

  // ==========================================
  // PISO 3: ALTIPLANO SAGRADO & SALARES (8 Nodos)
  // ==========================================
  {
    sectorId: 'sector_tarwi',
    ingredientId: 'tarwi_chocho',
    sectorNumber: 14,
    levelNumber: 3,
    worldKey: 'altiplano',
    name: 'Cuenca Sagrada del Lago Mayor',
    shortName: 'Tarwi Proteico',
    department: 'La Paz Altiplano',
    altitudeMeters: 3400,
    altitudeDisplay: '3.400 msnm',
    xPercent: 26,
    biomeType: 'lago',
    biomeEmoji: '🫘',
    colorScheme: {
      bgGradient: 'from-cyan-500 via-blue-700 to-indigo-900',
      border: 'border-cyan-400',
      shadow3D: 'shadow-[0_8px_0_#1e3a8a]',
      accentText: 'text-cyan-300',
      ringColor: 'ring-cyan-400',
    },
  },
  {
    sectorId: 'sector_canahua',
    ingredientId: 'canahua',
    sectorNumber: 15,
    levelNumber: 3,
    worldKey: 'altiplano',
    name: 'Meseta Altiplánica de Oruro',
    shortName: 'Cañahua Ancestral',
    department: 'Oruro',
    altitudeMeters: 3600,
    altitudeDisplay: '3.600 msnm',
    xPercent: 68,
    biomeType: 'puna',
    biomeEmoji: '🌾',
    colorScheme: {
      bgGradient: 'from-amber-400 via-yellow-600 to-amber-800',
      border: 'border-amber-300',
      shadow3D: 'shadow-[0_8px_0_#78350f]',
      accentText: 'text-amber-300',
      ringColor: 'ring-amber-400',
    },
  },
  {
    sectorId: 'sector_chuno',
    ingredientId: 'chuno_tunta',
    sectorNumber: 16,
    levelNumber: 3,
    worldKey: 'altiplano',
    name: 'Salar Blanco de Uyuni & Puna',
    shortName: 'Chuño & Tunta',
    department: 'Potosí Uyuni',
    altitudeMeters: 3700,
    altitudeDisplay: '3.700 msnm',
    xPercent: 28,
    biomeType: 'salar',
    biomeEmoji: '🥔',
    colorScheme: {
      bgGradient: 'from-amber-300 via-yellow-500 to-amber-600',
      border: 'border-yellow-200',
      shadow3D: 'shadow-[0_8px_0_#78350f]',
      accentText: 'text-amber-200',
      ringColor: 'ring-amber-400',
    },
  },
  {
    sectorId: 'sector_quinua',
    ingredientId: 'quinua_real',
    sectorNumber: 17,
    levelNumber: 3,
    worldKey: 'altiplano',
    name: 'Salinas de Garci Mendoza',
    shortName: 'Quinua Real Inka',
    department: 'Oruro & Potosí',
    altitudeMeters: 3800,
    altitudeDisplay: '3.800 msnm',
    xPercent: 70,
    biomeType: 'salar',
    biomeEmoji: '🌾',
    colorScheme: {
      bgGradient: 'from-yellow-400 via-amber-500 to-yellow-700',
      border: 'border-yellow-300',
      shadow3D: 'shadow-[0_8px_0_#78350f]',
      accentText: 'text-yellow-200',
      ringColor: 'ring-yellow-400',
    },
  },
  {
    sectorId: 'sector_maca',
    ingredientId: 'maca_andina',
    sectorNumber: 18,
    levelNumber: 3,
    worldKey: 'altiplano',
    name: 'Cumbres Bravas de Apolobamba',
    shortName: 'Maca Andina',
    department: 'La Paz Cumbres',
    altitudeMeters: 3950,
    altitudeDisplay: '3.950 msnm',
    xPercent: 32,
    biomeType: 'puna',
    biomeEmoji: '🫚',
    colorScheme: {
      bgGradient: 'from-purple-500 via-indigo-700 to-purple-900',
      border: 'border-purple-400',
      shadow3D: 'shadow-[0_8px_0_#3b0764]',
      accentText: 'text-purple-300',
      ringColor: 'ring-purple-400',
    },
  },
  {
    sectorId: 'sector_papa',
    ingredientId: 'papa_huaycha',
    sectorNumber: 19,
    levelNumber: 3,
    worldKey: 'altiplano',
    name: 'Ayllus Históricos del Collao',
    shortName: 'Papa Huaycha',
    department: 'La Paz & Oruro',
    altitudeMeters: 4050,
    altitudeDisplay: '4050 msnm',
    xPercent: 68,
    biomeType: 'puna',
    biomeEmoji: '🥔',
    colorScheme: {
      bgGradient: 'from-rose-600 via-red-700 to-rose-950',
      border: 'border-rose-400',
      shadow3D: 'shadow-[0_8px_0_#4c0519]',
      accentText: 'text-rose-300',
      ringColor: 'ring-rose-400',
    },
  },
  {
    sectorId: 'sector_muna',
    ingredientId: 'muna_khoa',
    sectorNumber: 20,
    levelNumber: 3,
    worldKey: 'altiplano',
    name: 'Rocas Sagradas de la Cordillera Real',
    shortName: 'Muña Digestiva',
    department: 'La Paz & Potosí',
    altitudeMeters: 4150,
    altitudeDisplay: '4.150 msnm',
    xPercent: 30,
    biomeType: 'cumbre',
    biomeEmoji: '🌱',
    colorScheme: {
      bgGradient: 'from-teal-500 via-emerald-700 to-teal-950',
      border: 'border-teal-400',
      shadow3D: 'shadow-[0_8px_0_#134e4a]',
      accentText: 'text-teal-300',
      ringColor: 'ring-teal-400',
    },
  },
  {
    sectorId: 'sector_koa',
    ingredientId: 'koa_silvestre',
    sectorNumber: 21,
    levelNumber: 3,
    worldKey: 'altiplano',
    name: 'Faldas Sagradas del Volcán Sajama',
    shortName: 'Koa Sagrada',
    department: 'Oruro Sajama',
    altitudeMeters: 4300,
    altitudeDisplay: '4.300 msnm',
    xPercent: 50,
    biomeType: 'cumbre',
    biomeEmoji: '🌿',
    colorScheme: {
      bgGradient: 'from-purple-600 via-indigo-800 to-[#1e1035]',
      border: 'border-purple-400',
      shadow3D: 'shadow-[0_8px_0_#3b0764]',
      accentText: 'text-purple-300',
      ringColor: 'ring-purple-400',
    },
  },
];

// Mapping for any previously persisted legacy IDs
export const SECTOR_ID_ALIASES: Record<string, string> = {
  sector_manuripi_riberalta: 'sector_castana',
  sector_chiquitos_amazonia: 'sector_camu_camu',
  sector_coroico_caranavi: 'sector_tumbo',
  sector_chapare_tropico: 'sector_yacon',
  sector_padilla_cinti: 'sector_aji',
  sector_mizque_cliza: 'sector_mani',
  sector_uyuni_salina: 'sector_chuno',
  sector_titikaka_tiwanaku: 'sector_quinua',
  sector_manuripi_madidi: 'sector_castana',
  sector_chiquitos_san_ignacio: 'sector_chia',
  sector_chulumani_sud_yungas: 'sector_yacon',
};

// Compact Biome Segments with Claimable Milestones (3 Floors, 21 Superfoods)
export interface BiomeSegment {
  id: string;
  title: string;
  altitudeRange: string;
  baseAltitude: number;
  sectorIndices: number[]; // indices in ALTITUDINAL_SECTORS_ORDER
  rewardXP: number;
  rewardPantryIngredientId: string;
  rewardPantryGrams: number;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  emoji: string;
}

export const BIOME_SEGMENTS: BiomeSegment[] = [
  {
    id: 'piso_1_amazonia',
    title: 'Piso 1: Tierras Bajas & Amazonía',
    altitudeRange: '140m - 1.200m',
    baseAltitude: 140,
    sectorIndices: [0, 1, 2, 3, 4, 5, 6],
    rewardXP: 300,
    rewardPantryIngredientId: 'castana_amazonica',
    rewardPantryGrams: 200,
    accentBg: 'bg-emerald-950/70',
    accentBorder: 'border-emerald-500/50',
    accentText: 'text-emerald-300',
    emoji: '🌴',
  },
  {
    id: 'piso_2_valles',
    title: 'Piso 2: Valles Fértiles',
    altitudeRange: '1.600m - 2.700m',
    baseAltitude: 1600,
    sectorIndices: [7, 8, 9, 10, 11, 12],
    rewardXP: 400,
    rewardPantryIngredientId: 'mani_criollo',
    rewardPantryGrams: 200,
    accentBg: 'bg-amber-950/70',
    accentBorder: 'border-amber-500/50',
    accentText: 'text-amber-300',
    emoji: '🌾',
  },
  {
    id: 'piso_3_altiplano',
    title: 'Piso 3: Altiplano Sagrado',
    altitudeRange: '3.400m - 4.300m',
    baseAltitude: 3800,
    sectorIndices: [13, 14, 15, 16, 17, 18, 19, 20],
    rewardXP: 500,
    rewardPantryIngredientId: 'quinua_real',
    rewardPantryGrams: 250,
    accentBg: 'bg-rose-950/70',
    accentBorder: 'border-rose-500/50',
    accentText: 'text-rose-300',
    emoji: '🏔️',
  },
];

// Enrich sectors with unified data
for (const sector of ALTITUDINAL_SECTORS_ORDER) {
  sector.unifiedData = getUnifiedSuperfoodData(sector.ingredientId);
}

export function getSectorWithUnifiedData(sector: VerticalNodeDef): VerticalNodeDef & { unifiedData: UnifiedSuperfoodData } {
  return {
    ...sector,
    unifiedData: sector.unifiedData || getUnifiedSuperfoodData(sector.ingredientId),
  };
}
