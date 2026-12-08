# Plato Andino — NutritionGame (Prototype)

A mobile-first educational plate-builder game that teaches adults to assemble a balanced meal from Andean ingredients, using sourced food composition data and FAO/WHO adult reference intakes.

> **Disclaimer:** Prototype — for research and teaching, not dietary or medical advice. All nutrition content will be reviewed by a qualified nutritionist before public release.

## Current status (Milestone 1)

- **Pinned dataset:** `andean-crops` v0.6.0 (`2026-11-28`) copied into `src/data/andean-crops.json` and validated against `src/data/andean-crops.schema.json` on every build.
- **Data-driven availability:** A crop is playable when the dataset holds a `corroborated` or `verified` value for it and `src/data/portions.json` has a sourced portion rule; nothing is hard-coded. In v0.6.0 every crop is verified, so the 9 playable crops are those with portion rules (`quinoa`, `kiwicha`, `potato`, `lima-bean`, `common-bean`, `peanut`, `cherimoya`, `naranjilla`, `cape-gooseberry`); the other 26 stay locked until a portion is sourced.
- **As-eaten portion layer:** Converts raw per-100 g dataset values to typical cooked/prepared servings using sourced cooked-yield factors (`src/data/portions.json`), each explicitly flagged as an assumption.
- **Scoring & "no data" handling:** Scores energy, protein, dietary fibre, iron, and calcium against ⅓ of FAO/WHO daily reference intakes for an adult woman (19–50 y) stored with primary citations in `src/data/reference-intakes.json`. Missing values are never treated as zero: a nutrient with no data on the plate is shown as "no data" and not scored; when only some foods lack a value, the total is shown as a minimum ("≥") and scored only if it already reaches the target band, otherwise it is "incomplete" and not scored. Only energy can be "over"; the other four targets are minimums, since a reference intake is not an upper limit.
- **Feedback:** a one-line hint names the largest gap and a food that closes it; on phones a sticky bar keeps the score and five meters in view; each food has a facts dialog (per-serving share of each target, data source and evidence level).
- **Bilingual (ES / EN):** All user-facing copy lives in `src/i18n/strings.ts`; Spanish food names come from the dataset (`names.es`).
- **Offline-ready PWA & GitHub Pages:** Built with Vite + Preact + TypeScript + `vite-plugin-pwa`, with GitHub Actions deployment in `.github/workflows/deploy.yml`.

## Local development

```bash
npm install
npm run dev
```

## Validation, tests, and build

```bash
npm run validate:dataset   # Validate pinned dataset against JSON Schema + cross-refs
npm test                   # Run unit tests (scoring, no-data handling, playable/locked derivation)
npm run build              # Validate dataset, typecheck, and build production PWA bundle
```

To re-check the pinned USDA values against FoodData Central (needs a free FDC API key; behind an HTTPS proxy on Node ≥ 22.21 also set `NODE_USE_ENV_PROXY=1`):

```bash
FDC_API_KEY=your-key npm run check:fdc
```

## Licences

- **Code:** MIT
- **Game content and text:** CC BY 4.0
- **Nutrient values:** from `andean-crops` and its sources, each under its own terms; the Instituto Nacional de Salud publishes the Peruvian food composition tables under CC BY-NC-ND 3.0 US. Sources are listed in the in-app **Sources & credits** dialog.
- **Crop photographs:** Wikimedia Commons images reused from `andean-crops`, each retaining its original licence and author credit (listed in the in-app **Sources & credits** dialog).

See [`SPEC.md`](./SPEC.md) for the full v1 design specification.
