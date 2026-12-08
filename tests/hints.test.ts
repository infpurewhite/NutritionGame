import { describe, expect, it } from 'vitest';
import datasetJson from '../src/data/andean-crops.json';
import portionsJson from '../src/data/portions.json';
import referenceIntakesJson from '../src/data/reference-intakes.json';
import scenariosJson from '../src/data/scenarios.json';
import { deriveCropAvailability } from '../src/domain/crops';
import { getPlateHint, type HintContext } from '../src/domain/hints';
import { evaluatePlate } from '../src/domain/scoring';
import type {
  AndeanCropsDataset,
  DerivedCrop,
  PlateItem,
  PortionRule,
  PortionsFile,
  ReferenceIntakesFile,
  Scenario,
  ScoredNutrient,
} from '../src/domain/types';
import { formatPlateHint } from '../src/i18n/hints';
import { formatPercent } from '../src/i18n/strings';

const NUTRIENTS: readonly ScoredNutrient[] = ['energy', 'protein', 'fibre', 'iron', 'calcium'];
const EMPTY_TEXT = { en: '', es: '' };

/** Synthetic playable crop. With the 100 g, yield 1 test portion, values are per serving. */
function makeCrop(id: string, values: Partial<Record<ScoredNutrient, number>>): DerivedCrop {
  const valueOrNull = (n: ScoredNutrient) => values[n] ?? null;
  return {
    id,
    scientificName: id,
    cropGroup: 'fruit',
    foodCondition: 'fresh',
    names: { en: id, es: id },
    playable: true,
    lockReason: null,
    isProxy: false,
    toxicRawWarning: false,
    rawValuesPer100g: Object.fromEntries(NUTRIENTS.map((n) => [n, valueOrNull(n)])) as DerivedCrop['rawValuesPer100g'],
    missingNutrients: NUTRIENTS.filter((n) => values[n] === undefined),
    sourceRecord: null,
    sourceId: null,
    nutrientVerification: Object.fromEntries(
      NUTRIENTS.map((n) => [n, values[n] === undefined ? null : 'verified'])
    ) as DerivedCrop['nutrientVerification'],
    image: null,
  };
}

const TEST_PORTION: PortionRule = {
  servingGrams: 100,
  cookedYieldFactor: 1,
  preparedState: EMPTY_TEXT,
  householdMeasure: EMPTY_TEXT,
  servingSource: 'test',
  yieldSource: 'test',
  isAssumption: true,
  assumptionNote: EMPTY_TEXT,
};

/** Every meal target is 100 units, so per-serving values read directly as % of target. */
const TEST_REFS: ReferenceIntakesFile = {
  profileId: 'test',
  profileLabel: EMPTY_TEXT,
  nutrients: Object.fromEntries(
    NUTRIENTS.map((n) => [n, { dailyTarget: 100, unit: 'u', source: 'test', url: '' }])
  ) as ReferenceIntakesFile['nutrients'],
};

const TEST_SCENARIO: Scenario = {
  id: 'test',
  mealFraction: 1,
  referenceProfileId: 'test',
  title: EMPTY_TEXT,
  subtitle: EMPTY_TEXT,
  context: EMPTY_TEXT,
};

function hintsFor(crops: DerivedCrop[]) {
  const context: HintContext = {
    cropsById: Object.fromEntries(crops.map((c) => [c.id, c])),
    portionsById: Object.fromEntries(crops.map((c) => [c.id, TEST_PORTION])),
  };
  return (items: PlateItem[]) =>
    getPlateHint(
      evaluatePlate(items, context.cropsById, context.portionsById, TEST_SCENARIO, TEST_REFS),
      items,
      context
    );
}

