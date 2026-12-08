import { EcologicalWorldId } from '../components/icons/EcologicalWorldIcons';
import {
  ALTITUDINAL_SECTORS_ORDER,
  BIOME_SEGMENTS,
  VerticalNodeDef,
} from './altitudinalSectorsData';

export interface AndeanWorldDefinition {
  worldNumber: 1 | 2 | 3;
  id: string;
  worldKey: EcologicalWorldId;
  name: string;
  subtitle: string;
  regionLabel: string;
  altitudeRange: string;
  baseAltitude: number;
  sectorIndices: number[];
  nodes: VerticalNodeDef[];
  palette: {
    themeName: 'emerald' | 'amber' | 'crimson';
    bgGradient: string;
    cardBg: string;
    border: string;
    borderActive: string;
    accentText: string;
    tabActive: string;
    tabInactive: string;
    nodeHalo: string;
    badgeBg: string;
    avatarPin: string;
    pathStroke: string;
  };
  rewardXP: number;
  rewardPantryIngredientId: string;
  rewardPantryGrams: number;
  emoji: string;
}

export const ANDEAN_WORLDS: AndeanWorldDefinition[] = [
  {
    worldNumber: 1,
    id: 'piso_1_amazonia',
    worldKey: 'amazonia',
    name: 'Tierras Bajas & Amazonía',
    subtitle: 'El pulmón fértil de Bolivia',
    regionLabel: 'Tierras Bajas',
    altitudeRange: '140m - 1.200m',
    baseAltitude: 140,
    sectorIndices: BIOME_SEGMENTS[0].sectorIndices,
    nodes: BIOME_SEGMENTS[0].sectorIndices.map((idx) => ALTITUDINAL_SECTORS_ORDER[idx]),
    palette: {
      themeName: 'emerald',
      bgGradient: 'from-emerald-950/90 via-[#061e12] to-[#04110b]',
      cardBg: 'bg-emerald-950/70',
      border: 'border-emerald-600/40',
      borderActive: 'border-emerald-400',
      accentText: 'text-emerald-300',
      tabActive: 'bg-emerald-950/90 border-emerald-400 text-emerald-200 shadow-[0_0_15px_rgba(16,185,129,0.35)]',
      tabInactive: 'bg-[#0f1712] border-emerald-900/40 text-emerald-400/80 hover:border-emerald-700',
      nodeHalo: 'ring-emerald-400/70',
      badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
      avatarPin: 'text-emerald-400',
      pathStroke: '#059669',
    },
    rewardXP: 300,
    rewardPantryIngredientId: 'castana_amazonica',
    rewardPantryGrams: 200,
    emoji: '🌴',
  },
  {
    worldNumber: 2,
    id: 'piso_2_valles',
    worldKey: 'valles',
    name: 'Valles Interandinos',
    subtitle: 'El vergel dorado de los Andes',
    regionLabel: 'Valles',
    altitudeRange: '1.600m - 2.700m',
    baseAltitude: 1600,
    sectorIndices: BIOME_SEGMENTS[1].sectorIndices,
    nodes: BIOME_SEGMENTS[1].sectorIndices.map((idx) => ALTITUDINAL_SECTORS_ORDER[idx]),
    palette: {
      themeName: 'amber',
      bgGradient: 'from-amber-950/90 via-[#1f1309] to-[#0d0905]',
      cardBg: 'bg-amber-950/70',
      border: 'border-amber-600/40',
      borderActive: 'border-amber-400',
      accentText: 'text-amber-300',
      tabActive: 'bg-amber-950/90 border-amber-400 text-amber-200 shadow-[0_0_15px_rgba(245,158,11,0.35)]',
      tabInactive: 'bg-[#19120c] border-amber-900/40 text-amber-400/80 hover:border-amber-700',
      nodeHalo: 'ring-amber-400/70',
      badgeBg: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
      avatarPin: 'text-amber-400',
      pathStroke: '#d97706',
    },
    rewardXP: 400,
    rewardPantryIngredientId: 'mani_criollo',
    rewardPantryGrams: 200,
    emoji: '🌾',
  },
  {
    worldNumber: 3,
    id: 'piso_3_altiplano',
    worldKey: 'altiplano',
    name: 'Altiplano Sagrado & Cumbres',
    subtitle: 'El reino de las cumbres milenarias',
    regionLabel: 'Altiplano',
    altitudeRange: '3.400m - 4.300m',
    baseAltitude: 3800,
    sectorIndices: BIOME_SEGMENTS[2].sectorIndices,
    nodes: BIOME_SEGMENTS[2].sectorIndices.map((idx) => ALTITUDINAL_SECTORS_ORDER[idx]),
    palette: {
      themeName: 'crimson',
      bgGradient: 'from-rose-950/90 via-[#200911] to-[#0d0407]',
      cardBg: 'bg-rose-950/70',
      border: 'border-rose-600/40',
      borderActive: 'border-rose-400',
      accentText: 'text-rose-300',
      tabActive: 'bg-rose-950/90 border-rose-400 text-rose-200 shadow-[0_0_15px_rgba(244,63,94,0.35)]',
      tabInactive: 'bg-[#1a0e13] border-rose-900/40 text-rose-400/80 hover:border-rose-700',
      nodeHalo: 'ring-rose-400/70',
      badgeBg: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
      avatarPin: 'text-rose-400',
      pathStroke: '#e11d48',
    },
    rewardXP: 500,
    rewardPantryIngredientId: 'quinua_real',
    rewardPantryGrams: 250,
    emoji: '🏔️',
  },
];
