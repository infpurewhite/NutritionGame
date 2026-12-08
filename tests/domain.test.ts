import { describe, expect, it } from 'vitest';
import datasetJson from '../src/data/andean-crops.json';
import portionsJson from '../src/data/portions.json';
import referenceIntakesJson from '../src/data/reference-intakes.json';
import scenariosJson from '../src/data/scenarios.json';
import { deriveCropAvailability } from '../src/domain/crops';
import {
  calculatePortionNutrients,
  evaluatePlate,
  getRawEquivalentGrams,
} from '../src/domain/scoring';
import type {
  AndeanCropsDataset,
  PortionsFile,
  ReferenceIntakesFile,
  Scenario,
} from '../src/domain/types';

const dataset = datasetJson as unknown as AndeanCropsDataset;
const portions = portionsJson as unknown as PortionsFile;
const referenceIntakes = referenceIntakesJson as unknown as ReferenceIntakesFile;
const lunchScenario = (scenariosJson as unknown as Scenario[])[0];

describe('deriveCropAvailability (playable/locked derivation)', () => {
  it('derives the 9 playable crops (sourced values and a portion rule) and 26 locked crops from v0.6.0', () => {
    const catalog = deriveCropAvailability(dataset, portions.portions);

    const playableIds = catalog.playable.map((c) => c.id).sort();
    expect(playableIds).toEqual([
      'cape-gooseberry',
      'cherimoya',
      'common-bean',
      'kiwicha',
      'lima-bean',
      'naranjilla',
      'peanut',
      'potato',
      'quinoa',
    ]);
    expect(catalog.locked).toHaveLength(26);
    // v0.6.0 verifies every crop, so each locked crop waits only for a sourced portion rule
    expect(catalog.locked.every((crop) => crop.lockReason === 'no_portion')).toBe(true);
  });

  it('unlocks a crop once it has a sourced value and a portion rule', () => {
    const withPortion = { ...portions.portions, canihua: portions.portions['quinoa'] };
    const catalog = deriveCropAvailability(dataset, withPortion);
    expect(catalog.byId['canihua'].playable).toBe(true);
    expect(catalog.byId['canihua'].lockReason).toBeNull();
    expect(catalog.byId['canihua'].rawValuesPer100g.protein).toBe(15.7);
    // A value the dataset lacks stays null ("no data"), never zero
    expect(catalog.byId['canihua'].rawValuesPer100g.fibre).toBeNull();
    expect(catalog.playable).toHaveLength(10);
  });

  it('locks a crop with unverified or no values, even when it has a portion rule', () => {
    const cloned: AndeanCropsDataset = structuredClone(dataset);
    const quinoa = cloned.crops.find((c) => c.id === 'quinoa');
    const kiwicha = cloned.crops.find((c) => c.id === 'kiwicha');
    const potato = cloned.crops.find((c) => c.id === 'potato');
    if (!quinoa?.composition || !kiwicha?.composition || !potato) {
      throw new Error('fixture crops missing');
    }
    for (const entry of Object.values(quinoa.composition.values)) entry.verification = 'unverified';
    kiwicha.composition.values.calcium.verification = 'unverified';
    delete potato.composition;

    const catalog = deriveCropAvailability(cloned, portions.portions);
    expect(catalog.byId['quinoa'].lockReason).toBe('unverified');
    expect(catalog.byId['quinoa'].rawValuesPer100g.energy).toBeNull();
    expect(catalog.byId['quinoa'].nutrientVerification.energy).toBeNull();
    expect(catalog.byId['potato'].lockReason).toBe('no_data');
    // One unverified value does not lock a crop: that value is treated as missing
    expect(catalog.byId['kiwicha'].playable).toBe(true);
    expect(catalog.byId['kiwicha'].rawValuesPer100g.calcium).toBeNull();
    expect(catalog.playable).toHaveLength(7);
  });

  it('flags proxy matches (kiwicha and cape-gooseberry) from composition.match', () => {
    const catalog = deriveCropAvailability(dataset, portions.portions);
    const proxyIds = catalog.playable
      .filter((c) => c.isProxy)
      .map((c) => c.id)
      .sort();
    expect(proxyIds).toEqual(['cape-gooseberry', 'kiwicha']);
  });

  it('keeps the tarwi raw-toxicity warning and takes both names from the dataset', () => {
    const catalog = deriveCropAvailability(dataset, portions.portions);
    expect(catalog.byId['tarwi'].playable).toBe(false);
    expect(catalog.byId['tarwi'].lockReason).toBe('no_portion');
    expect(catalog.byId['tarwi'].toxicRawWarning).toBe(true);

    expect(catalog.byId['ulluco'].names).toEqual({ en: 'Ulluco', es: 'Olluco' });
    expect(catalog.byId['cape-gooseberry'].names).toEqual({ en: 'Cape gooseberry', es: 'Aguaymanto' });
    expect(catalog.byId['purple-corn'].names.es).toBe('Maíz morado');
  });

  it('records the composition source and the evidence level of each value used in play', () => {
    const catalog = deriveCropAvailability(dataset, portions.portions);
    expect(catalog.byId['quinoa'].sourceId).toBe('usda-sr-legacy-2018');
    expect(catalog.byId['quinoa'].nutrientVerification.energy).toBe('verified');
    expect(catalog.byId['oca'].sourceId).toBe('ins-2023-tpca');
    // Cape gooseberry has no fibre value: no evidence level either
    expect(catalog.byId['cape-gooseberry'].nutrientVerification.fibre).toBeNull();
  });
});