describe('getPlateHint (synthetic foods)', () => {
  it('returns null for an empty plate', () => {
    expect(hintsFor([makeCrop('a', { energy: 50 })])([])).toBeNull();
  });

  it('asks to reduce the largest energy source when energy is over its band', () => {
    const hint = hintsFor([makeCrop('a', { energy: 100 }), makeCrop('d', { energy: 50 })]);
    expect(hint([{ cropId: 'a', servings: 1 }, { cropId: 'd', servings: 1 }])).toEqual({
      kind: 'reduce',
      nutrient: 'energy',
      cropId: 'a',
    });
  });

  it('puts excess energy before a short nutrient', () => {
    const hint = hintsFor([makeCrop('a', { energy: 130, calcium: 10 })]);
    expect(hint([{ cropId: 'a', servings: 1 }])).toMatchObject({ kind: 'reduce', nutrient: 'energy' });
  });

  it('targets the most deficient short nutrient with the food giving most of it per serving', () => {
    const hint = hintsFor([
      makeCrop('base', { energy: 100, calcium: 10, iron: 50 }),
      makeCrop('b', { energy: 10, calcium: 40 }),
      makeCrop('c', { energy: 5, calcium: 20 }),
    ]);
    expect(hint([{ cropId: 'base', servings: 1 }])).toEqual({
      kind: 'add',
      nutrient: 'calcium',
      cropId: 'b',
      percentPerServing: 40,
    });
  });

  it('skips a food that would push energy over its band', () => {
    const hint = hintsFor([
      makeCrop('base', { energy: 100, calcium: 10 }),
      makeCrop('top', { energy: 30, calcium: 50 }),
      makeCrop('fit', { energy: 10, calcium: 40 }),
    ]);
    expect(hint([{ cropId: 'base', servings: 1 }])).toMatchObject({ kind: 'add', cropId: 'fit' });
  });

  it('falls back to the top food when none keeps energy in band', () => {
    const hint = hintsFor([
      makeCrop('base', { energy: 119, calcium: 10 }),
      makeCrop('top', { energy: 30, calcium: 50 }),
      makeCrop('fit', { energy: 10, calcium: 40 }),
    ]);
    expect(hint([{ cropId: 'base', servings: 1 }])).toMatchObject({
      kind: 'add',
      cropId: 'top',
      percentPerServing: 50,
    });
  });

  it('never targets incomplete or no-data nutrients, whose true totals are unknown', () => {
    // Iron: f has 10 %, g has no value -> incomplete. Protein and fibre: no data.
    const hint = hintsFor([makeCrop('f', { energy: 100, iron: 10 }), makeCrop('g', { calcium: 100 })]);
    expect(hint([{ cropId: 'f', servings: 1 }, { cropId: 'g', servings: 1 }])).toEqual({
      kind: 'all-in-range',
      uncheckedCount: 3,
    });
  });

  it('never asks to cut a nutrient other than energy: only energy has an upper band', () => {
    // Protein at 300 % of target is in range; fibre, iron and calcium have no data
    const hint = hintsFor([makeCrop('e', { energy: 100, protein: 300 })]);
    expect(hint([{ cropId: 'e', servings: 1 }])).toEqual({ kind: 'all-in-range', uncheckedCount: 3 });
  });

  it('confirms when every nutrient is in range', () => {
    const hint = hintsFor([
      makeCrop('h', { energy: 100, protein: 100, fibre: 100, iron: 100, calcium: 100 }),
    ]);
    expect(hint([{ cropId: 'h', servings: 1 }])).toEqual({ kind: 'all-in-range', uncheckedCount: 0 });
  });
});

describe('getPlateHint and formatPlateHint (pinned dataset)', () => {
  const dataset = datasetJson as unknown as AndeanCropsDataset;
  const portions = (portionsJson as unknown as PortionsFile).portions;
  const catalog = deriveCropAvailability(dataset, portions);
  const refs = referenceIntakesJson as unknown as ReferenceIntakesFile;
  const lunch = (scenariosJson as unknown as Scenario[])[0];
  const context: HintContext = { cropsById: catalog.byId, portionsById: portions };

  it('suggests common bean for calcium on a potato-only plate (calcium is the largest gap)', () => {
    const items: PlateItem[] = [{ cropId: 'potato', servings: 1 }];
    const hint = getPlateHint(evaluatePlate(items, catalog.byId, portions, lunch, refs), items, context);
    expect(hint).toEqual({ kind: 'add', nutrient: 'calcium', cropId: 'common-bean', percentPerServing: 19 });
  });

  it('renders grammatical sentences in both languages', () => {
    const add = { kind: 'add', nutrient: 'calcium', cropId: 'common-bean', percentPerServing: 19 } as const;
    expect(formatPlateHint(add, 'en', catalog.byId)).toBe(
      `Short on calcium. Try common bean: one serving gives ${formatPercent(19, 'en')} of the target.`
    );
    expect(formatPlateHint(add, 'es', catalog.byId)).toBe(
      `Falta calcio. Prueba con frijol: una porción aporta el ${formatPercent(19, 'es')} de la meta.`
    );

    const reduce = { kind: 'reduce', nutrient: 'energy', cropId: 'peanut' } as const;
    expect(formatPlateHint(reduce, 'es', catalog.byId)).toBe(
      'Sobra energía. Prueba con una porción menor de maní, lo que más aporta en tu plato.'
    );
    // Only the first letter is lower-cased, so proper nouns keep their capital
    expect(formatPlateHint({ kind: 'reduce', nutrient: 'energy', cropId: 'mora' }, 'es', catalog.byId)).toBe(
      'Sobra energía. Prueba con una porción menor de mora de Castilla, lo que más aporta en tu plato.'
    );
    expect(formatPlateHint({ kind: 'all-in-range', uncheckedCount: 2 }, 'en', catalog.byId)).toBe(
      'Every nutrient with data is in range (2 not checked).'
    );
  });
});
