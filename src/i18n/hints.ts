import type { PlateHint } from '../domain/hints';
import type { DerivedCrop, Locale } from '../domain/types';
import { STRINGS, formatPercent, interpolate } from './strings';

/**
 * Renders a plate hint as one localised sentence.
 * Nutrient and food names sit mid-sentence, so their first letter is lower-cased; later capitals
 * stay (proper nouns such as "Mora de Castilla" → "mora de Castilla").
 */
export function formatPlateHint(
  hint: PlateHint,
  locale: Locale,
  cropsById: Record<string, DerivedCrop>
): string {
  const s = STRINGS[locale];
  const lower = (text: string): string =>
    text.charAt(0).toLocaleLowerCase(locale) + text.slice(1);

  switch (hint.kind) {
    case 'add':
      return interpolate(s.hintAdd, {
        nutrient: lower(s.nutrientNames[hint.nutrient]),
        food: lower(cropsById[hint.cropId]?.names[locale] ?? hint.cropId),
        percent: formatPercent(hint.percentPerServing, locale),
      });
    case 'reduce':
      return interpolate(s.hintReduce, {
        nutrient: lower(s.nutrientNames[hint.nutrient]),
        food: lower(cropsById[hint.cropId]?.names[locale] ?? hint.cropId),
      });
    case 'all-in-range':
      return hint.uncheckedCount > 0
        ? interpolate(s.hintAllInRangeUnchecked, { count: hint.uncheckedCount })
        : s.hintAllInRange;
  }
}