describe('portion conversion and as-eaten nutrient calculations', () => {
  const catalog = deriveCropAvailability(dataset, portions.portions);

  it('converts cooked quinoa serving (140 g) to dry raw equivalent via yield factor 3.06', () => {
    const quinoa = catalog.byId['quinoa'];
    const rule = portions.portions['quinoa'];

    const rawGrams = getRawEquivalentGrams(rule, 1);
    expect(rawGrams).toBeCloseTo(140 / 3.06, 4);

    const nutrients = calculatePortionNutrients(quinoa, rule, 1);
    // 368 kcal / 100 g raw * (140 / 3.06 g) ≈ 168.37 kcal (NOT 368 * 1.4 = 515.2 kcal!)
    expect(nutrients.energy).toBeCloseTo((368 * (140 / 3.06)) / 100, 2);
    expect(nutrients.energy!).toBeLessThan(200);
    expect(nutrients.protein).toBeCloseTo((14.12 * (140 / 3.06)) / 100, 2);
  });

  it('preserves null for missing nutrients rather than converting to zero', () => {
    const gooseberry = catalog.byId['cape-gooseberry'];
    const nutrients = calculatePortionNutrients(gooseberry, portions.portions['cape-gooseberry'], 1);
    // The source record (USDA FDC 173043) reports no dietary fibre for cape gooseberry
    expect(nutrients.fibre).toBeNull();
    expect(nutrients.energy).toBeCloseTo(53 * 1.4, 2);
    expect(nutrients.calcium).toBeCloseTo(9 * 1.4, 2);
  });
});

