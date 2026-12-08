import { useEffect, useMemo, useState } from 'preact/hooks';
import datasetJson from './data/andean-crops.json';
import localNamesJson from './data/local-names.json';
import portionsJson from './data/portions.json';
import referenceIntakesJson from './data/reference-intakes.json';
import scenariosJson from './data/scenarios.json';
import { deriveCropAvailability } from './domain/crops';
import { getPlateHint } from './domain/hints';
import { evaluatePlate } from './domain/scoring';
import { readStorage, writeStorage } from './domain/storage';
import type {
  AndeanCropsDataset,
  Locale,
  LocalNamesFile,
  PlateItem,
  PortionsFile,
  ReferenceIntakesFile,
  Scenario,
} from './domain/types';
import { formatPlateHint } from './i18n/hints';
import { STRINGS, interpolate } from './i18n/strings';
import { AboutModal } from './components/AboutModal';
import { FoodCard } from './components/FoodCard';
import { FoodFactsDialog } from './components/FoodFactsDialog';
import { Header } from './components/Header';
import { LockedCropsSection } from './components/LockedCropsSection';
import { PlatePanel } from './components/PlatePanel';
import { StickyScoreBar } from './components/StickyScoreBar';

const LOCALE_STORAGE_KEY = 'nutritiongame:locale:v1';
const PLATE_STORAGE_KEY = 'nutritiongame:plate:v1';

const dataset = datasetJson as unknown as AndeanCropsDataset;
const localNames = localNamesJson as unknown as LocalNamesFile;
const portionsFile = portionsJson as unknown as PortionsFile;
const referenceIntakes = referenceIntakesJson as unknown as ReferenceIntakesFile;
const scenarios = scenariosJson as unknown as Scenario[];
const activeScenario = scenarios[0];
const sourceTitlesById: Record<string, string> = Object.fromEntries(
  dataset.sources
    .filter((source) => typeof source.title === 'string')
    .map((source) => [source.id, source.title as string])
);

function loadInitialLocale(): Locale {
  const saved = readStorage(LOCALE_STORAGE_KEY);
  if (saved === 'es' || saved === 'en') return saved;
  if (typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('en')) {
    return 'en';
  }
  return 'es';
}

function loadInitialPlate(): PlateItem[] {
  const raw = readStorage(PLATE_STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (item): item is PlateItem =>
          typeof item?.cropId === 'string' &&
          typeof item?.servings === 'number' &&
          item.servings > 0
      );
    }
  } catch {
    // Ignore malformed saved state
  }
  return [];
}

