/**
 * Re-checks the pinned dataset's USDA SR Legacy values against FoodData Central (FDC).
 *
 * For every crop whose composition source is `usda-sr-legacy-2018`, it reads the FDC ID from
 * `composition.source_record`, fetches that record from the FDC API, and compares each value
 * with the FDC amount rounded to the dataset's precision. It also lists values that FDC reports
 * but the dataset lacks, and the FDC derivation code of each value (analytical or imputed).
 *
 * Usage:  FDC_API_KEY=<key> npm run check:fdc
 * The key is sent in the X-Api-Key header and never printed. Behind an HTTPS proxy on
 * Node >= 22.21, also set NODE_USE_ENV_PROXY=1. Exits 1 on any mismatch, 2 on a request error.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FDC_FOODS_URL = 'https://api.nal.usda.gov/fdc/v1/foods';
const SOURCE_ID = 'usda-sr-legacy-2018';
const MAX_IDS_PER_REQUEST = 20;

/** Dataset component id → SR Legacy nutrient number. */
const NUTRIENT_NUMBERS = {
  energy: '208',
  water: '255',
  protein: '203',
  fat: '204',
  carbohydrate_total: '205',
  fibre: '291',
  ash: '207',
  calcium: '301',
  iron: '303',
  zinc: '309',
  vitamin_c: '401',
};

/** Returns the number of decimal places written in a dataset value. */
function decimalsOf(value) {
  const text = String(value);
  return text.includes('.') ? text.split('.')[1].length : 0;
}

/** True when the FDC amount, rounded to the dataset's precision, equals the dataset value. */
function matches(datasetValue, fdcAmount) {
  const decimals = decimalsOf(datasetValue);
  return Number(fdcAmount.toFixed(decimals)) === datasetValue;
}

/** Fetches full FDC records (amounts at stored precision) for the given IDs, in batches. */
async function fetchFdcFoods(fdcIds, apiKey) {
  const foods = [];
  const numbers = Object.values(NUTRIENT_NUMBERS).join(',');
  for (let i = 0; i < fdcIds.length; i += MAX_IDS_PER_REQUEST) {
    const ids = fdcIds.slice(i, i + MAX_IDS_PER_REQUEST).join(',');
    // The abridged format rounds amounts to three significant figures; the full format does not.
    const url = `${FDC_FOODS_URL}?fdcIds=${ids}&format=full&nutrients=${numbers}`;
    const response = await fetch(url, { headers: { 'X-Api-Key': apiKey } });
    if (!response.ok) {
      throw new Error(`FDC request failed: HTTP ${response.status} ${response.statusText}`);
    }
    foods.push(...(await response.json()));
  }
  return foods;
}

/** Compares one crop's dataset values with its FDC record. Returns rows and a mismatch count. */
function compareCrop(crop, fdcFood) {
  const rows = [];
  let mismatches = 0;
  const fdcByNumber = new Map(
    fdcFood.foodNutrients
      .filter((n) => n.nutrient?.number && typeof n.amount === 'number')
      .map((n) => [
        String(n.nutrient.number),
        { amount: n.amount, derivationCode: n.foodNutrientDerivation?.code },
      ])
  );

  for (const [componentId, number] of Object.entries(NUTRIENT_NUMBERS)) {
    const entry = crop.composition.values[componentId];
    const fdc = fdcByNumber.get(number);
    if (!entry && !fdc) continue;

    let result;
    if (entry && fdc) {
      result = matches(entry.value, fdc.amount) ? 'match' : 'MISMATCH';
    } else if (entry) {
      result = 'MISMATCH (not in FDC)';
    } else {
      result = 'in FDC only';
    }
    if (result.startsWith('MISMATCH')) mismatches += 1;
    rows.push(
      `| ${crop.id} | ${componentId} | ${entry?.value ?? '—'} | ${fdc?.amount ?? '—'} | ` +
        `${result} | ${fdc?.derivationCode ?? '—'} |`
    );
  }
  return { rows, mismatches };
}

async function main() {
  const apiKey = process.env.FDC_API_KEY;
  if (!apiKey) {
    console.error('[check-fdc] Set FDC_API_KEY (free key: https://fdc.nal.usda.gov/api-key-signup).');
    process.exit(2);
  }

  const dataset = JSON.parse(
    fs.readFileSync(path.join(rootDir, 'src/data/andean-crops.json'), 'utf8')
  );
  const crops = dataset.crops
    .filter((crop) => crop.composition?.source === SOURCE_ID)
    .map((crop) => ({ crop, fdcId: /FDC ID (\d+)/.exec(crop.composition.source_record)?.[1] }));

  const withoutId = crops.filter((c) => !c.fdcId).map((c) => c.crop.id);
  if (withoutId.length > 0) {
    console.error(`[check-fdc] No FDC ID in source_record for: ${withoutId.join(', ')}`);
    process.exit(1);
  }

  let foods;
  try {
    foods = await fetchFdcFoods(crops.map((c) => c.fdcId), apiKey);
  } catch (error) {
    console.error(`[check-fdc] ${error.message}`);
    process.exit(2);
  }
  const foodsById = new Map(foods.map((food) => [String(food.fdcId), food]));

  console.log(`FDC re-check of andean-crops v${dataset.metadata.version}, ${new Date().toISOString().slice(0, 10)}`);
  console.log('');
  console.log('| Crop | Component | Dataset | FDC | Result | FDC derivation |');
  console.log('|---|---|---|---|---|---|');

  let mismatches = 0;
  let checked = 0;
  for (const { crop, fdcId } of crops) {
    const food = foodsById.get(fdcId);
    if (!food) {
      console.log(`| ${crop.id} | — | — | — | MISMATCH (FDC ID ${fdcId} not returned) | — |`);
      mismatches += 1;
      continue;
    }
    const result = compareCrop(crop, food);
    result.rows.forEach((row) => console.log(row));
    mismatches += result.mismatches;
    checked += Object.keys(crop.composition.values).length;
  }

  console.log('');
  console.log(`${crops.length} records, ${checked} dataset values, ${mismatches} mismatches.`);
  process.exit(mismatches > 0 ? 1 : 0);
}

main();
