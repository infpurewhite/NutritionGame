import {
  VerticalAltitudinalPath,
  type VerticalAltitudinalPathProps,
  type UnifiedAltitudinalEcosystemProps,
  type VerticalNodeDef,
  type BiomeSegment,
  ALTITUDINAL_SECTORS_ORDER,
  BIOME_SEGMENTS,
  SECTOR_ID_ALIASES,
} from './VerticalAltitudinalPath';

export type {
  UnifiedAltitudinalEcosystemProps,
  VerticalAltitudinalPathProps,
  VerticalNodeDef,
  BiomeSegment,
};

export { ALTITUDINAL_SECTORS_ORDER, BIOME_SEGMENTS, SECTOR_ID_ALIASES };

/**
 * UnifiedAltitudinalEcosystem
 * Backwards-compatible alias of VerticalAltitudinalPath with animated parallax scrolling
 * and synthesized Andean wind audio.
 */
export const UnifiedAltitudinalEcosystem = VerticalAltitudinalPath;
export default UnifiedAltitudinalEcosystem;