export function App() {
  const [locale, setLocale] = useState<Locale>(loadInitialLocale);
  const [plateItems, setPlateItems] = useState<PlateItem[]>(loadInitialPlate);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [factsCropId, setFactsCropId] = useState<string | null>(null);

  const catalog = useMemo(() => deriveCropAvailability(dataset, localNames), []);
  const allCrops = useMemo(
    () => [...catalog.playable, ...catalog.locked],
    [catalog]
  );

  const evaluation = useMemo(
    () =>
      evaluatePlate(
        plateItems,
        catalog.byId,
        portionsFile.portions,
        activeScenario,
        referenceIntakes
      ),
    [plateItems, catalog.byId]
  );

  const hint = useMemo(
    () =>
      getPlateHint(evaluation, plateItems, {
        cropsById: catalog.byId,
        portionsById: portionsFile.portions,
      }),
    [evaluation, plateItems, catalog.byId]
  );
  const hintText = hint ? formatPlateHint(hint, locale, catalog.byId) : null;

  const servingsMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of plateItems) {
      map[item.cropId] = item.servings;
    }
    return map;
  }, [plateItems]);

  useEffect(() => {
    writeStorage(LOCALE_STORAGE_KEY, locale);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  useEffect(() => {
    writeStorage(PLATE_STORAGE_KEY, JSON.stringify(plateItems));
  }, [plateItems]);

  function handleUpdateServings(cropId: string, delta: number) {
    setPlateItems((prev) => {
      const idx = prev.findIndex((i) => i.cropId === cropId);
      if (idx === -1) {
        if (delta <= 0) return prev;
        return [...prev, { cropId, servings: delta }];
      }
      const nextServings = Math.round((prev[idx].servings + delta) * 10) / 10;
      if (nextServings <= 0) {
        return prev.filter((i) => i.cropId !== cropId);
      }
      const next = [...prev];
      next[idx] = { cropId, servings: Math.min(10, nextServings) };
      return next;
    });
  }

  function handleClearPlate() {
    setPlateItems([]);
  }

  /** Brings the full plate and nutrient breakdown into view and moves focus there. */
  function handleViewPlate() {
    const heading = document.getElementById('plate-items-heading');
    if (!heading) return;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    heading.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    heading.focus({ preventScroll: true });
  }

  const factsCrop = factsCropId ? catalog.byId[factsCropId] : undefined;
  const factsPortion = factsCropId ? portionsFile.portions[factsCropId] : undefined;

  const s = STRINGS[locale];

  return (
    <>
      <div class="disclaimer-strip" role="note">
        {s.disclaimerBanner}
      </div>

      <div class={`app-shell ${evaluation.isEmpty ? '' : 'has-score-bar'}`}>
        <Header
          locale={locale}
          onChangeLocale={setLocale}
          onOpenAbout={() => setAboutOpen(true)}
        />

        <main class="workspace-grid">
          <PlatePanel
            locale={locale}
            scenario={activeScenario}
            plateItems={plateItems}
            evaluation={evaluation}
            cropsById={catalog.byId}
            portionsById={portionsFile.portions}
            hintText={hintText}
            onUpdateServings={handleUpdateServings}
            onClearPlate={handleClearPlate}
          />

          <div>
            <section aria-labelledby="playable-foods-heading">
              <div class="foods-section-header">
                <h2 id="playable-foods-heading" class="section-heading">
                  {s.playableFoodsHeading} ({catalog.playable.length})
                </h2>
                <p class="section-sub">{s.playableFoodsSubtitle}</p>
              </div>

              <div class="foods-grid">
                {catalog.playable.map((crop) => {
                  const portion = portionsFile.portions[crop.id];
                  if (!portion) return null;
                  return (
                    <FoodCard
                      key={crop.id}
                      locale={locale}
                      crop={crop}
                      portion={portion}
                      servingsOnPlate={servingsMap[crop.id] ?? 0}
                      onUpdateServings={handleUpdateServings}
                      onOpenFacts={setFactsCropId}
                    />
                  );
                })}
              </div>
            </section>

            <LockedCropsSection locale={locale} lockedCrops={catalog.locked} />
          </div>
        </main>

        <footer class="site-footer">
          <span>{s.prototypeReviewNote}</span>
          <span>
            {interpolate(s.aboutDatasetVersion, {
              version: dataset.metadata.version,
            })}
          </span>
        </footer>
      </div>

      <StickyScoreBar
        locale={locale}
        evaluation={evaluation}
        hintText={hintText}
        onViewPlate={handleViewPlate}
      />

      {factsCrop && factsPortion && (
        <FoodFactsDialog
          locale={locale}
          crop={factsCrop}
          portion={factsPortion}
          scenario={activeScenario}
          referenceIntakes={referenceIntakes}
          sourceTitle={factsCrop.sourceId ? sourceTitlesById[factsCrop.sourceId] ?? null : null}
          onClose={() => setFactsCropId(null)}
        />
      )}

      {aboutOpen && (
        <AboutModal
          locale={locale}
          dataset={dataset}
          referenceIntakes={referenceIntakes}
          portions={portionsFile}
          allCrops={allCrops}
          onClose={() => setAboutOpen(false)}
        />
      )}
    </>
  );
}
