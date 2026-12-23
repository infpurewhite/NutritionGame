import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { BOLIVIAN_SUPERFOODS } from '../andeanIngredients';
import { REFERENCES, SUPERFOOD_ACADEMIC_DATA } from '../superfoodAcademicSources';
import { NUTRITIONAL_GUIDES } from '../nutritionalGuides';
import { SUPERFOOD_QUIZZES } from '../superfoodQuizzes';
import verified from './verifiedComposition.json';

// Tests run from the project root.
const SRC = join(process.cwd(), 'src');

const sourceFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const path = join(dir, e.name);
    if (e.isDirectory()) return e.name === '__tests__' ? [] : sourceFiles(path);
    return /\.tsx?$/.test(e.name) ? [path] : [];
  });

describe('academic sources', () => {
  it('is keyed by real ingredient ids, so no food falls back to generic claims', () => {
    expect(Object.keys(SUPERFOOD_ACADEMIC_DATA).sort()).toEqual(BOLIVIAN_SUPERFOODS.map((i) => i.id).sort());
  });

  it('only cites entries from the verified registry, each with a DOI or official table', () => {
    const registry = Object.values(REFERENCES);
    for (const [id, data] of Object.entries(SUPERFOOD_ACADEMIC_DATA)) {
      for (const source of data.academicSources) expect(registry, id).toContain(source);
    }
    for (const r of registry) {
      expect(r.doiOrUrl).toMatch(
        /^https:\/\/(doi\.org\/10\.\d{4,}\/\S+|hdl\.handle\.net\/20\.500\.14196\/1773|fdc\.nal\.usda\.gov\/)$/
      );
    }
    expect(new Set(registry.map((r) => r.doiOrUrl)).size).toBe(registry.length);
  });

  it('gives a link for every guide reference', () => {
    for (const guide of NUTRITIONAL_GUIDES) {
      for (const ref of guide.scientificReferences) expect(ref).toMatch(/https:\/\/(doi\.org|hdl\.handle\.net)\//);
    }
  });
});

describe('nutrient values', () => {
  it('match the verified composition dataset', () => {
    for (const [id, { values }] of Object.entries(verified.ingredients)) {
      const ing = BOLIVIAN_SUPERFOODS.find((i) => i.id === id)!;
      const game: Record<string, number | undefined> = { ...ing.macros, ...ing.micros };
      for (const [nutrient, value] of Object.entries(values as Record<string, number>)) {
        // The game rounds to one decimal.
        expect(Math.abs((game[nutrient] ?? NaN) - value), `${id}.${nutrient}`).toBeLessThanOrEqual(0.1);
      }
    }
  });
});

describe('health claims', () => {
  it('does not repeat claims that were removed for lack of evidence', () => {
    const banned = [
      /(quin)?tuplica\w*[^.'"]*(absorci|asimilaci|biodisponib|hierro|retenci)/i,
      /triplica\w*[^.'"]*(absorci|asimilaci|biodisponib|solubilidad)/i,
      /(previene|prevenir|previenen|cura|curar|combate|revertir|escudo)[^.'"]{0,30}(anemia|diabetes|osteop|hipertensi|c[aá]ncer|soroj?chi|soroche)/i,
      /(alivia|alivio|alivian|aliviar)[^.'"]{0,30}(soroj?chi|soroche|mal de altura)/i,
      /anticancer/i,
      /GLUT-?4/i,
    ];
    // Quiz options may state a misconception on purpose; quizzes are checked separately.
    const files = sourceFiles(SRC).filter((f) => !/superfoodQuizzes|challengesData|superfoodAcademicSources/.test(f));
    const hits = files.flatMap((f) =>
      readFileSync(f, 'utf8')
        .split('\n')
        .flatMap((line, i) =>
          banned.some((re) => re.test(line)) && !/[Nn]o se ha demostrado|ha demostrado prevenir/.test(line)
            ? [`${f.slice(SRC.length + 1)}:${i + 1} ${line.trim().slice(0, 120)}`]
            : []
        )
    );
    expect(hits).toEqual([]);
  });

  it('makes no claim about the brain, hormones, genes or altitude in player-facing text', () => {
    const unsupported = [
      /\bGABA\b|adenosin|dopamin|serotonin|cortisol|suprarrenal|neuroendocrin|sin[aá]ptic|neuroprotec/i,
      /sedante|ansiol[ií]tic|calma mental|claridad mental|adapt[oó]gen[oa]/i,
      /eritropoy|hematopoy|vasodilat|vasorrelaj|mitocondrial|oxigenaci[oó]n (celular|eritro|tisular)/i,
      /cardioprotec|cardiosaludable|hepatoprotec|sirtuin|epigen[eé]tic|escudo (gluc|celular)/i,
      /gen[eé]tica andina|sinergia gen[eé]tica|geneticRelevance|geneticContext/i,
      /100% (biodisponib|asimilable|inocu)/i,
    ];
    // The first group is the quiz, trivia and source text, which discusses myths on purpose.
    const excluded = /superfoodQuizzes|superfoodAcademicSources|ethnobotanicalTriviaCorpus|nutritionalGuides|AndeanWorldMapSMB3/;
    const root = process.cwd();
    const files = [
      ...sourceFiles(SRC).filter((f) => !excluded.test(f)),
      ...['server.ts', 'index.html', 'metadata.json'].map((f) => join(root, f)),
    ];
    // Instructions to the model name the claims it must not make.
    const isProhibition = /[Nn]o (se ha demostrado|hay|est[aá] (probado|demostrado))|Must not claim|No atribuyas/;
    const hits = files.flatMap((f) =>
      readFileSync(f, 'utf8')
        .split('\n')
        .flatMap((line, i) =>
          unsupported.some((re) => re.test(line)) && !isProhibition.test(line)
            ? [`${f.slice(root.length + 1)}:${i + 1} ${line.trim().slice(0, 160)}`]
            : []
        )
    );
    expect(hits).toEqual([]);
  });

  it('keeps the safety limits of foods that can cause harm', () => {
    const catalog = readFileSync(join(SRC, 'data/unifiedSuperfoodCatalog.ts'), 'utf8');
    const preparation = readFileSync(join(SRC, 'data/superfoodEthnoPreparation.ts'), 'utf8');
    expect(catalog).toMatch(/1 o 2 castañas al día como máximo/);
    expect(catalog).toMatch(/No se recomienda beberla/);
    expect(catalog).toMatch(/semillas son tóxicas/);
    expect(catalog).toMatch(/si el tarwi todavía amarga, no debe comerse/i);
    expect(preparation).toMatch(/nunca debe comerse cruda/);
  });

  it('never marks a cure or prevention claim as the correct answer', () => {
    for (const quiz of Object.values(SUPERFOOD_QUIZZES)) {
      for (const q of quiz.questions) {
        expect(q.options[q.correctIndex], q.id).not.toMatch(/\b(cura|previene|combate)\b/i);
      }
    }
  });
});
