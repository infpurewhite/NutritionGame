# Audit of Milestone 1 and proposal: adventure-and-lessons mode

Date: 8 Dec 2026. Status: **proposal, not agreed**. `SPEC.md` stays the source of truth until it is amended (§5).

Progress: Phase 0 implemented on 8 Dec 2026 (A1, A3, A4, A5, A12, fact card, hint line). A2 data gaps closed the same day by re-pinning to `andean-crops` v0.6.0; all 107 USDA values in it match FoodData Central at full precision (`npm run check:fdc`, 8 Dec 2026). With the 2× caps, A2 stayed open: with at most 2 servings per food, 163 plates reached the energy and calcium bands, but all had protein above the 2× cap. A6 was then decided (8 Dec 2026): only energy keeps an upper band. 156 plates now balance, so A2 is closed and `tests/balance.test.ts` asserts it. Still open from A6: stating the remaining heuristics (0.8 and 1.2 bounds, lunch = ⅓ of daily intake) as flagged assumptions in the game.

Assumption: "Super Mario veos 3" is read as *Super Mario Bros. 3*: an overworld map, short levels, power-ups and bonus houses. Only the genre and mechanics are borrowed. No Nintendo or Duolingo characters, names, art, music or level layouts.

## 0. Summary

- The engineering is sound: pinned, schema-validated data with per-value provenance, 11 passing tests and 28 kB of gzipped JS. As a game, though, it is a nutrient calculator: one fixed scenario, no goal state, no progression and no learning content beyond numbers.
- Three problems block any game built on top of it:
  1. Partial data is counted as zero, which breaks SPEC §4.
  2. With the current data, no realistic lunch can be balanced on all five nutrients.
  3. On a phone, the Add buttons sit 1.6 to 6 screens below the score.
- Recommendation:
  - Keep the plate check as the core skill and make it the "boss" of each level.
  - Add a Duolingo-style lesson loop first, then an SMB3-style overworld map.
  - Build action levels last, and only if retention data justify them.

## 1. Audit

What was checked:

- all source, data, tests and CI;
- `npm test` (11 of 11 pass) and `npm run build` (passes; the service worker precaches 67 entries, 1.8 MiB);
- Chromium at a 390×844 phone viewport;
- a brute-force balance probe (Appendix A).

### What works

- Data provenance: a verification level for each value, proxy flags and the tarwi safety note. The dataset is validated against its schema at build time.
- The playable/locked split is derived from the data. "No data" is handled correctly when *every* food on the plate lacks a value.
- The bundle is small, the PWA works offline, and all copy goes through a bilingual string table.

### Findings

