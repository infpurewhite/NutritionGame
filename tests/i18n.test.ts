import { describe, expect, it } from 'vitest';
import datasetJson from '../src/data/andean-crops.json';
import schemaJson from '../src/data/andean-crops.schema.json';
import type { AndeanCropsDataset, CropGroup } from '../src/domain/types';
import { STRINGS } from '../src/i18n/strings';

const dataset = datasetJson as unknown as AndeanCropsDataset;
const LOCALES = ['es', 'en'] as const;

/** Flattens nested string tables into dotted keys, e.g. "cropGroups.fruit". */
function flatten(table: object, prefix = ''): Array<[string, unknown]> {
  return Object.entries(table).flatMap(([key, value]) =>
    value !== null && typeof value === 'object'
      ? flatten(value as object, `${prefix}${key}.`)
      : [[`${prefix}${key}`, value] as [string, unknown]]
  );
}

function placeholders(text: string): string[] {
  return [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort();
}

describe('string tables', () => {
  it('label every crop group in the schema enum, in both languages (no raw keys on screen)', () => {
    const schemaGroups: string[] = (
      schemaJson as unknown as {
        $defs: { crop: { properties: { crop_group: { enum: string[] } } } };
      }
    ).$defs.crop.properties.crop_group.enum;
    const datasetGroups = new Set(dataset.crops.map((crop) => crop.crop_group));

    for (const locale of LOCALES) {
      expect(Object.keys(STRINGS[locale].cropGroups).sort()).toEqual([...schemaGroups].sort());
      for (const group of datasetGroups) {
        expect(STRINGS[locale].cropGroups[group as CropGroup], `${locale}: ${group}`).toBeTruthy();
      }
    }
  });

  it('have the same keys in both languages, all non-empty', () => {
    const es = new Map(flatten(STRINGS.es));
    const en = new Map(flatten(STRINGS.en));
    expect([...es.keys()].sort()).toEqual([...en.keys()].sort());
    for (const [key, value] of [...es, ...en]) {
      expect(typeof value === 'string' && value.trim().length > 0, key).toBe(true);
    }
  });

  it('use the same placeholders in both languages', () => {
    const en = new Map(flatten(STRINGS.en));
    for (const [key, esValue] of flatten(STRINGS.es)) {
      expect(placeholders(String(esValue)), key).toEqual(placeholders(String(en.get(key))));
    }
  });
});
