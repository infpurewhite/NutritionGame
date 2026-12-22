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

  it('never marks a cure or prevention claim as the correct answer', () => {
    for (const quiz of Object.values(SUPERFOOD_QUIZZES)) {
      for (const q of quiz.questions) {
        expect(q.options[q.correctIndex], q.id).not.toMatch(/\b(cura|previene|combate)\b/i);
      }
    }
  });
});