| ID | Sev. | Finding | Evidence | Fix |
|---|---|---|---|---|
| A1 | High | **Partial data is counted as zero.** When some foods on the plate lack a nutrient, the total sums only the foods that have data and is scored as if complete. The UI meanwhile says the value is "never treated as zero". This biases iron low whenever beans are on the plate. | `src/domain/scoring.ts:149,199`; `src/i18n/strings.ts:131,230`. The existing test checks only the flag. | Treat the known total as a lower bound. If it already reaches the band, score it. Otherwise give it the status `incomplete`, show "≥ x" and leave it out of the score. Add tests. The real fix is A2(a). |
| A2 | High | **The goal can't be reached at realistic portions.** With at most 2 servings of each food, 0 of 19,682 plates are balanced on all five nutrients. Only 74 reach the calcium band without exceeding energy. With at most 3, 8 of 262,143 are; the best is 3 kiwicha (420 g cooked) + 1 bean + 2 cherimoya. Causes: (a) iron is missing for both beans, calcium for potato, and naranjilla has only energy and protein; (b) the food list is plant-only; (c) the iron and calcium meal targets. The game implicitly teaches that Andean foods cannot make a balanced meal. | Appendix A | (a) Fill the gaps upstream from the same FDC records, if those records report them [unverified: the FDC API was blocked from this session]. (b) Decide whether non-crop Andean foods (queso fresco, egg, trout, cuy) come in, sourced from a national composition table. This is a SPEC §5 decision. (c) Per-nutrient stars (A7), so partial success is rewarded. |
| A3 | High | **The feedback loop breaks on phones.** The page is 6.8 screens tall, and the Add buttons sit 1.6 to 6 screens below the score ring. Adding food gives no visible feedback. | Playwright, 390×844 | A sticky bottom bar with the five meters and stars, animated on each change. |
| A4 | Med | **Raw keys appear as crop-group badges** (`grain_legume`, `root_tuber`, `vegetable`) in both languages. The string table has `legume`, `tuber`, `root` and `capsicum-spice` instead. | `src/components/FoodCard.tsx:47`; dataset `crop_group` | Align the keys. Add a test that every dataset `crop_group` has a label in both locales. |
| A5 | Med | **"Verified" overclaims.** Every playable value is `corroborated` (the primary record was not accessed), but the UI, README, meta description and manifest all say "verified". | `strings.ts` (`scoreSubtext`, `noDataNote`), `index.html`, `vite.config.ts`, `README.md` | Say "sourced" or "corroborated". Keep "verified" for the dataset level of that name. |
| A6 | Med | **Assumptions are not flagged.** The bands (0.8, 1.2, 2.0), the excess penalties and the rule that lunch = ⅓ of daily intake are game heuristics, not FAO/WHO values. An RNI is not an upper limit, so marking protein, iron or calcium "over" at 2× the target has no basis. | `scoring.ts:22–27,87`; `scenarios.json` | Store these as assumptions with a rationale, as the portions already are. Keep an upper band for energy only, unless a sourced upper limit applies. |
| A7 | Med | **Full compensability.** The overall score is an arithmetic mean, so a plate with 0 % calcium can still score 80. | `scoring.ts:219` | Per-nutrient stars: one ★ for each nutrient in its band, and a plate medal by the number of stars. Keep the per-nutrient results visible. |
| A8 | Med | **The portions are US FDA RACCs** (reference amounts for food labels), not Andean serving norms. The naranjilla record is frozen pulp but is labelled fresh. The common-bean record is cranberry bean, while its yield factor comes from kidney bean. | `portions.json` | Use a local household-measure source and make the states match. |
| A9 | Low | One fixed scenario is labelled "Daily challenge". | `App.tsx:34` | Add several scenarios and rotate them by date. |
| A10 | Low | The SPEC §8 genetics card is not implemented (Milestone 1 did not require it). | No MGAM or AMY1 content in `src/` | Phase A. |
| A11 | Low | Retention, the success metric in SPEC §1, can't be measured: there is no telemetry. | n/a | Opt-in cookieless analytics, or a study mode that exports a log. Privacy and ethics review first. |
| A12 | Low | PWA icons: a single SVG marked `any maskable`, and an `apple-touch-icon.svg` that is listed but doesn't exist. | `vite.config.ts:15,29`; `public/` | PNG icons at 192 and 512 px, a separate maskable icon and a PNG apple-touch icon. Check with Lighthouse. |
| A13 | Low | The About dialog does not move focus into itself, trap it or restore it afterwards (WCAG 2.4.3). | `src/components/AboutModal.tsx` | Add focus management, or use a native `<dialog>`. |
| A14 | Low | 19 of the 30 photos are CC BY-SA. Sprites traced from them would also have to be BY-SA, which clashes with the CC BY 4.0 content licence. | Dataset `image.credit` | Draw sprites from scratch and keep the photos unmodified. |

Items for the nutritionist review. These come from memory and are [unverified]:

- **Iron.** The target assumes 10 % bioavailability. FAO/WHO describe the low (~5 %) category as diets of cereals, roots or tubers with negligible meat, fish or vitamin C, which fits a plant-only plate. Check the category text in WHO/FAO (2004), ch. 13.
- **Fibre.** WHO TRS 916, Table 6 may list total dietary fibre as "from foods", with the >25 g/day figure in the text. The WHO (2023) carbohydrate guideline may be the cleaner citation.

Nit: `formatNumber` has a dead ternary (`strings.ts:300`).

## 2. Proposal

### 2.1 Principle

Put the nutrition decision inside the game mechanic. This is "intrinsic integration" (Habgood and Ainsworth, 2011 [unverified]). A platformer with a quiz between levels teaches little. A run in which what you pick up decides your plate teaches the core skill.

