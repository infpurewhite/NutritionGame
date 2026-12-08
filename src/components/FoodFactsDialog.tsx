import { useEffect, useRef } from 'preact/hooks';
import { calculatePortionNutrients } from '../domain/scoring';
import {
  SCORED_NUTRIENTS,
  type DerivedCrop,
  type Locale,
  type PortionRule,
  type ReferenceIntakesFile,
  type Scenario,
  type VerificationLevel,
} from '../domain/types';
import { STRINGS, formatNumber, formatPercent, interpolate } from '../i18n/strings';

interface FoodFactsDialogProps {
  locale: Locale;
  crop: DerivedCrop;
  portion: PortionRule;
  scenario: Scenario;
  referenceIntakes: ReferenceIntakesFile;
  /** Title of the dataset source the composition record comes from, if known. */
  sourceTitle: string | null;
  onClose: () => void;
}

/** Share bars use the same scale as the plate meters: 150 % of the target fills the bar. */
const FULL_SCALE_PERCENT = 150;

/**
 * Facts for one playable food: what one as-eaten serving gives towards each meal target,
 * where the numbers come from and how far they were checked.
 * Uses a native modal <dialog>, which moves focus in, keeps it there and restores it on close.
 */
export function FoodFactsDialog({
  locale,
  crop,
  portion,
  scenario,
  referenceIntakes,
  sourceTitle,
  onClose,
}: FoodFactsDialogProps) {
  const s = STRINGS[locale];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => onCloseRef.current();
    dialog.addEventListener('close', handleClose);
    if (!dialog.open) dialog.showModal();
    return () => dialog.removeEventListener('close', handleClose);
  }, []);

  const closeDialog = () => dialogRef.current?.close();
  const name = crop.names[locale];
  const perServing = calculatePortionNutrients(crop, portion, 1);
  const levels = [
    ...new Set(
      SCORED_NUTRIENTS.map((n) => crop.nutrientVerification[n]).filter(
        (level): level is VerificationLevel => level !== null
      )
    ),
  ];

  return (
    <dialog
      ref={dialogRef}
      class="facts-dialog"
      aria-labelledby="facts-title"
      onClick={(event) => {
        // A click on the dialog element itself is a click on the backdrop.
        if (event.target === dialogRef.current) closeDialog();
      }}
    >
      <div class="facts-dialog-inner">
        <div class="modal-header">
          <div>
            <p class="facts-kicker">{s.cropGroups[crop.cropGroup]}</p>
            <h2 id="facts-title" class="modal-title">
              {name}
            </h2>
            <p class="food-card-sci">{crop.scientificName}</p>
          </div>
          <button type="button" class="ghost-btn" onClick={closeDialog}>
            {s.closeButton}
          </button>
        </div>

        {crop.image && (
          <figure class="facts-figure">
            <img
              src={`${import.meta.env.BASE_URL}${crop.image.file}`}
              alt={name}
              width={crop.image.width}
              height={crop.image.height}
            />
            <figcaption>
              {interpolate(s.factsPhotoCredit, { author: crop.image.credit.author })} ·{' '}
              <a href={crop.image.credit.licence_url} target="_blank" rel="noreferrer">
                {crop.image.credit.licence}
              </a>
            </figcaption>
          </figure>
        )}

        <section class="modal-section">
          <h3>{s.factsServingHeading}</h3>
          <p>
            {interpolate(s.perServingLabel, {
              grams: formatNumber(portion.servingGrams, locale, 0),
              state: portion.preparedState[locale],
              measure: portion.householdMeasure[locale],
            })}
          </p>

          <table class="facts-table">
            <caption>{s.factsTableCaption}</caption>
            <thead>
              <tr>
                <th scope="col">{s.factsNutrientColumn}</th>
                <th scope="col">{s.factsAmountColumn}</th>
                <th scope="col">{s.factsShareColumn}</th>
              </tr>
            </thead>
            <tbody>
              {SCORED_NUTRIENTS.map((nutrient) => {
                const ref = referenceIntakes.nutrients[nutrient];
                const amount = perServing[nutrient];
                const target = ref.dailyTarget * scenario.mealFraction;
                const share = amount === null || target <= 0 ? null : Math.round((amount / target) * 100);
                const decimals = nutrient === 'energy' || nutrient === 'calcium' ? 0 : 1;
                return (
                  <tr key={nutrient}>
                    <th scope="row">{s.nutrientNames[nutrient]}</th>
                    <td>
                      {amount === null
                        ? s.statusNoData
                        : `${formatNumber(amount, locale, decimals)} ${ref.unit}`}
                    </td>
                    <td>
                      {share === null ? (
                        '—'
                      ) : (
                        <span class="facts-share">
                          <span class="facts-share-track" aria-hidden="true">
                            <span
                              class="facts-share-fill"
                              style={{ width: `${Math.min(100, (share / FULL_SCALE_PERCENT) * 100)}%` }}
                            />
                          </span>
                          <span class="facts-share-value">{formatPercent(share, locale)}</span>
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p class="nutrient-footnote">
            {interpolate(s.factsTargetNote, { profile: referenceIntakes.profileLabel[locale] })}
          </p>
        </section>

        <section class="modal-section">
          <h3>{s.factsSourceHeading}</h3>
          {(sourceTitle || crop.sourceRecord) && (
            <p>{[sourceTitle, crop.sourceRecord].filter(Boolean).join(' — ')}</p>
          )}
          {levels.map((level) => (
            <p key={level}>
              <strong>{s.verificationLevels[level].label}:</strong>{' '}
              {s.verificationLevels[level].description}
            </p>
          ))}
          {crop.isProxy && <p>{s.proxyExplanation}</p>}
        </section>

        <section class="modal-section">
          <h3>{s.portionAssumptionLabel}</h3>
          <p>{portion.assumptionNote[locale]}</p>
        </section>
      </div>
    </dialog>
  );
}
