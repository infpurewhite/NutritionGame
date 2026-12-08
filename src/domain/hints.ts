import { calculatePortionNutrients, UPPER_BALANCED_RATIO } from './scoring';
import {
  SCORED_NUTRIENTS,
  type DerivedCrop,
  type PlateEvaluation,
  type PlateItem,
  type PortionRule,
  type ScoredNutrient,
} from './types';

/** One actionable line of feedback about the current plate. */
export type PlateHint =
  | { kind: 'reduce'; nutrient: ScoredNutrient; cropId: string }
  | { kind: 'add'; nutrient: ScoredNutrient; cropId: string; percentPerServing: number }
  | { kind: 'all-in-range'; uncheckedCount: number };

export interface HintContext {
  cropsById: Record<string, DerivedCrop>;
  portionsById: Record<string, PortionRule>;
}

/**
 * Picks one hint for the plate, or null when the plate is empty.
 *
 * Priority:
 * 1. Energy above its band: reduce the largest energy source on the plate.
 * 2. The most deficient "short" nutrient: add the playable food that gives the most of it
 *    per serving without pushing energy above its band (largest source if none fits).
 * 3. Any other nutrient above its band: reduce its largest source on the plate.
 * 4. Otherwise every scored nutrient is in range.
 *
 * "no_data" and "incomplete" nutrients are never targeted: their true total is unknown.
 */
export function getPlateHint(
  evaluation: PlateEvaluation,
  plateItems: readonly PlateItem[],
  context: HintContext
): PlateHint | null {
  if (evaluation.isEmpty) return null;

  if (evaluation.nutrients.energy.status === 'over') {
    const cropId = largestSourceOnPlate('energy', plateItems, context);
    if (cropId) return { kind: 'reduce', nutrient: 'energy', cropId };
  }

  const shortNutrients = SCORED_NUTRIENTS.filter(
    (n) => evaluation.nutrients[n].status === 'short'
  ).sort(
    (a, b) =>
      (evaluation.nutrients[a].percentOfTarget ?? 0) -
      (evaluation.nutrients[b].percentOfTarget ?? 0)
  );
  for (const nutrient of shortNutrients) {
    const choice = bestFoodToAdd(nutrient, evaluation, context);
    if (choice) {
      const target = evaluation.nutrients[nutrient].target;
      return {
        kind: 'add',
        nutrient,
        cropId: choice.cropId,
        percentPerServing: target > 0 ? Math.round((choice.perServing / target) * 100) : 0,
      };
    }
  }

  const overNutrients = SCORED_NUTRIENTS.filter(
    (n) => n !== 'energy' && evaluation.nutrients[n].status === 'over'
  ).sort(
    (a, b) =>
      (evaluation.nutrients[b].percentOfTarget ?? 0) -
      (evaluation.nutrients[a].percentOfTarget ?? 0)
  );
  for (const nutrient of overNutrients) {
    const cropId = largestSourceOnPlate(nutrient, plateItems, context);
    if (cropId) return { kind: 'reduce', nutrient, cropId };
  }

  return { kind: 'all-in-range', uncheckedCount: evaluation.excludedNutrientCount };
}

/** Returns the plate item that contributes the most of a nutrient, or null if none has data. */
function largestSourceOnPlate(
  nutrient: ScoredNutrient,
  plateItems: readonly PlateItem[],
  { cropsById, portionsById }: HintContext
): string | null {
  let best: { cropId: string; amount: number } | null = null;
  for (const item of plateItems) {
    const crop = cropsById[item.cropId];
    const portion = portionsById[item.cropId];
    if (!crop?.playable || !portion || item.servings <= 0) continue;
    const amount = calculatePortionNutrients(crop, portion, item.servings)[nutrient];
    if (amount !== null && (best === null || amount > best.amount)) {
      best = { cropId: crop.id, amount };
    }
  }
  return best?.cropId ?? null;
}

/**
 * Ranks playable foods by how much of the nutrient one serving gives (ties by id) and
 * returns the first that keeps energy within its band, falling back to the top-ranked food.
 */
function bestFoodToAdd(
  nutrient: ScoredNutrient,
  evaluation: PlateEvaluation,
  { cropsById, portionsById }: HintContext
): { cropId: string; perServing: number } | null {
  const options = Object.values(cropsById)
    .filter((crop) => crop.playable && portionsById[crop.id])
    .map((crop) => ({
      cropId: crop.id,
      perServing: calculatePortionNutrients(crop, portionsById[crop.id], 1),
    }))
    .filter((option) => (option.perServing[nutrient] ?? 0) > 0)
    .sort(
      (a, b) =>
        (b.perServing[nutrient] ?? 0) - (a.perServing[nutrient] ?? 0) ||
        a.cropId.localeCompare(b.cropId)
    );
  if (options.length === 0) return null;

  const energy = evaluation.nutrients.energy;
  const energyUpper = UPPER_BALANCED_RATIO.energy;
  const keepsEnergyInBand = (option: (typeof options)[number]): boolean =>
    energy.total === null ||
    energyUpper === null ||
    option.perServing.energy === null ||
    energy.target <= 0 ||
    (energy.total + option.perServing.energy) / energy.target <= energyUpper;

  const choice = options.find(keepsEnergyInBand) ?? options[0];
  return { cropId: choice.cropId, perServing: choice.perServing[nutrient] ?? 0 };
}
