import { SCORED_NUTRIENTS, type Locale, type NutrientStatus, type PlateEvaluation } from '../domain/types';
import { STRINGS, formatPercent } from '../i18n/strings';

interface StickyScoreBarProps {
  locale: Locale;
  evaluation: PlateEvaluation;
  hintText: string | null;
  onViewPlate: () => void;
}

/** Bar scale matches the plate panel: 150 % of the meal target fills the track. */
const FULL_SCALE_PERCENT = 150;

function statusLabel(status: NutrientStatus, locale: Locale): string {
  const s = STRINGS[locale];
  switch (status) {
    case 'balanced':
      return s.statusBalanced;
    case 'short':
      return s.statusShort;
    case 'over':
      return s.statusOver;
    case 'incomplete':
      return s.statusIncomplete;
    case 'no_data':
      return s.statusNoData;
    case 'empty':
      return s.statusEmpty;
  }
}

/**
 * Compact score, five meters and the current hint, fixed to the bottom of small screens
 * so feedback stays in view while the player browses foods (audit finding A3).
 * Hidden by CSS on wide screens, where the plate column is already sticky.
 * Not a live region: the plate panel already announces changes.
 */
export function StickyScoreBar({ locale, evaluation, hintText, onViewPlate }: StickyScoreBarProps) {
  if (evaluation.isEmpty) return null;

  const s = STRINGS[locale];
  const score = evaluation.overallScore;

  return (
    <section class="score-bar" aria-label={s.scoreBarLabel}>
      <div class="score-bar-top">
        {/* Keyed so the pulse animation replays whenever the score changes. */}
        <div class="score-bar-score" key={score ?? 'none'}>
          <span class="score-bar-value">{score === null ? '—' : score}</span>
          <span class="score-bar-caption">{s.overallScoreLabel}</span>
        </div>

        <ul class="score-bar-meters">
          {SCORED_NUTRIENTS.map((nutrient) => {
            const ev = evaluation.nutrients[nutrient];
            const pct = ev.percentOfTarget;
            const width = pct === null ? 0 : Math.min(100, (pct / FULL_SCALE_PERCENT) * 100);
            return (
              <li key={nutrient} class={`score-bar-meter is-${ev.status}`}>
                <span class="score-bar-meter-label">{s.nutrientShortNames[nutrient]}</span>
                <span class="score-bar-meter-value">
                  {pct === null ? '—' : `${ev.hasPartialData ? '≥' : ''}${formatPercent(pct, locale)}`}
                </span>
                <span class="score-bar-meter-track" aria-hidden="true">
                  <span class="score-bar-meter-fill" style={{ width: `${width}%` }} />
                </span>
                <span class="sr-only">{statusLabel(ev.status, locale)}</span>
              </li>
            );
          })}
        </ul>
      </div>

      {hintText && <p class="score-bar-hint">{hintText}</p>}

      <button type="button" class="score-bar-link" onClick={onViewPlate}>
        {s.viewPlateButton}
      </button>
    </section>
  );
}