### 2.2 Frame

The frame is the Andean "vertical archipelago" (Murra, 1972 [unverified]): communities drew their food from several altitude zones. The player travels a mountain map through valley, highland and puna, gathering foods that complement each other.

- Generic zones keep Peru, Bolivia and Ecuador in scope.
- Which zone a food belongs to comes from a sourced altitude field added upstream, not from the game.
- Candidate terms (*q'ipi*, a carried bundle; *tambo*, a waystation) need checking with Quechua and Aymara speakers.
- The protagonist and the art are original. Co-design them with people from the target communities. Textile motifs from specific communities need permission and credit.

### 2.3 Core loop (3–5 min)

1. **Map node.** The player picks the next stop on the map.
2. **Run** (60–90 s). The player collects food into a *q'ipi* with a fixed capacity, while a live five-nutrient display fills up.
3. **Plate.** The player builds a plate from what they carried and earns ★ per nutrient.
4. **Exercises.** 3 to 5 exercises on the foods just met.
5. **Reward.** XP, the streak and any unlocks.

### 2.4 Borrowed mechanics

| From | Mechanic | Here |
|---|---|---|
| SMB3 | Overworld map, nodes, paths | A mountain map by zone. Nodes: run, tambo, lesson, plate, review |
| SMB3 | Power-ups | What is in the *q'ipi*. A capacity limit replaces penalties that moralise eating |
| SMB3 | Bonus house | Tambo: one sourced fact card and a free ingredient |
| SMB3 | End-of-world boss | Plate challenge with scenario targets and 1–3 stars |
| SMB3 | Secrets | Locked crops become "seeds under study": a fact card now, playable once the dataset verifies them |
| Duolingo | Short lessons, immediate feedback | Each answer is followed by the reason and its source |
| Duolingo | Hearts | Per level, refilled at each level, no paywall |
| Duolingo | XP, daily goal, streak | The same, with a streak freeze. No pressure notifications by default |
| Duolingo | Review | Missed items come back on a Leitner schedule, which uses retrieval and spacing (Roediger and Karpicke, 2006; Cepeda et al., 2006 [unverified]) |

### 2.5 Exercise types

1. **Name it.** Match a photo to its local name, in Spanish or English. Add Quechua, Aymara and Kichwa once those names are sourced upstream.
2. **Higher or lower.** Compare two foods per as-eaten serving. Questions are generated only from corroborated or verified values. Skip any pair with no data or with a difference under 25 %.
3. **Fix the plate.** Pick the one food that best closes the largest gap.
4. **Order the steps.** Chuño making, tarwi debittering, quinoa washing. The text comes from sourced notes.
5. **Safe to eat?** For example, raw tarwi: no.
6. **Sort.** Put foods into their groups.

Leave out the `bioactive` notes until they are reviewed: they read as health claims.

### 2.6 Access and fairness

- **Explorer mode.** Runs can't be failed, or can be skipped to go straight to the plate.
- **One-thumb controls.** Auto-run, with a tap to jump.

Learning must not depend on platforming skill. This also keeps any evaluation valid.

### 2.7 Content integrity

Each entry in `facts.json` carries a source ID, a verification level, a reviewer and a date. The validator fails the build if:

- a fact has no source;
- a fact uses an unverified value;
- any text presents tarwi as edible raw.

No content is generated at run time.

## 3. Architecture

- **Preact** for the map, lessons and plate: the DOM keeps them accessible and translatable.
- **Run module** on `<canvas>`, lazy-loaded with a dynamic `import()` so lessons stay light on mobile data. Start hand-rolled (fixed timestep, gravity, AABB collisions, levels in JSON). Adopt Phaser only if tilemaps or richer physics become necessary.
- **New domain modules**, pure and tested:
  - `progress`: XP, streak and hearts;
  - `review`: the Leitner schedule;
  - `exercises`: a seeded question generator;
  - `levels`: level files validated against a schema.
- **Saves** are versioned, with migrations.

```
src/domain/{progress,review,exercises,stars}.ts
src/game/run/{loop,physics,level}.ts   # lazy-loaded chunk
src/data/{facts,levels}.json            # scenarios.json grows
src/screens/{Map,Lesson,Plate,Run}.tsx
```

## 4. Plan (3–4 h a week)

| Phase | Weeks | Scope | Exit check |
|---|---|---|---|
| 0 | 1–2 | Fix A1, A3, A4, A5 and A12. Add a fact card when a food is tapped, and a hint line ("short on calcium: kiwicha adds the most per serving") | Tests for the lower-bound rule and for i18n completeness. A balance test using the real `evaluatePlate` asserts that some plate with ≤ 2 servings per food earns 5 stars. It fails today and should pass once A2 is fixed |
| A | 3–4 | Lesson engine; exercise types 1–3 and 5; stars; XP, streak and hearts; 5 scenarios; genetics card | A new player finishes a lesson and a plate in under 5 minutes |
| B | 4–6 | SVG overworld for one world; tambo; plate boss; review node | A retention baseline (D1, D7) can be measured |
| C | 8–12+ | Runs for world 1 (3 levels), then further worlds | Go ahead only if the Phase B pilot shows engagement |

A platformer on the scale of SMB3 does not fit this budget. Ship the learning loop first.

## 5. SPEC changes needed

- **§3:** the map, lessons and runs join the core loop. Light narrative comes into scope.
- **§4:** the lower-bound rule for partial data; stars; bands and meal fraction stored as assumptions.
- **§5:** locked crops become discoverable. Decide whether non-crop foods come in.
- **§1, §9:** how retention is measured without a backend.
- **§10:** original sprites only, and a cultural review alongside the nutritionist review.
- **§2:** the audience stays adults (to confirm). Children would need different reference intakes and content.

## 6. How to test it

- **Pilot.** 5–8 target users think aloud while playing the Phase A and B builds.
- **Study.** Randomise players between the adventure-and-lessons version and the current plate-builder.
  - Primary outcome: knowledge gain on a 15-item test taken before, straight after and 2 weeks later.
  - Secondary outcomes: D1, D7 and D30 retention; sessions per week; stars over sessions.
  - Ethics approval and a privacy notice must be in place before any data collection.

## 7. Risks

1. **Scope.** The largest risk. The phasing and the Phase C gate contain it.
2. **Health claims creeping in through power-up metaphors** ("iron = strength"). Keep the mechanics abstract, and take claims only from reviewed facts.
3. **Cultural representation.** Co-design, credit, and no sacred motifs.
4. **Data gaps keep plates unwinnable** (A2). Fix the data before tuning difficulty.
5. **Low-bandwidth use.** Lazy-load the runs and keep the first load small.

## References

These are from memory and [unverified]. Check them before citing in any paper.

- Cepeda, N.J., Pashler, H., Vul, E., Wixted, J.T. and Rohrer, D. (2006) 'Distributed practice in verbal recall tasks: a review and quantitative synthesis', *Psychological Bulletin*, 132(3), pp. 354–380.
- Habgood, M.P.J. and Ainsworth, S.E. (2011) 'Motivating children to learn effectively: exploring the value of intrinsic integration in educational games', *Journal of the Learning Sciences*, 20(2), pp. 169–206.
- Murra, J.V. (1972) 'El "control vertical" de un máximo de pisos ecológicos en la economía de las sociedades andinas', in Ortiz de Zúñiga, I., *Visita de la provincia de León de Huánuco en 1562*, vol. 2. Huánuco: Universidad Nacional Hermilio Valdizán.
- Roediger, H.L. and Karpicke, J.D. (2006) 'Test-enhanced learning: taking memory tests improves long-term retention', *Psychological Science*, 17(3), pp. 249–255.

## Appendix A. Balance probe

The script copies the v0.1 logic of `scoring.ts` and evaluates every plate with 0 to N whole servings of each playable food. Replace it with the Phase 0 balance test, which uses the real domain functions.

Run it with `node balance-probe.mjs <repo-root> <N>`. Results on dataset v0.3.0:

| Max servings per food (N) | Plates | Balanced on all five | Calcium met within the energy cap | Best plate (score; % of meal target) |
|---|---|---|---|---|
| 2 | 19,682 | 0 | 74 | 2 kiwicha + 1 bean + 2 aguaymanto + 2 cherimoya (98; Ca 71 %) |
| 3 | 262,143 | 8 | 285 | 3 kiwicha + 1 bean + 2 cherimoya (100; Ca 82 %, Fe 97 %) |

Results on dataset v0.6.0 with the Phase 0 domain functions (lower-bound rule included):

| Max servings per food (N) | Balanced on all five (2× caps, before A6) | Energy and calcium both in band | Balanced with the energy-only upper band (current, after A6) |
|---|---|---|---|
| 2 | 0 (all 163 plates in the next column have protein > 2× target) | 163 | 156; e.g. 2 kiwicha + 2 common bean + 1 peanut |
| 3 | 88; e.g. 3 kiwicha + 1 common bean + 2 naranjilla | 696 | 653 |

Each serving's share of the meal target (`--` = no data):

| Food | Energy | Protein | Fibre | Iron | Calcium |
|---|---|---|---|---|---|
| Quinoa | 22 | 39 | 38 | 21 | 6 |
| Kiwicha | 18 | 31 | 31 | 30 | 18 |
| Potato | 11 | 14 | 28 | 9 | -- |
| Lima bean | 19 | 57 | 101 | -- | 11 |
| Common bean | 21 | 68 | 146 | -- | 19 |
| Peanut | 23 | 49 | 32 | 15 | 9 |
| Cape gooseberry | 10 | 16 | -- | 14 | 4 |
| Cherimoya | 14 | 13 | 50 | 4 | 4 |
| Naranjilla | 5 | 4 | -- | -- | -- |

```js
// balance-probe.mjs: copies scoring.ts v0.1 (bands 0.8 / 1.2 / 2.0; partial data summed as zero).
import fs from 'node:fs';
const [root, maxServings = '3'] = process.argv.slice(2);
const MAX = Number(maxServings);
const rd = (p) => JSON.parse(fs.readFileSync(`${root}/src/data/${p}`, 'utf8'));
const d = rd('andean-crops.json');
const P = rd('portions.json').portions;
const R = rd('reference-intakes.json').nutrients;
const N = ['energy', 'protein', 'fibre', 'iron', 'calcium'];
const OK = new Set(['verified', 'corroborated']);
const UP = { energy: 1.2, protein: 2, fibre: null, iron: 2, calcium: 2 };
const T = Object.fromEntries(N.map((n) => [n, R[n].dailyTarget / 3]));
const foods = d.crops
  .filter((c) => N.some((n) => OK.has(c.composition?.values?.[n]?.verification)))
  .map((c) => {
    const rawGrams = P[c.id].servingGrams / P[c.id].cookedYieldFactor;
    const per = Object.fromEntries(N.map((n) => {
      const e = c.composition.values[n];
      return [n, e && OK.has(e.verification) ? (e.value * rawGrams) / 100 : null];
    }));
    return { id: c.id, per };
  });
const score = (n, r) => r < 0.8 ? Math.round((r / 0.8) * 100)
  : UP[n] === null || r <= UP[n] ? 100
  : Math.max(0, Math.round(100 - ((r - UP[n]) / (n === 'energy' ? 0.8 : 2)) * 100));
let plates = 0, allFive = 0, best = { s: -1 };
const sv = new Array(foods.length).fill(0);
(function rec(i) {
  if (i === foods.length) {
    if (!sv.some(Boolean)) return;
    plates++;
    let sum = 0, cnt = 0, bal = 0;
    for (const n of N) {
      let tot = 0, has = 0;
      foods.forEach((f, j) => { if (sv[j] && f.per[n] !== null) { tot += f.per[n] * sv[j]; has++; } });
      if (!has) continue;
      const r = tot / T[n];
      sum += score(n, r); cnt++;
      if (r >= 0.8 && (UP[n] === null || r <= UP[n])) bal++;
    }
    if (bal === 5) allFive++;
    const s = Math.round(sum / cnt);
    if (s > best.s) best = { s, plate: foods.map((f, j) => (sv[j] ? `${f.id}x${sv[j]}` : '')).filter(Boolean).join(' ') };
    return;
  }
  for (let k = 0; k <= MAX; k++) { sv[i] = k; rec(i + 1); }
})(0);
console.log({ plates, allFive, best });
```
