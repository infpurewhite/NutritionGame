/**
 * NutriAndina Bolivia - AI Nutrition & Plate Evaluation Types
 * Evidence-based Andean functional nutrition schemas with strict evidentiary tiers.
 */

export type EvidentiaryTier = 'Supported' | 'Inference' | 'Speculative';

export interface MicronutrientSynergy {
  pair: string;
  mechanism: string;
  tier: EvidentiaryTier;
}

export interface PlateEvaluationRequest {
  ingredients: string[];
  altitudeMeters?: number;
  goalId?: string;
}

export interface PlateEvaluationResponse {
  efficiency_score: number; // 0 - 100
  macronutrient_balance_summary: string;
  micronutrient_synergies: MicronutrientSynergy[];
  altitude_adaptation_notes: string;
  safety_advisory: string | null;
}

export interface PlateEvaluationResult {
  data: PlateEvaluationResponse;
  isOfflineFallback: boolean;
  error?: string;
}
