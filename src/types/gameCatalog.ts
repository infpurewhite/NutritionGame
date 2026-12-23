/**
 * Unified Game Catalog Schema & Master Record Contracts
 * Single-source-of-truth types for Andean superfoods, altitudinal zones,
 * active pedagogical challenges, and culinary synergy perks.
 */

import { BolivianRegion } from '../hooks/useRecipeSynthesis';
import { AndeanIngredient, AndeanRecipe } from './nutrition';

export type AndeanWorldId = 'tierras_bajas' | 'valles' | 'altiplano';

export interface AltitudinalZone {
  id: string;
  worldId: AndeanWorldId;
  name: string;
  regionalTitle: string;
  minAltitudeMeters: number;
  maxAltitudeMeters: number;
  averageTempCelsius: number;
  climateTag: string;
  colorTheme: {
    primary: string;
    secondary: string;
    glow: string;
    contour: string;
  };
}

export type PedagogicalChallengeType =
  | 'altitude_matching'      // Match crop to its thermal altitude band (0m to 4200m+)
  | 'ancestral_processing'   // Tactile multi-step sequence (Chuño freeze-thaw or Quinoa washing)
  | 'nutrient_synergy'       // Pair micronutrient catalyst (Iron + Vit C)
  | 'tactile_trivia';        // High-stakes timed discovery question with instant feedback

export interface AltitudeMatchingConfig {
  targetMinAltitude: number;
  targetMaxAltitude: number;
  optimalAltitude: number;
  toleranceMeters: number;
  clue: string;
  scientificContext: string;
}

export interface AncestralProcessingStep {
  id: string;
  title: string;
  instruction: string;
  actionType: 'tap_freeze' | 'haptic_stomp' | 'swipe_rinse' | 'sun_dry';
}

export interface AncestralProcessingConfig {
  cropName: string;
  traditionalMethodName: string;
  culturalOrigin: string;
  /** Steps in their correct order. */
  steps: AncestralProcessingStep[];
  /** A plausible step that is not part of the technique. */
  decoy: { id: string; title: string; instruction: string };
  successLesson: string;
}

export interface NutrientSynergyConfig {
  targetNutrient: string;
  baseIngredientId: string;
  catalystIngredientIds: string[];
  explanation: string;
  bioavailabilityBoostPercent: number;
}

export interface PedagogicalChallenge {
  type: PedagogicalChallengeType;
  title: string;
  description: string;
  altitudeConfig?: AltitudeMatchingConfig;
  processingConfig?: AncestralProcessingConfig;
  synergyConfig?: NutrientSynergyConfig;
}

export interface CulinaryPerk {
  id: string;
  name: string;
  description: string;
  iconName: string;
  effectType: 'xp_boost' | 'altitude_stamina' | 'harvest_yield' | 'path_reveal';
  targetWorldId?: AndeanWorldId;
  magnitudePercent: number;
  durationMinutes: number;
}

export interface SuperfoodMasterRecord {
  id: string;
  scientificName: string;
  commonName: string;
  aymaraName?: string;
  quechuaName?: string;
  shortDescription: string;
  region: BolivianRegion;
  worldId: AndeanWorldId;
  zone: AltitudinalZone;
  primaryNutrient: string;
  pedagogicalChallenge: PedagogicalChallenge;
  harvestGramsDefault: number;
  xpReward: number;
  associatedRecipeId?: string;
  unlockedPerk?: CulinaryPerk;
}
