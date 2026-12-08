/**
 * NutriAndina Bolivia - useRecipeSynthesis Hook
 * 
 * Evaluates the vector `user_knowledge_state` against recipe dependencies.
 * Maps set intersection:
 *   R = Recipe required superfoods
 *   U = User unlocked superfoods (from adventure map, quizzes, and discovered products)
 *   A = R ∩ U (Available superfoods)
 *   M = R \ U (Missing superfoods)
 * 
 * Computes regional breakdown (Altiplano, Valles, Amazonía) with actionable clues
 * and provides retro synthesis dispatching (sound, haptics, XP, recipe persistence).
 */

import { useMemo, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { AndeanRecipe, RecipeIngredientRequirement } from '../types/nutrition';
import { useNutritionGame } from '../context/NutritionGameContext';
import { BOLIVIAN_SUPERFOODS } from '../data/andeanIngredients';
import { retroAudio } from '../utils/retroAudio';
import { haptics } from '../utils/haptics';
import { recordQuestAction } from '../utils/dailyQuestsManager';
import { dispatchLiveOpsAction } from './useChasquiLiveOps';

export type BolivianRegion = 'Altiplano' | 'Valles' | 'Amazonía';

export interface GeographicIngredientClue {
  region: BolivianRegion;
  subRegion: string;
  department: string;
  altitudeRange: string;
  biomeEmoji: string;
  mapSectorId: string;
  mapWorldNumber: 1 | 2 | 3 | 4;
  hintMessage: string;
}

export interface MissingIngredientHint {
  ingredientId: string;
  name: string;
  nativeName?: string | undefined;
  emoji: string;
  isKeySuperfood: boolean;
  requiredGrams: number;
  region: BolivianRegion;
  subRegion: string;
  department: string;
  altitudeRange: string;
  biomeEmoji: string;
  mapSectorId: string;
  mapWorldNumber: 1 | 2 | 3 | 4;
  hintMessage: string;
}

export interface AvailableIngredientSummary {
  ingredientId: string;
  name: string;
  emoji: string;
  region: BolivianRegion;
  amountGrams: number;
  isKeySuperfood: boolean;
  inStockGrams: number;
  hasEnoughPantryStock: boolean;
}

export interface UserKnowledgeStateVector {
  unlockedIngredientIds: string[];
  discoveredProductIds: string[];
  clearedNodeIds: string[];
  totalSuperfoodsKnown: number;
  totalSuperfoodsInWorld: number;
  knowledgeRatio: number; // 0.0 to 1.0
  knowledgePercentage: number; // 0 to 100
  regionalMastery: Record<BolivianRegion, { known: number; total: number; ratio: number }>;
  altitudeMeters: number;
  activeGoal: string;
}

export interface RecipeSynthesisStatus {
  recipe: AndeanRecipe;
  isSynthesizable: boolean; // Set intersection is complete (M = empty)
  isSynthesized: boolean; // Already saved / crafted in user recipe book
  completenessRatio: number; // |A| / |R| (0.0 to 1.0)
  completionPercentage: number; // 0 to 100
  requiredIngredientsCount: number;
  unlockedIngredientsCount: number;
  missingIngredientsCount: number;
  missingIngredients: MissingIngredientHint[];
  availableIngredients: AvailableIngredientSummary[];
  missingByRegion: Record<BolivianRegion, MissingIngredientHint[]>;
  regionalMissingCounts: Record<BolivianRegion, number>;
  userKnowledgeState: UserKnowledgeStateVector;
  synthesizeRecipe: () => { success: boolean; message: string };
}

/**
 * Authoritative mapping of Bolivian Superfoods to the three primary geographical macro-regions
 * and their in-game SMB3 map exploration sectors.
 */
export const BOLIVIAN_SUPERFOOD_GEOGRAPHY: Record<string, GeographicIngredientClue> = {
  // === ALTIPLANO & SALARES SAGRADOS (3.600m - 4.500m+) ===
  quinua_real: {
    region: 'Altiplano',
    subRegion: 'Salar de Uyuni & Puna Austral',
    department: 'Potosí & Oruro',
    altitudeRange: '3.656 - 3.900 msnm',
    biomeEmoji: '🧂',
    mapSectorId: 'sector_uyuni_salina',
    mapWorldNumber: 1,
    hintMessage: 'Explora el Salar de Uyuni en el Mundo 1. El suelo salino volcánico es la cuna de la Quinua Real perlada.',
  },
  canahua: {
    region: 'Altiplano',
    subRegion: 'Riberas Sagradas del Titikaka & Tiwanaku',
    department: 'La Paz Altiplano',
    altitudeRange: '3.812 - 4.400 msnm',
    biomeEmoji: '🪨',
    mapSectorId: 'sector_titikaka_tiwanaku',
    mapWorldNumber: 1,
    hintMessage: 'Visita las ruinas de Tiwanaku y el Lago Titikaka en el Mundo 1 para hallar el grano más resistente a la helada.',
  },
  chuno_tunta: {
    region: 'Altiplano',
    subRegion: 'Desierto Blanco de Uyuni & Cordillera',
    department: 'Potosí & La Paz',
    altitudeRange: '3.700 - 4.200 msnm',
    biomeEmoji: '🏔️',
    mapSectorId: 'sector_uyuni_salina',
    mapWorldNumber: 1,
    hintMessage: 'Se forja bajo las heladas nocturnas a -15°C en la Puna Altiplánica. Búscalo en los nodos del Mundo 1.',
  },
  maca_andina: {
    region: 'Altiplano',
    subRegion: 'Puna Volcánica de Lípez & Potosí',
    department: 'Potosí',
    altitudeRange: '4.000 - 4.500 msnm',
    biomeEmoji: '⚡',
    mapSectorId: 'sector_uyuni_salina',
    mapWorldNumber: 1,
    hintMessage: 'Crece en las alturas extremas de Potosí. Explora las cumbres del Mundo 1 para recolectar maca adaptógena.',
  },
  muna_khoa: {
    region: 'Altiplano',
    subRegion: 'Cordillera Real & Tiwanaku',
    department: 'La Paz',
    altitudeRange: '3.600 - 4.100 msnm',
    biomeEmoji: '🍃',
    mapSectorId: 'sector_titikaka_tiwanaku',
    mapWorldNumber: 1,
    hintMessage: 'Aroma silvestre de la Cordillera Real. Explora los senderos rocosos del Titikaka en el Mundo 1.',
  },
  muna_andina: {
    region: 'Altiplano',
    subRegion: 'Cordillera Real & Tiwanaku',
    department: 'La Paz',
    altitudeRange: '3.600 - 4.100 msnm',
    biomeEmoji: '🍃',
    mapSectorId: 'sector_titikaka_tiwanaku',
    mapWorldNumber: 1,
    hintMessage: 'Aroma silvestre de la Cordillera Real. Explora los senderos rocosos del Titikaka en el Mundo 1.',
  },
  papa_huaycha: {
    region: 'Altiplano',
    subRegion: 'Comunidades Lacustres del Titikaka',
    department: 'La Paz & Cochabamba Alta',
    altitudeRange: '3.400 - 3.850 msnm',
    biomeEmoji: '🥔',
    mapSectorId: 'sector_titikaka_tiwanaku',
    mapWorldNumber: 1,
    hintMessage: 'Papa nativa de cáscara rojiza y pulpa harinosa. Cultivada en terrazas lacustres del Mundo 1.',
  },
  oca_andina: {
    region: 'Altiplano',
    subRegion: 'Altiplano Central & Valles Altos',
    department: 'La Paz & Oruro',
    altitudeRange: '3.200 - 3.900 msnm',
    biomeEmoji: '🍠',
    mapSectorId: 'sector_titikaka_tiwanaku',
    mapWorldNumber: 1,
    hintMessage: 'Tubérculo solar que se asolea en pajas bravas. Explora el Mundo 1 para desbloquearla.',
  },
  koa_silvestre: {
    region: 'Altiplano',
    subRegion: 'Sajama & Volcanes del Altiplano',
    department: 'Oruro',
    altitudeRange: '3.900 - 4.500 msnm',
    biomeEmoji: '🔥',
    mapSectorId: 'sector_uyuni_salina',
    mapWorldNumber: 1,
    hintMessage: 'Arbusto sagrado aromático usado en ofrendas. Crece cerca de los volcanes del Altiplano.',
  },

  // === VALLES INTERANDINOS & CAÑONES (1.800m - 3.200m) ===
  tarwi_chocho: {
    region: 'Valles',
    subRegion: 'Valle Alto de Mizque & Cliza',
    department: 'Cochabamba',
    altitudeRange: '2.400 - 3.000 msnm',
    biomeEmoji: '🌱',
    mapSectorId: 'sector_mizque_cliza',
    mapWorldNumber: 2,
    hintMessage: 'El gigante proteico de los Andes (45% proteína). Explora los valles fértiles de Mizque en el Mundo 2.',
  },
  mani_criollo: {
    region: 'Valles',
    subRegion: 'Valles Cálidos de Mizque & Cinti',
    department: 'Cochabamba & Chuquisaca',
    altitudeRange: '2.000 - 2.600 msnm',
    biomeEmoji: '🥜',
    mapSectorId: 'sector_mizque_cliza',
    mapWorldNumber: 2,
    hintMessage: 'Base de la legendaria Sopa de Maní. Búscalo en los cañones templados del Mundo 2.',
  },
  chirimoya_valle: {
    region: 'Valles',
    subRegion: 'Huertos de Cliza & Valle Bajo',
    department: 'Cochabamba',
    altitudeRange: '2.200 - 2.700 msnm',
    biomeEmoji: '🍐',
    mapSectorId: 'sector_mizque_cliza',
    mapWorldNumber: 2,
    hintMessage: 'La perla cremosa de los valles interandinos. Rica en potasio y dulzor natural en el Mundo 2.',
  },
  wakataya_huacatay: {
    region: 'Valles',
    subRegion: 'Quebradas de Padilla & Valles',
    department: 'Chuquisaca & Cochabamba',
    altitudeRange: '1.900 - 2.800 msnm',
    biomeEmoji: '🌿',
    mapSectorId: 'sector_padilla_cinti',
    mapWorldNumber: 2,
    hintMessage: 'Hierba reina de la llajwa y los caldos del valle. Explora las quebradas de Padilla en el Mundo 2.',
  },
  huacatay: {
    region: 'Valles',
    subRegion: 'Quebradas de Padilla & Valles',
    department: 'Chuquisaca & Cochabamba',
    altitudeRange: '1.900 - 2.800 msnm',
    biomeEmoji: '🌿',
    mapSectorId: 'sector_padilla_cinti',
    mapWorldNumber: 2,
    hintMessage: 'Hierba reina de la llajwa y los caldos del valle. Explora las quebradas de Padilla en el Mundo 2.',
  },
  aji_nativo_padilla: {
    region: 'Valles',
    subRegion: 'Cañones de Cinti & Padilla',
    department: 'Chuquisaca',
    altitudeRange: '1.800 - 2.300 msnm',
    biomeEmoji: '🌶️',
    mapSectorId: 'sector_padilla_cinti',
    mapWorldNumber: 2,
    hintMessage: 'Ají ancestral de aroma ahumado y capsaicina termogénica. Se cosecha en el Mundo 2.',
  },
  aji_locoto: {
    region: 'Valles',
    subRegion: 'Cañones de Cinti & Padilla',
    department: 'Chuquisaca & Cochabamba',
    altitudeRange: '1.800 - 2.500 msnm',
    biomeEmoji: '🌶️',
    mapSectorId: 'sector_padilla_cinti',
    mapWorldNumber: 2,
    hintMessage: 'Capsaicina pura para la circulación celular. Explora los cañones del Mundo 2.',
  },
  tumbo_andino: {
    region: 'Valles',
    subRegion: 'Vertientes y Valles de Yungas',
    department: 'La Paz & Cochabamba',
    altitudeRange: '1.800 - 3.000 msnm',
    biomeEmoji: '🍈',
    mapSectorId: 'sector_coroico_caranavi',
    mapWorldNumber: 3,
    hintMessage: 'Bomba de Vitamina C que quintuplica la absorción de hierro. Explora las laderas templadas del Mundo 2 y 3.',
  },
  yacon_boliviano: {
    region: 'Valles',
    subRegion: 'Ceja de Selva & Quebradas Húmedas',
    department: 'La Paz Yungas & Valles',
    altitudeRange: '1.500 - 2.600 msnm',
    biomeEmoji: '🥕',
    mapSectorId: 'sector_coroico_caranavi',
    mapWorldNumber: 3,
    hintMessage: 'Dulzura pura de FOS prebióticos con índice glucémico cero. Crece en el límite entre Valles y Yungas.',
  },
  amaranto_kiwicha: {
    region: 'Valles',
    subRegion: 'Valles de Chuquisaca & Tarija',
    department: 'Chuquisaca & Tarija',
    altitudeRange: '1.900 - 2.600 msnm',
    biomeEmoji: '🌾',
    mapSectorId: 'sector_padilla_cinti',
    mapWorldNumber: 2,
    hintMessage: 'Grano dorado sagrado con escualeno y calcio vegetal. Búscalo en los valles del Mundo 2.',
  },
  kiwicha_amaranto: {
    region: 'Valles',
    subRegion: 'Valles de Chuquisaca & Tarija',
    department: 'Chuquisaca & Tarija',
    altitudeRange: '1.900 - 2.600 msnm',
    biomeEmoji: '🌾',
    mapSectorId: 'sector_padilla_cinti',
    mapWorldNumber: 2,
    hintMessage: 'Grano dorado sagrado con escualeno y calcio vegetal. Búscalo en los valles del Mundo 2.',
  },

  // === AMAZONÍA, YUNGAS & TIERRAS BAJAS (140m - 1.200m) ===
  castana_amazonia: {
    region: 'Amazonía',
    subRegion: 'Selva del Manuripi & Riberalta',
    department: 'Pando & Beni',
    altitudeRange: '140 - 250 msnm',
    biomeEmoji: '🌰',
    mapSectorId: 'sector_manuripi_riberalta',
    mapWorldNumber: 4,
    hintMessage: 'El rey mundial del selenio antioxidante. Crece en los árboles gigantes del bosque amazónico de Pando.',
  },
  castana_pando: {
    region: 'Amazonía',
    subRegion: 'Selva del Manuripi & Riberalta',
    department: 'Pando',
    altitudeRange: '140 - 250 msnm',
    biomeEmoji: '🌰',
    mapSectorId: 'sector_manuripi_riberalta',
    mapWorldNumber: 4,
    hintMessage: 'Árboles centenarios de la Amazonía de Pando. Ricos en selenio y magnesio orgánico.',
  },
  acai_amazonico: {
    region: 'Amazonía',
    subRegion: 'Humedales del Manuripi & Moxos',
    department: 'Pando & Beni',
    altitudeRange: '130 - 280 msnm',
    biomeEmoji: '🍇',
    mapSectorId: 'sector_manuripi_riberalta',
    mapWorldNumber: 4,
    hintMessage: 'Baya morada hiperconcentrada en antocianinas protectoras. Búscala en las llanuras amazónicas.',
  },
  camu_camu: {
    region: 'Amazonía',
    subRegion: 'Riberas de los Ríos de Pando & Chapare',
    department: 'Pando & Cochabamba Trópico',
    altitudeRange: '150 - 450 msnm',
    biomeEmoji: '🍒',
    mapSectorId: 'sector_chapare_tropico',
    mapWorldNumber: 3,
    hintMessage: 'La mayor concentración de Vitamina C del reino vegetal (hasta 3.000 mg/100g). En los meandros amazónicos.',
  },
  copoazu_amazonico: {
    region: 'Amazonía',
    subRegion: 'Selva Húmeda de Riberalta',
    department: 'Pando & Beni',
    altitudeRange: '140 - 300 msnm',
    biomeEmoji: '🥥',
    mapSectorId: 'sector_manuripi_riberalta',
    mapWorldNumber: 4,
    hintMessage: 'Primo del cacao con manteca sedosa, teobromina y fósforo. Se recolecta en la selva de Riberalta.',
  },
  chia_chiquitana: {
    region: 'Amazonía',
    subRegion: 'Llanuras Chiquitanas & Bosque Seco',
    department: 'Santa Cruz',
    altitudeRange: '350 - 650 msnm',
    biomeEmoji: '🌱',
    mapSectorId: 'sector_chiquitos_pantanal',
    mapWorldNumber: 4,
    hintMessage: 'Semillas de Omega-3 vegetal y mucílago protector cultivadas en las tierras bajas chiquitanas.',
  },
  achachairu_moxos: {
    region: 'Amazonía',
    subRegion: 'Bosques de Santa Cruz & Moxos',
    department: 'Santa Cruz & Beni',
    altitudeRange: '250 - 550 msnm',
    biomeEmoji: '🍊',
    mapSectorId: 'sector_chiquitos_pantanal',
    mapWorldNumber: 4,
    hintMessage: 'Fruta endémica boliviana de pulpa agridulce con gutiferonas anticancerígenas. En las tierras cálidas de Moxos.',
  },
  baru_chiquitano: {
    region: 'Amazonía',
    subRegion: 'Bosque Seco Chiquitano',
    department: 'Santa Cruz',
    altitudeRange: '300 - 600 msnm',
    biomeEmoji: '🥜',
    mapSectorId: 'sector_chiquitos_pantanal',
    mapWorldNumber: 4,
    hintMessage: 'Almendra silvestre chiquitana cargada de zinc y grasas saludables. En los bosques secos de Santa Cruz.',
  },
};

/**
 * Fallback resolver if a newly added ingredient is not yet in the dictionary
 */
export function resolveIngredientGeography(ingredientId: string): GeographicIngredientClue {
  if (BOLIVIAN_SUPERFOOD_GEOGRAPHY[ingredientId]) {
    return BOLIVIAN_SUPERFOOD_GEOGRAPHY[ingredientId];
  }

  // Infer from raw superfood catalog if available
  const raw = BOLIVIAN_SUPERFOODS.find((i) => i.id === ingredientId);
  if (raw) {
    const regionLower = (raw.regionBolivia || '').toLowerCase();
    if (regionLower.includes('altiplano') || regionLower.includes('uyuni') || regionLower.includes('potosí') || regionLower.includes('oruro') || regionLower.includes('la paz')) {
      return {
        region: 'Altiplano',
        subRegion: raw.regionBolivia,
        department: 'Altiplano Andino',
        altitudeRange: raw.altitudeRange || '3.600 - 4.200 msnm',
        biomeEmoji: '🏔️',
        mapSectorId: 'sector_uyuni_salina',
        mapWorldNumber: 1,
        hintMessage: `Descubre ${raw.name} explorando las alturas del Altiplano Boliviano.`,
      };
    }
    if (regionLower.includes('valle') || regionLower.includes('cochabamba') || regionLower.includes('chuquisaca') || regionLower.includes('tarija')) {
      return {
        region: 'Valles',
        subRegion: raw.regionBolivia,
        department: 'Valles Interandinos',
        altitudeRange: raw.altitudeRange || '2.000 - 2.800 msnm',
        biomeEmoji: '🌱',
        mapSectorId: 'sector_mizque_cliza',
        mapWorldNumber: 2,
        hintMessage: `Descubre ${raw.name} explorando los valles interandinos y quebradas fértiles.`,
      };
    }
  }

  // Default fallback to Amazonía / Tierras Bajas
  return {
    region: 'Amazonía',
    subRegion: 'Tierras Bajas de Bolivia',
    department: 'Santa Cruz, Beni & Pando',
    altitudeRange: '150 - 900 msnm',
    biomeEmoji: '🌿',
    mapSectorId: 'sector_manuripi_riberalta',
    mapWorldNumber: 4,
    hintMessage: `Descubre este ingrediente en las llanuras y selvas de la Amazonía boliviana.`,
  };
}

/**
 * Custom React Hook: useRecipeSynthesis
 * Evaluates the user_knowledge_state vector against a specific Andean recipe or all recipes.
 */
export function useRecipeSynthesis(recipe: AndeanRecipe): RecipeSynthesisStatus {
  const {
    state,
    allIngredients,
    addXP,
    checkAndUnlockBadge,
  } = useNutritionGame();

  // Read cleared nodes from localStorage if present
  const clearedNodeIds: string[] = useMemo(() => {
    if (typeof window === 'undefined') return [];
    try {
      const stored = localStorage.getItem('nutriandina_cleared_nodes');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }, []);

  // Compute the comprehensive User Knowledge Vector
  const userKnowledgeState: UserKnowledgeStateVector = useMemo(() => {
    const unlockedSet = new Set<string>([
      ...(state.unlockedIngredients || []),
      ...(state.discoveredProductIds || []),
    ]);

    const totalInWorld = allIngredients.length || 18;
    const knownCount = unlockedSet.size;
    const ratio = Math.min(1, knownCount / totalInWorld);

    // Regional breakdown
    const regionalStats: Record<BolivianRegion, { known: number; total: number; ratio: number }> = {
      Altiplano: { known: 0, total: 0, ratio: 0 },
      Valles: { known: 0, total: 0, ratio: 0 },
      Amazonía: { known: 0, total: 0, ratio: 0 },
    };

    allIngredients.forEach((ing) => {
      const geo = resolveIngredientGeography(ing.id);
      regionalStats[geo.region].total += 1;
      if (unlockedSet.has(ing.id)) {
        regionalStats[geo.region].known += 1;
      }
    });

    (['Altiplano', 'Valles', 'Amazonía'] as BolivianRegion[]).forEach((reg) => {
      const s = regionalStats[reg];
      s.ratio = s.total > 0 ? s.known / s.total : 0;
    });

    return {
      unlockedIngredientIds: Array.from(unlockedSet),
      discoveredProductIds: state.discoveredProductIds || [],
      clearedNodeIds,
      totalSuperfoodsKnown: knownCount,
      totalSuperfoodsInWorld: totalInWorld,
      knowledgeRatio: ratio,
      knowledgePercentage: Math.round(ratio * 100),
      regionalMastery: regionalStats,
      altitudeMeters: state.playerAltitudeMeters || 3640,
      activeGoal: state.activeGoal || 'oxigenacion_altura',
    };
  }, [state.unlockedIngredients, state.discoveredProductIds, state.playerAltitudeMeters, state.activeGoal, allIngredients, clearedNodeIds]);

  // Evaluate the specific recipe dependencies
  const evaluation = useMemo(() => {
    const requiredReqs = recipe.requiredIngredients || [];
    const unlockedSet = new Set<string>(userKnowledgeState.unlockedIngredientIds);

    const missingList: MissingIngredientHint[] = [];
    const availableList: AvailableIngredientSummary[] = [];

    const missingByRegion: Record<BolivianRegion, MissingIngredientHint[]> = {
      Altiplano: [],
      Valles: [],
      Amazonía: [],
    };

    requiredReqs.forEach((req: RecipeIngredientRequirement) => {
      const isKnown = unlockedSet.has(req.ingredientId);
      const ingredientDef = allIngredients.find((i) => i.id === req.ingredientId);
      const geo = resolveIngredientGeography(req.ingredientId);
      const inStock = state.pantryStock[req.ingredientId] || 0;

      if (!isKnown) {
        const hint: MissingIngredientHint = {
          ingredientId: req.ingredientId,
          name: ingredientDef?.name || req.ingredientId.replace(/_/g, ' '),
          nativeName: ingredientDef?.quechuaAymaraName,
          emoji: ingredientDef?.imageEmoji || geo.biomeEmoji,
          isKeySuperfood: req.isKeySuperfood,
          requiredGrams: req.amountGrams,
          region: geo.region,
          subRegion: geo.subRegion,
          department: geo.department,
          altitudeRange: geo.altitudeRange,
          biomeEmoji: geo.biomeEmoji,
          mapSectorId: geo.mapSectorId,
          mapWorldNumber: geo.mapWorldNumber,
          hintMessage: geo.hintMessage,
        };

        missingList.push(hint);
        missingByRegion[geo.region].push(hint);
      } else {
        availableList.push({
          ingredientId: req.ingredientId,
          name: ingredientDef?.name || req.ingredientId.replace(/_/g, ' '),
          emoji: ingredientDef?.imageEmoji || '✨',
          region: geo.region,
          amountGrams: req.amountGrams,
          isKeySuperfood: req.isKeySuperfood,
          inStockGrams: inStock,
          hasEnoughPantryStock: inStock >= req.amountGrams,
        });
      }
    });

    const totalReq = requiredReqs.length || 1;
    const availableCount = availableList.length;
    const completenessRatio = availableCount / totalReq;
    const isSynthesizable = missingList.length === 0;
    const isSynthesized = (state.savedRecipeIds || []).includes(recipe.id);

    return {
      isSynthesizable,
      isSynthesized,
      completenessRatio,
      completionPercentage: Math.round(completenessRatio * 100),
      requiredIngredientsCount: totalReq,
      unlockedIngredientsCount: availableCount,
      missingIngredientsCount: missingList.length,
      missingIngredients: missingList,
      availableIngredients: availableList,
      missingByRegion,
      regionalMissingCounts: {
        Altiplano: missingByRegion.Altiplano.length,
        Valles: missingByRegion.Valles.length,
        Amazonía: missingByRegion.Amazonía.length,
      },
    };
  }, [recipe, userKnowledgeState.unlockedIngredientIds, allIngredients, state.pantryStock, state.savedRecipeIds]);

  // Synthesis action execution
  const synthesizeRecipe = useCallback(() => {
    if (!evaluation.isSynthesizable) {
      retroAudio.playLockedSound();
      haptics.trigger('warning');
      return {
        success: false,
        message: `Faltan ${evaluation.missingIngredientsCount} superalimentos para completar la síntesis ancestral.`,
      };
    }

    try {
      // Audio & Tactile feedback
      retroAudio.playSuccessSound();
      haptics.trigger('heavy');

      // Confetti celebration
      confetti({
        particleCount: 50,
        spread: 65,
        origin: { y: 0.65 },
        colors: ['#f59e0b', '#10b981', '#f43f5e', '#ffffff'],
      });

      // Award XP
      addXP(150, `Síntesis biocultural: ${recipe.title}`);
      recordQuestAction('cook');

      // Dispatch to Chasqui LiveOps Engine
      const dept = (recipe.departmentOrigin || '').toLowerCase();
      const liveOpsRegion =
        dept.includes('paz') || dept.includes('oruro') || dept.includes('potosí') || dept.includes('potosi')
          ? 'Altiplano'
          : dept.includes('cochabamba') || dept.includes('chuquisaca') || dept.includes('tarija')
          ? 'Valles'
          : 'Amazonía';

      dispatchLiveOpsAction({
        requirementType: 'synthesize_recipe',
        region: liveOpsRegion,
        amount: 1,
      });

      // Check mastery badge if recipe targets health goals
      if (recipe.difficulty === 'Ancestral') {
        checkAndUnlockBadge('master_recipe_tiwanaku');
      }

      // Persist recipe to saved list in localStorage state if not already present
      if (typeof window !== 'undefined') {
        const rawState = localStorage.getItem('nutriandina_bolivia_state_v1');
        if (rawState) {
          try {
            const parsed = JSON.parse(rawState);
            const currentSaved: string[] = parsed.savedRecipeIds || [];
            if (!currentSaved.includes(recipe.id)) {
              parsed.savedRecipeIds = [...currentSaved, recipe.id];
              localStorage.setItem('nutriandina_bolivia_state_v1', JSON.stringify(parsed));
            }
          } catch {
            // ignore
          }
        }
      }

      return {
        success: true,
        message: `¡Receta sintetizada con éxito! "${recipe.title}" ha sido incorporada a tu recetario ancestral (+150 XP).`,
      };
    } catch {
      return {
        success: true,
        message: `¡Receta sintetizada con éxito en tu libro ancestral!`,
      };
    }
  }, [evaluation.isSynthesizable, evaluation.missingIngredientsCount, recipe, addXP, checkAndUnlockBadge]);

  return {
    recipe,
    isSynthesizable: evaluation.isSynthesizable,
    isSynthesized: evaluation.isSynthesized,
    completenessRatio: evaluation.completenessRatio,
    completionPercentage: evaluation.completionPercentage,
    requiredIngredientsCount: evaluation.requiredIngredientsCount,
    unlockedIngredientsCount: evaluation.unlockedIngredientsCount,
    missingIngredientsCount: evaluation.missingIngredientsCount,
    missingIngredients: evaluation.missingIngredients,
    availableIngredients: evaluation.availableIngredients,
    missingByRegion: evaluation.missingByRegion,
    regionalMissingCounts: evaluation.regionalMissingCounts,
    userKnowledgeState,
    synthesizeRecipe,
  };
}
