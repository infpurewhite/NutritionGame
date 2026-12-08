import { describe, expect, it } from 'vitest';
import datasetJson from '../src/data/andean-crops.json';
import portionsJson from '../src/data/portions.json';
import { deriveCropAvailability } from '../src/domain/crops';
import { listCompositionSources } from '../src/domain/sources';
import type { AndeanCropsDataset, PortionsFile } from '../src/domain/types';

describe('listCompositionSources', () => {
  const dataset = datasetJson as unknown as AndeanCropsDataset;
  const catalog = deriveCropAvailability(dataset, (portionsJson as unknown as PortionsFile).portions);
  const crops = [...catalog.playable, ...catalog.locked];

  it('lists only the sources that crop values come from, most-used first', () => {
    const sources = listCompositionSources(dataset.sources, crops);
    expect(sources.map((source) => [source.id, source.cropCount])).toEqual([
      ['ins-2023-tpca', 25],
      ['usda-sr-legacy-2018', 10],
    ]);
    expect(sources[0].url).toBe('https://hdl.handle.net/20.500.14196/1773');
  });

  it('falls back to a DOI link, and to the id when a source has no title', () => {
    const sources = listCompositionSources(
      [{ id: 'a', doi: '10.1000/xyz' }, { id: 'b' }],
      [
        { ...crops[0], sourceId: 'a' },
        { ...crops[1], sourceId: 'b' },
        { ...crops[2], sourceId: 'b' },
      ]
    );
    expect(sources).toEqual([
      { id: 'b', title: 'b', year: null, publisher: null, url: null, cropCount: 2 },
      { id: 'a', title: 'a', year: null, publisher: null, url: 'https://doi.org/10.1000/xyz', cropCount: 1 },
    ]);
  });
});