describe('evaluatePlate (scoring logic & no-data handling)', () => {
  const catalog = deriveCropAvailability(dataset, portions.portions);

  it('returns empty state with null overall score when plate has no items', () => {
    const result = evaluatePlate(
      [],
      catalog.byId,
      portions.portions,
      lunchScenario,
      referenceIntakes
    );
    expect(result.isEmpty).toBe(true);
    expect(result.overallScore).toBeNull();
    expect(result.totalCookedGrams).toBe(0);
    expect(result.nutrients.energy.status).toBe('empty');
  });

  it('excludes a nutrient with no data on any plate item instead of scoring it as zero', () => {
    // Cape gooseberry has sourced energy, protein, iron and calcium, but no fibre value
    const result = evaluatePlate(
      [{ cropId: 'cape-gooseberry', servings: 1 }],
      catalog.byId,
      portions.portions,
      lunchScenario,
      referenceIntakes
    );

    expect(result.isEmpty).toBe(false);
    expect(result.scoredNutrientCount).toBe(4);
    expect(result.excludedNutrientCount).toBe(1);

    const fibre = result.nutrients.fibre;
    expect(fibre.status).toBe('no_data');
    expect(fibre.total).toBeNull();
    expect(fibre.score).toBeNull();
    expect(fibre.missingDataCropIds).toEqual(['cape-gooseberry']);

    // The overall score averages only the 4 nutrients with data, not 5
    const scores = (['energy', 'protein', 'iron', 'calcium'] as const).map(
      (n) => result.nutrients[n].score ?? 0
    );
    expect(result.overallScore).toBe(Math.round(scores.reduce((a, b) => a + b, 0) / 4));
  });

  it('treats a partial total below the band as an unscored minimum ("incomplete"), never as zero', () => {
    // Quinoa has fibre (7.0 g/100 g raw); cape gooseberry lacks fibre
    const result = evaluatePlate(
      [
        { cropId: 'quinoa', servings: 1 },
        { cropId: 'cape-gooseberry', servings: 1 },
      ],
      catalog.byId,
      portions.portions,
      lunchScenario,
      referenceIntakes
    );

    const fibre = result.nutrients.fibre;
    expect(fibre.status).toBe('incomplete');
    expect(fibre.hasPartialData).toBe(true);
    expect(fibre.missingDataCropIds).toEqual(['cape-gooseberry']);
    // The shown total is quinoa's contribution only: a minimum, not the plate's fibre
    expect(fibre.total).toBeCloseTo((7.0 * (140 / 3.06)) / 100, 4);
    // ...and it is not scored, because cape gooseberry's fibre could close the gap
    expect(fibre.score).toBeNull();
    expect(result.scoredNutrientCount).toBe(4);
    expect(result.excludedNutrientCount).toBe(1);
    // Energy is present on both, so no partial data
    expect(result.nutrients.energy.hasPartialData).toBe(false);
    expect(result.nutrients.energy.missingDataCropIds).toEqual([]);
  });

  it('scores a partial total that already reaches the band, since the true total can only be higher', () => {
    // One serving of common bean gives 146 % of the fibre target; cape gooseberry has no fibre value
    const result = evaluatePlate(
      [
        { cropId: 'common-bean', servings: 1 },
        { cropId: 'cape-gooseberry', servings: 1 },
      ],
      catalog.byId,
      portions.portions,
      lunchScenario,
      referenceIntakes
    );

    const fibre = result.nutrients.fibre;
    expect(fibre.hasPartialData).toBe(true);
    expect(fibre.missingDataCropIds).toEqual(['cape-gooseberry']);
    expect(fibre.percentOfTarget).toBe(146);
    expect(fibre.status).toBe('balanced');
    expect(fibre.score).toBe(100);
  });

  it('averages the overall score over scored nutrients only, leaving out incomplete ones', () => {
    const result = evaluatePlate(
      [
        { cropId: 'quinoa', servings: 1 },
        { cropId: 'cape-gooseberry', servings: 1 },
      ],
      catalog.byId,
      portions.portions,
      lunchScenario,
      referenceIntakes
    );
    const scored = (['energy', 'protein', 'iron', 'calcium'] as const).map(
      (n) => result.nutrients[n].score ?? 0
    );
    expect(result.overallScore).toBe(Math.round(scored.reduce((a, b) => a + b, 0) / 4));
  });

  it('scores a balanced Andean lunch plate high and detects over-target energy', () => {
    // Balanced lunch: quinoa + common bean + kiwicha + peanut + cherimoya
    const balanced = evaluatePlate(
      [
        { cropId: 'quinoa', servings: 1 },
        { cropId: 'common-bean', servings: 1 },
        { cropId: 'kiwicha', servings: 1 },
        { cropId: 'peanut', servings: 1 },
        { cropId: 'cherimoya', servings: 1 },
      ],
      catalog.byId,
      portions.portions,
      lunchScenario,
      referenceIntakes
    );

    // Every value on this plate is sourced, so all five nutrients are scored
    expect(balanced.scoredNutrientCount).toBe(5);
    expect(balanced.excludedNutrientCount).toBe(0);
    expect(balanced.nutrients.energy.status).toBe('balanced');
    expect(balanced.nutrients.iron.status).toBe('balanced');
    // Protein is just over 2× its target: in range, since a reference intake is not an upper limit
    expect(balanced.nutrients.protein.status).toBe('balanced');
    expect(balanced.overallScore!).toBeGreaterThanOrEqual(75);

    // Excessive peanuts pushes energy clearly into "over"
    const overEnergy = evaluatePlate(
      [{ cropId: 'peanut', servings: 8 }],
      catalog.byId,
      portions.portions,
      lunchScenario,
      referenceIntakes
    );
    expect(overEnergy.nutrients.energy.status).toBe('over');
    expect(overEnergy.nutrients.energy.score!).toBeLessThan(100);
  });

  it('marks only energy as over: other targets are not upper limits (A6)', () => {
    const result = evaluatePlate(
      [{ cropId: 'peanut', servings: 8 }],
      catalog.byId,
      portions.portions,
      lunchScenario,
      referenceIntakes
    );
    expect(result.nutrients.energy.status).toBe('over');
    for (const nutrient of ['protein', 'fibre', 'iron', 'calcium'] as const) {
      expect(result.nutrients[nutrient].status).not.toBe('over');
    }
    // Protein far above its target still scores in full
    expect(result.nutrients.protein.percentOfTarget!).toBeGreaterThan(300);
    expect(result.nutrients.protein.status).toBe('balanced');
    expect(result.nutrients.protein.score).toBe(100);
  });

  it('ignores locked crops even if passed in plate items', () => {
    const result = evaluatePlate(
      [{ cropId: 'tarwi', servings: 2 }],
      catalog.byId,
      portions.portions,
      lunchScenario,
      referenceIntakes
    );
    expect(result.isEmpty).toBe(true);
    expect(result.overallScore).toBeNull();
  });
});
