import { describe, expect, it } from 'vitest';
import datasetJson from '../src/data/andean-crops.json';
import portionsJson from '../src/data/portions.json';
import referenceIntakesJson from '../src/data/reference-intakes.json';
import scenariosJson from '../src/data/scenarios.json';
import { deriveCropAvailability } from '../src/domain/crops';
import { evaluatePlate } from '../src/domain/scoring';
import {
  SCORED_NUTRIENTS,
  type AndeanCropsDataset,
  type PlateItem,
  type PortionsFile,
  type ReferenceIntakesFile,
  type Scenario,
} from '../src/domain/types';

const MAX_REALISTIC_SERVINGS = 2;

/** Counts plates (0..max whole servings of each playable food) balanced on all five nutrients. */
function countFullyBalancedPlates(maxServings: number): { plates: number; balanced: number } {
  const portions = (portionsJson as unknown as PortionsFile).portions;
  const catalog = deriveCropAvailability(datasetJson as unknown as AndeanCropsDataset, portions);
  const refs = referenceIntakesJson as unknown as ReferenceIntakesFile;
  const lunch = (scenariosJson as unknown as Scenario[])[0];
  const foods = catalog.playable.filter((crop) => portions[crop.id]).map((crop) => crop.id);

  let plates = 0;
  let balanced = 0;
  const servings = new Array<number>(foods.length).fill(0);
  const visit = (index: number): void => {
    if (index === foods.length) {
      const items: PlateItem[] = foods
        .map((cropId, i) => ({ cropId, servings: servings[i] }))
        .filter((item) => item.servings > 0);
      if (items.length === 0) return;
      plates += 1;
      const result = evaluatePlate(items, catalog.byId, portions, lunch, refs);
      if (SCORED_NUTRIENTS.every((n) => result.nutrients[n].status === 'balanced')) balanced += 1;
      return;
    }
    for (let k = 0; k <= maxServings; k += 1) {
      servings[index] = k;
      visit(index + 1);
    }
  };
  visit(0);
  return { plates, balanced };
}

describe('game balance', () => {
  // Computed at collection time so that an error here fails the file instead of
  // being absorbed by the expected-failure test below.
  const { plates, balanced } = countFullyBalancedPlates(MAX_REALISTIC_SERVINGS);

  it('enumerates the realistic plates', () => {
    expect(plates).toBeGreaterThan(0);
  });

  /**
   * Invariant: the lunch goal must be reachable with realistic portions.
   * Known gap (audit findings A2 and A6). Dataset v0.6.0 filled the iron and calcium gaps
   * (values re-checked against FoodData Central on 8 Dec 2026), but no plate reaches the goal:
   * of the 4,618 plates with energy in band, 163 also reach the calcium band, and all 163 have
   * protein above the 2× target cap. That cap is a game heuristic, not a sourced limit (A6);
   * with an energy-only upper band, 156 plates balance. `it.fails` records the gap without
   * breaking CI; it turns red once the gap closes, and `.fails` should then be removed.
   */
  it.fails(
    `A2/A6 (known gap): some plate with at most ${MAX_REALISTIC_SERVINGS} servings per food balances all five nutrients`,
    () => {
      expect(balanced).toBeGreaterThan(0);
    }
  );
});
