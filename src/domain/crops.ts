import {
  SCORED_NUTRIENTS,
  type AndeanCropsDataset,
  type DatasetCrop,
  type DerivedCrop,
  type DerivedCropCatalog,
  type PortionRule,
  type ScoredNutrient,
  type VerificationLevel,
  type VerifiedNutrientMap,
} from './types';

const PLAYABLE_VERIFICATIONS = new Set<VerificationLevel>(['corroborated', 'verified']);

/**
 * Crops that contain toxic compounds when raw and must never be presented as edible raw.
 * Per SPEC.md §5: "Tarwi must never be presented as edible raw: the raw seed is toxic."
 */
const TOXIC_RAW_CROP_IDS = new Set<string>(['tarwi']);

export function isVerifiedForPlay(verification: VerificationLevel | undefined): boolean {
  return verification !== undefined && PLAYABLE_VERIFICATIONS.has(verification);
}

/**
 * Derives playable vs locked status from the dataset's verification fields and the portion layer.
 * A crop is playable when it has at least one verified or corroborated scored value AND a sourced
 * portion rule (SPEC §5–6: scoring uses as-eaten portions, and unsourced portions are not allowed).
 * Never hard-codes crop IDs, so a crop unlocks once the dataset verifies it and a portion is sourced.
 */
export function deriveCropAvailability(
  dataset: AndeanCropsDataset,
  portionsById: Record<string, PortionRule>
): DerivedCropCatalog {
  const playable: DerivedCrop[] = [];
  const locked: DerivedCrop[] = [];
  const byId: Record<string, DerivedCrop> = {};

  for (const crop of dataset.crops) {
    const derived = deriveSingleCrop(crop, portionsById);
    byId[derived.id] = derived;
    if (derived.playable) {
      playable.push(derived);
    } else {
      locked.push(derived);
    }
  }

  return { playable, locked, byId };
}

function deriveSingleCrop(
  crop: DatasetCrop,
  portionsById: Record<string, PortionRule>
): DerivedCrop {
  const values = crop.composition?.values ?? {};
  const rawValuesPer100g: VerifiedNutrientMap = {
    energy: null,
    protein: null,
    fibre: null,
    iron: null,
    calcium: null,
  };
  const nutrientVerification: Record<ScoredNutrient, VerificationLevel | null> = {
    energy: null,
    protein: null,
    fibre: null,
    iron: null,
    calcium: null,
  };
  const missingNutrients: ScoredNutrient[] = [];

  let verifiedCount = 0;
  let unverifiedCount = 0;

  for (const nutrient of SCORED_NUTRIENTS) {
    const entry = values[nutrient];
    if (entry && typeof entry.value === 'number' && isVerifiedForPlay(entry.verification)) {
      rawValuesPer100g[nutrient] = entry.value;
      nutrientVerification[nutrient] = entry.verification;
      verifiedCount += 1;
    } else {
      rawValuesPer100g[nutrient] = null;
      missingNutrients.push(nutrient);
      if (entry && typeof entry.value === 'number') {
        unverifiedCount += 1;
      }
    }
  }

  const hasPortion = Boolean(portionsById[crop.id]);
  const playable = verifiedCount > 0 && hasPortion;
  const lockReason: DerivedCrop['lockReason'] = playable
    ? null
    : verifiedCount > 0
      ? 'no_portion'
      : unverifiedCount > 0
        ? 'unverified'
        : 'no_data';

  // Names come from the dataset (SPEC §7); the build validator requires names.es.
  const names = {
    en: crop.names.common,
    es: crop.names.es ?? crop.names.common,
  };

  return {
    id: crop.id,
    scientificName: `${crop.taxon.genus} ${crop.taxon.species}`,
    cropGroup: crop.crop_group,
    foodCondition: crop.food.condition,
    names,
    playable,
    lockReason,
    isProxy: crop.composition?.match === 'proxy',
    toxicRawWarning: TOXIC_RAW_CROP_IDS.has(crop.id),
    rawValuesPer100g,
    missingNutrients,
    sourceRecord: crop.composition?.source_record ?? null,
    sourceId: crop.composition?.source ?? null,
    nutrientVerification,
    image: crop.image ?? null,
  };
}
