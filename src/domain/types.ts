export type Locale = 'es' | 'en';

export type ScoredNutrient = 'energy' | 'protein' | 'fibre' | 'iron' | 'calcium';

export const SCORED_NUTRIENTS: readonly ScoredNutrient[] = [
  'energy',
  'protein',
  'fibre',
  'iron',
  'calcium',
] as const;

export type VerificationLevel = 'verified' | 'corroborated' | 'unverified';

/** Crop groups as enumerated in the pinned dataset schema (`$defs/crop/properties/crop_group`). */
export type CropGroup =
  | 'pseudocereal'
  | 'cereal'
  | 'grain_legume'
  | 'oilseed'
  | 'root_tuber'
  | 'fruit'
  | 'vegetable'
  | 'cyanobacterium';

export interface LocalizedText {
  en: string;
  es: string;
}

export interface DatasetComponent {
  id: string;
  label: string;
  unit: string;
  infoods?: string;
  group: string;
  decimals: number;
  description: string;
}

export interface DatasetNutrientValue {
  value: number;
  verification: VerificationLevel;
  note?: string;
}

export interface DatasetCropImage {
  file: string;
  alt: string;
  width: number;
  height: number;
  credit: {
    title: string;
    author: string;
    licence: string;
    source_url: string;
    licence_url: string;
  };
}

export interface DatasetCrop {
  id: string;
  names: {
    common: string;
    /** Spanish common name, shown in the Spanish interface (dataset ≥ 0.4.0). */
    es?: string;
    /** Other English names. */
    alternative_en?: string[];
    /** Local names (Spanish, Quechua, Aymara and others). */
    alternative?: string[];
  };
  taxon: {
    genus: string;
    species: string;
    authority?: string;
    family: string;
  };
  crop_group: CropGroup;
  edible_part: string;
  food: {
    description: string;
    condition: string;
  };
  composition?: {
    source?: string | null;
    source_record?: string | null;
    match: 'direct' | 'proxy' | 'unknown';
    values: Record<string, DatasetNutrientValue>;
  } | null;
  notes?: Array<{
    kind: string;
    text: string;
    refs?: string[];
    checked?: boolean;
  }>;
  flags?: string[];
  image?: DatasetCropImage;
}

export interface DatasetSource {
  id: string;
  citation?: string;
  title?: string;
  url?: string;
  [key: string]: unknown;
}

export interface AndeanCropsDataset {
  $schema?: string;
  metadata: {
    title: string;
    version: string;
    date: string;
    description: string;
    basis: string;
    verification_levels: Record<VerificationLevel, string>;
  };
  components: DatasetComponent[];
  sources: DatasetSource[];
  crops: DatasetCrop[];
}

export interface PortionRule {
  servingGrams: number;
  cookedYieldFactor: number;
  preparedState: LocalizedText;
  householdMeasure: LocalizedText;
  servingSource: string;
  yieldSource: string;
  isAssumption: boolean;
  assumptionNote: LocalizedText;
}

export interface PortionsFile {
  _methodology: string;
  portions: Record<string, PortionRule>;
}

export interface ReferenceNutrientTarget {
  dailyTarget: number;
  unit: string;
  source: string;
  url: string;
}

export interface ReferenceIntakesFile {
  profileId: string;
  profileLabel: LocalizedText;
  nutrients: Record<ScoredNutrient, ReferenceNutrientTarget>;
}

export interface Scenario {
  id: string;
  mealFraction: number;
  referenceProfileId: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  context: LocalizedText;
}

/**
 * Per-100 g raw verified/corroborated nutrient values.
 * Null means the dataset has no verified/corroborated value ("no data"), never zero.
 */
export type VerifiedNutrientMap = Record<ScoredNutrient, number | null>;

export interface DerivedCrop {
  id: string;
  scientificName: string;
  cropGroup: CropGroup;
  foodCondition: string;
  names: LocalizedText;
  playable: boolean;
  /**
   * Why a crop is not playable: no verified or corroborated value (`unverified`), no values at
   * all (`no_data`), or values but no sourced portion rule to score them as eaten (`no_portion`).
   */
  lockReason: 'unverified' | 'no_data' | 'no_portion' | null;
  isProxy: boolean;
  toxicRawWarning: boolean;
  rawValuesPer100g: VerifiedNutrientMap;
  missingNutrients: ScoredNutrient[];
  sourceRecord: string | null;
  /** Dataset source id of the composition record (`composition.source`). */
  sourceId: string | null;
  /** Verification level of each scored value used in play; null where the nutrient has no usable value. */
  nutrientVerification: Record<ScoredNutrient, VerificationLevel | null>;
  image: DatasetCropImage | null;
}

export interface DerivedCropCatalog {
  playable: DerivedCrop[];
  locked: DerivedCrop[];
  byId: Record<string, DerivedCrop>;
}

export interface PlateItem {
  cropId: string;
  servings: number;
}

/**
 * `incomplete`: some foods on the plate lack a value for the nutrient and the known
 * total (a minimum) is below the balanced band, so the true status is unknown.
 */
export type NutrientStatus = 'empty' | 'no_data' | 'incomplete' | 'short' | 'balanced' | 'over';

export interface NutrientEvaluation {
  nutrient: ScoredNutrient;
  unit: string;
  target: number;
  dailyTarget: number;
  /**
   * Null when no item on the plate has a usable value for this nutrient.
   * A lower bound (minimum) when `hasPartialData` is true.
   */
  total: number | null;
  /** Percentage of meal target (0..∞), or null when total is null. */
  percentOfTarget: number | null;
  /** 0..100 score, or null when excluded ("no_data" or "incomplete"). */
  score: number | null;
  status: NutrientStatus;
  /** Crop IDs on the plate that had no usable value for this nutrient. */
  missingDataCropIds: string[];
  /** True when at least one item on the plate had data AND at least one lacked it; `total` is then a minimum. */
  hasPartialData: boolean;
}

export interface PlateEvaluation {
  isEmpty: boolean;
  totalCookedGrams: number;
  /** Average score across scored nutrients, or null if empty or nothing could be scored. */
  overallScore: number | null;
  scoredNutrientCount: number;
  /** Nutrients left out of the overall score: "no_data" or "incomplete". */
  excludedNutrientCount: number;
  nutrients: Record<ScoredNutrient, NutrientEvaluation>;
}
