import type { DatasetSource, DerivedCrop } from './types';

/** A composition source as listed in the About dialog. */
export interface CompositionSourceSummary {
  id: string;
  title: string;
  year: number | null;
  publisher: string | null;
  /** A resolvable link: the source URL, else its DOI. */
  url: string | null;
  /** Number of crops whose values come from this source. */
  cropCount: number;
}

/**
 * Lists the sources that crops' composition values actually come from, most-used first.
 * Methodological references in `dataset.sources` (conversion factors, guidelines) are left out.
 * Complexity: O(crops + sources).
 */
export function listCompositionSources(
  sources: DatasetSource[],
  crops: DerivedCrop[]
): CompositionSourceSummary[] {
  const counts = new Map<string, number>();
  for (const crop of crops) {
    if (crop.sourceId) counts.set(crop.sourceId, (counts.get(crop.sourceId) ?? 0) + 1);
  }

  return sources
    .filter((source) => counts.has(source.id))
    .map((source) => ({
      id: source.id,
      title: typeof source.title === 'string' ? source.title : source.id,
      year: typeof source.year === 'number' ? source.year : null,
      publisher: typeof source.publisher === 'string' ? source.publisher : null,
      url: resolveSourceUrl(source),
      cropCount: counts.get(source.id) ?? 0,
    }))
    .sort((a, b) => b.cropCount - a.cropCount || a.title.localeCompare(b.title));
}

function resolveSourceUrl(source: DatasetSource): string | null {
  if (typeof source.url === 'string') return source.url;
  if (typeof source.doi === 'string') return `https://doi.org/${source.doi}`;
  return null;
}
