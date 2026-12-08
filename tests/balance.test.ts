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
   * Invariant (audit finding A2): the lunch goal must be reachable with realistic portions.
   * It holds since dataset v0.6.0 filled the iron and calcium gaps and only energy keeps an
   * upper band (A6): 156 of 19,682 plates balance all five nutrients (8 Dec 2026).
   */
  it(
    `A2: some plate with at most ${MAX_REALISTIC_SERVINGS} servings per food balances all five nutrients`,
    () => {
      expect(balanced).toBeGreaterThan(0);
    }
  );
});
