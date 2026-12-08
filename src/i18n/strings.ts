import type { CropGroup, Locale, ScoredNutrient, VerificationLevel } from '../domain/types';

export interface StringTable {
  appName: string;
  appTagline: string;
  prototypeBadge: string;
  languageToggleLabel: string;
  aboutButton: string;
  closeButton: string;

  // Scenario & Score
  scenarioBadge: string;
  overallScoreLabel: string;
  scoreEmptyHint: string;
  scoreSubtext: string;
  excludedNutrientsNote: string;
  mealTargetSummary: string;

  // Plate
  plateHeading: string;
  plateEmptyTitle: string;
  plateEmptyBody: string;
  clearPlateButton: string;
  plateWeightLabel: string;
  servingsUnitSingular: string;
  servingsUnitPlural: string;
  removeItemAria: string;
  decreaseServingAria: string;
  increaseServingAria: string;

  // Nutrients
  nutrientsHeading: string;
  nutrientNames: Record<ScoredNutrient, string>;
  /** Compact labels for the sticky score bar. */
  nutrientShortNames: Record<ScoredNutrient, string>;
  statusEmpty: string;
  statusNoData: string;
  statusIncomplete: string;
  statusShort: string;
  statusBalanced: string;
  statusOver: string;
  targetLabel: string;
  noDataNote: string;
  partialDataNote: string;
  incompleteNote: string;

  // Hints and sticky score bar
  hintAdd: string;
  hintReduce: string;
  hintAllInRange: string;
  hintAllInRangeUnchecked: string;
  scoreBarLabel: string;
  viewPlateButton: string;

  // Food facts dialog
  factsButton: string;
  factsAria: string;
  factsServingHeading: string;
  factsTableCaption: string;
  factsNutrientColumn: string;
  factsAmountColumn: string;
  factsShareColumn: string;
  factsTargetNote: string;
  factsSourceHeading: string;
  factsPhotoCredit: string;
  verificationLevels: Record<VerificationLevel, { label: string; description: string }>;

  // Foods
  playableFoodsHeading: string;
  playableFoodsSubtitle: string;
  addToPlateButton: string;
  onPlateBadge: string;
  proxyBadge: string;
  proxyExplanation: string;
  portionInfoToggle: string;
  portionAssumptionLabel: string;
  missingValuesLabel: string;
  perServingLabel: string;
  rawBasisNote: string;

  // Locked crops
  lockedHeading: string;
  lockedSubtitle: string;
  comingSoonBadge: string;
  lockReasonUnverified: string;
  lockReasonNoData: string;
  lockReasonNoPortion: string;
  tarwiSafetyWarning: string;
  showLockedToggle: string;
  hideLockedToggle: string;

  // Crop groups (keys follow the dataset schema enum)
  cropGroups: Record<CropGroup, string>;

  // About / Credits / Disclaimer
  disclaimerBanner: string;
  prototypeReviewNote: string;
  aboutTitle: string;
  aboutDatasetHeading: string;
  aboutDatasetVersion: string;
  aboutDatasetDate: string;
  aboutDatasetLinkLabel: string;
  aboutCompositionHeading: string;
  aboutCompositionCount: string;
  aboutTargetsHeading: string;
  aboutPortionsHeading: string;
  aboutCreditsHeading: string;
  aboutLicencesHeading: string;
  aboutLicencesBody: string;
  aboutSourceLabel: string;
  aboutYieldLabel: string;
  aboutServingLabel: string;
  aboutPhotoBy: string;
  aboutLicenceLabel: string;
}

export const STRINGS: Record<Locale, StringTable> = {
  es: {
    appName: 'Plato Andino',
    appTagline: 'Arma un plato equilibrado con ingredientes andinos',
    prototypeBadge: 'Prototipo',
    languageToggleLabel: 'Cambiar idioma a inglés',
    aboutButton: 'Fuentes y créditos',
    closeButton: 'Cerrar',

    scenarioBadge: 'Desafío del día',
    overallScoreLabel: 'Equilibrio del plato',
    scoreEmptyHint: 'Agrega porciones para ver tu puntaje',
    scoreSubtext: 'Basado en {scored} de 5 nutrientes con datos documentados',
    excludedNutrientsNote: '{count} nutriente(s) sin puntuar (sin datos o incompletos)',
    mealTargetSummary: 'Meta del almuerzo: ⅓ de la ingesta diaria FAO/OMS',

    plateHeading: 'Tu plato',
    plateEmptyTitle: 'El plato está vacío',
    plateEmptyBody: 'Elige alimentos andinos abajo para armar tu almuerzo.',
    clearPlateButton: 'Limpiar plato',
    plateWeightLabel: '{grams} g servidos',
    servingsUnitSingular: 'porción',
    servingsUnitPlural: 'porciones',
    removeItemAria: 'Quitar {name} del plato',
    decreaseServingAria: 'Reducir porción de {name}',
    increaseServingAria: 'Aumentar porción de {name}',

    nutrientsHeading: 'Balance nutricional',
    nutrientNames: {
      energy: 'Energía',
      protein: 'Proteína',
      fibre: 'Fibra dietética',
      iron: 'Hierro',
      calcium: 'Calcio',
    },
    nutrientShortNames: {
      energy: 'Energía',
      protein: 'Proteína',
      fibre: 'Fibra',
      iron: 'Hierro',
      calcium: 'Calcio',
    },
    statusEmpty: 'Sin alimentos',
    statusNoData: 'Sin datos',
    statusIncomplete: 'Incompleto',
    statusShort: 'Bajo',
    statusBalanced: 'Equilibrado',
    statusOver: 'Alto',
    targetLabel: 'Meta: {target} {unit}',
    noDataNote: 'Los alimentos elegidos no tienen datos documentados de este nutriente; no se puntúa.',
    partialDataNote: 'Mínimo: falta el dato de {crops}, así que el total real puede ser mayor.',
    incompleteNote:
      'Solo un mínimo: falta el dato de {crops}, así que el total real puede ser mayor. No se puntúa.',

    hintAdd: 'Falta {nutrient}. Prueba con {food}: una porción aporta el {percent} de la meta.',
    hintReduce:
      'Sobra {nutrient}. Prueba con una porción menor de {food}, lo que más aporta en tu plato.',
    hintAllInRange: 'Todos los nutrientes con datos están en rango.',
    hintAllInRangeUnchecked: 'Todos los nutrientes con datos están en rango ({count} sin comprobar).',
    scoreBarLabel: 'Resumen del plato',
    viewPlateButton: 'Ver detalle del plato',

    factsButton: 'Ver ficha',
    factsAria: 'Ficha de {name}',
    factsServingHeading: 'Una porción',
    factsTableCaption: 'Lo que aporta una porción a este almuerzo',
    factsNutrientColumn: 'Nutriente',
    factsAmountColumn: 'Por porción',
    factsShareColumn: 'Parte de la meta',
    factsTargetNote:
      'Meta del almuerzo = ⅓ de la ingesta diaria de referencia. Perfil: {profile}.',
    factsSourceHeading: 'Fuente de datos',
    factsPhotoCredit: 'Foto: {author}',
    verificationLevels: {
      verified: {
        label: 'Verificado',
        description: 'Comprobado por un curador con el registro de la fuente primaria.',
      },
      corroborated: {
        label: 'Corroborado',
        description:
          'Coincide con el registro de la fuente citada según al menos una copia independiente; no se consultó el registro primario.',
      },
      unverified: {
        label: 'Sin verificar',
        description: 'Fuente no identificada o valor no comprobado con ninguna fuente.',
      },
    },

    playableFoodsHeading: 'Alimentos andinos disponibles',
    playableFoodsSubtitle:
      'Solo se incluyen cultivos con valores corroborados o verificados en el conjunto de datos.',
    addToPlateButton: 'Agregar',
    onPlateBadge: 'En el plato',
    proxyBadge: 'Valor sustituto',
    proxyExplanation:
      'Registro proxy en el conjunto de datos (especie o variedad cercana utilizada como referencia).',
    portionInfoToggle: 'Ver supuestos de porción',
    portionAssumptionLabel: 'Supuesto de porción y rendimiento',
    missingValuesLabel: 'Sin datos:',
    perServingLabel: '{grams} g {state} · {measure}',
    rawBasisNote: 'Equivalente crudo: {rawGrams} g (rendimiento {factor}×)',

    lockedHeading: 'Próximamente',
    lockedSubtitle:
      'Se desbloquean solos cuando el conjunto de datos tiene valores documentados (corroborados o verificados) y el juego tiene una porción con fuente.',
    comingSoonBadge: 'Próximamente',
    lockReasonUnverified: 'Valores sin verificar',
    lockReasonNoData: 'Sin datos aún',
    lockReasonNoPortion: 'Porción aún sin fuente',
    tarwiSafetyWarning: 'Semilla cruda tóxica: requiere desamargado antes de consumir.',
    showLockedToggle: 'Mostrar {count} cultivos en espera',
    hideLockedToggle: 'Ocultar cultivos en espera',

    cropGroups: {
      pseudocereal: 'Pseudocereal',
      cereal: 'Cereal',
      grain_legume: 'Legumbre',
      oilseed: 'Oleaginosa',
      root_tuber: 'Raíz o tubérculo',
      fruit: 'Fruta',
      vegetable: 'Hortaliza',
      cyanobacterium: 'Cianobacteria',
    },

    disclaimerBanner:
      'Prototipo solo para investigación y enseñanza; no constituye consejo dietético ni médico.',
    prototypeReviewNote:
      'Todo el contenido será revisado por un profesional en nutrición antes de su publicación pública.',
    aboutTitle: 'Fuentes, supuestos y créditos',
    aboutDatasetHeading: 'Conjunto de datos de cultivos andinos',
    aboutDatasetVersion: 'Versión fijada: v{version}',
    aboutDatasetDate: 'Fecha del registro: {date}',
    aboutDatasetLinkLabel: 'Ver proyecto andean-crops en GitHub',
    aboutCompositionHeading: 'Fuentes de composición de nutrientes',
    aboutCompositionCount: '{count} alimentos',
    aboutTargetsHeading: 'Ingestas diarias de referencia (FAO/OMS)',
    aboutPortionsHeading: 'Porciones y factores de rendimiento (supuestos)',
    aboutCreditsHeading: 'Créditos fotográficos (Wikimedia Commons)',
    aboutLicencesHeading: 'Licencias',
    aboutLicencesBody:
      'Código bajo licencia MIT. Textos del juego bajo CC BY 4.0. Los valores de nutrientes no están cubiertos por esa licencia y mantienen los términos de sus fuentes; el Instituto Nacional de Salud publica las Tablas peruanas de composición de alimentos bajo CC BY-NC-ND 3.0 US. Cada fotografía mantiene su licencia original de Wikimedia Commons.',
    aboutSourceLabel: 'Fuente:',
    aboutYieldLabel: 'Rendimiento de cocción:',
    aboutServingLabel: 'Porción típica:',
    aboutPhotoBy: 'Autor:',
    aboutLicenceLabel: 'Licencia:',
  },

  en: {
    appName: 'Plato Andino',
    appTagline: 'Build a balanced plate from Andean ingredients',
    prototypeBadge: 'Prototype',
    languageToggleLabel: 'Switch language to Spanish',
    aboutButton: 'Sources & credits',
    closeButton: 'Close',

    scenarioBadge: 'Daily challenge',
    overallScoreLabel: 'Plate balance',
    scoreEmptyHint: 'Add portions to see your score',
    scoreSubtext: 'Scored across {scored} of 5 nutrients with sourced data',
    excludedNutrientsNote: '{count} nutrient(s) not scored (no data or incomplete)',
    mealTargetSummary: 'Lunch target: ⅓ of FAO/WHO daily reference intake',

    plateHeading: 'Your plate',
    plateEmptyTitle: 'Your plate is empty',
    plateEmptyBody: 'Choose Andean foods below to assemble your lunch.',
    clearPlateButton: 'Clear plate',
    plateWeightLabel: '{grams} g served',
    servingsUnitSingular: 'serving',
    servingsUnitPlural: 'servings',
    removeItemAria: 'Remove {name} from plate',
    decreaseServingAria: 'Decrease serving of {name}',
    increaseServingAria: 'Increase serving of {name}',

    nutrientsHeading: 'Nutrition balance',
    nutrientNames: {
      energy: 'Energy',
      protein: 'Protein',
      fibre: 'Dietary fibre',
      iron: 'Iron',
      calcium: 'Calcium',
    },
    nutrientShortNames: {
      energy: 'Energy',
      protein: 'Protein',
      fibre: 'Fibre',
      iron: 'Iron',
      calcium: 'Calcium',
    },
    statusEmpty: 'No food yet',
    statusNoData: 'No data',
    statusIncomplete: 'Incomplete',
    statusShort: 'Short',
    statusBalanced: 'Balanced',
    statusOver: 'Over',
    targetLabel: 'Target: {target} {unit}',
    noDataNote: 'No sourced data for the selected foods, so this nutrient is not scored.',
    partialDataNote: 'Minimum: no data for {crops}, so the true total may be higher.',
    incompleteNote: 'Minimum only: no data for {crops}, so the true total may be higher. Not scored.',

    hintAdd: 'Short on {nutrient}. Try {food}: one serving gives {percent} of the target.',
    hintReduce: 'Over on {nutrient}. Try a smaller serving of {food}, the largest source on your plate.',
    hintAllInRange: 'Every nutrient with data is in range.',
    hintAllInRangeUnchecked: 'Every nutrient with data is in range ({count} not checked).',
    scoreBarLabel: 'Plate summary',
    viewPlateButton: 'See plate details',

    factsButton: 'See facts',
    factsAria: 'Facts about {name}',
    factsServingHeading: 'One serving',
    factsTableCaption: 'What one serving gives towards this lunch',
    factsNutrientColumn: 'Nutrient',
    factsAmountColumn: 'Per serving',
    factsShareColumn: 'Share of target',
    factsTargetNote: 'Lunch target = ⅓ of the daily reference intake. Profile: {profile}.',
    factsSourceHeading: 'Data source',
    factsPhotoCredit: 'Photo: {author}',
    verificationLevels: {
      verified: {
        label: 'Verified',
        description: 'Checked against the primary source record by a curator.',
      },
      corroborated: {
        label: 'Corroborated',
        description:
          'Matches the named source record as reproduced by at least one independent copy; the primary record was not accessed.',
      },
      unverified: {
        label: 'Unverified',
        description: 'Source not identified, or value not checked against any source.',
      },
    },

    playableFoodsHeading: 'Playable Andean foods',
    playableFoodsSubtitle:
      'Derived automatically from crops with corroborated or verified values in the dataset.',
    addToPlateButton: 'Add',
    onPlateBadge: 'On plate',
    proxyBadge: 'Proxy value',
    proxyExplanation:
      'Proxy match in the dataset (closely related species or generic record used as reference).',
    portionInfoToggle: 'Portion assumptions',
    portionAssumptionLabel: 'Portion & yield assumption',
    missingValuesLabel: 'No data:',
    perServingLabel: '{grams} g {state} · {measure}',
    rawBasisNote: 'Raw equivalent: {rawGrams} g ({factor}× yield)',

    lockedHeading: 'Coming soon',
    lockedSubtitle:
      'Each unlocks on its own once the dataset holds sourced (corroborated or verified) values and the game has a sourced serving size.',
    comingSoonBadge: 'Coming soon',
    lockReasonUnverified: 'Unverified values',
    lockReasonNoData: 'Awaiting data',
    lockReasonNoPortion: 'Serving size not yet sourced',
    tarwiSafetyWarning: 'Raw seed is toxic — must be debittered and cooked before eating.',
    showLockedToggle: 'Show {count} locked crops',
    hideLockedToggle: 'Hide locked crops',

    cropGroups: {
      pseudocereal: 'Pseudocereal',
      cereal: 'Cereal',
      grain_legume: 'Legume',
      oilseed: 'Oilseed',
      root_tuber: 'Root or tuber',
      fruit: 'Fruit',
      vegetable: 'Vegetable',
      cyanobacterium: 'Cyanobacterium',
    },

    disclaimerBanner: 'Prototype — for research and teaching, not dietary or medical advice.',
    prototypeReviewNote:
      'All nutrition content will be reviewed by a qualified nutritionist before public release.',
    aboutTitle: 'Sources, assumptions & credits',
    aboutDatasetHeading: 'Andean crops dataset',
    aboutDatasetVersion: 'Pinned version: v{version}',
    aboutDatasetDate: 'Snapshot date: {date}',
    aboutDatasetLinkLabel: 'View andean-crops on GitHub',
    aboutCompositionHeading: 'Nutrient composition sources',
    aboutCompositionCount: '{count} foods',
    aboutTargetsHeading: 'Daily reference intakes (FAO/WHO)',
    aboutPortionsHeading: 'Portions & cooked-yield factors (assumptions)',
    aboutCreditsHeading: 'Photo credits (Wikimedia Commons)',
    aboutLicencesHeading: 'Licences',
    aboutLicencesBody:
      'Code is MIT-licensed. Game text is CC BY 4.0. Nutrient values are not covered by that licence and keep their sources\' terms; the Instituto Nacional de Salud publishes the Peruvian food composition tables under CC BY-NC-ND 3.0 US. Each photograph retains its original Wikimedia Commons licence.',
    aboutSourceLabel: 'Source:',
    aboutYieldLabel: 'Cooked yield:',
    aboutServingLabel: 'Typical serving:',
    aboutPhotoBy: 'Author:',
    aboutLicenceLabel: 'Licence:',
  },
};

export function interpolate(
  template: string,
  params: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    params[key] !== undefined ? String(params[key]) : `{${key}}`
  );
}

export function formatNumber(value: number, locale: Locale, decimals = 1): string {
  return new Intl.NumberFormat(intlLocale(locale), {
    maximumFractionDigits: decimals,
  }).format(value);
}

/** Formats a whole-number percentage (e.g. 30 → "30%") using the locale's conventions. */
export function formatPercent(percent: number, locale: Locale): string {
  return new Intl.NumberFormat(intlLocale(locale), {
    style: 'percent',
    maximumFractionDigits: 0,
  }).format(percent / 100);
}

function intlLocale(locale: Locale): string {
  return locale === 'es' ? 'es-PE' : 'en-GB';
}
