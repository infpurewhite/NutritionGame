import { describe, expect, it } from 'vitest';
import { ANDEAN_WORLDS } from '../andeanWorldsData';
import { BOLIVIAN_SUPERFOODS } from '../andeanIngredients';
import { CHASQUI_TRIVIA_QUESTIONS } from '../challengesData';
import { ETHNOBOTANICAL_TRIVIA_CORPUS } from '../ethnobotanicalTriviaCorpus';
import {
  getProductTrivia,
  getQuizForIngredient,
  getSectorTrivia,
  SUPERFOOD_QUIZZES,
} from '../superfoodQuizzes';

interface Item {
  id: string;
  correct: string;
  distractors: string[];
  text: string;
}

const fromQuiz = (q: { id: string; question: string; options: string[]; correctIndex: number; explanation: string }): Item => ({
  id: q.id,
  correct: q.options[q.correctIndex],
  distractors: q.options.filter((_, i) => i !== q.correctIndex),
  text: [q.question, ...q.options, q.explanation].join(' '),
});

const items: Item[] = [
  ...Object.values(SUPERFOOD_QUIZZES).flatMap((quiz) => quiz.questions.map(fromQuiz)),
  ...getQuizForIngredient('sin_quiz_propio').questions.map(fromQuiz),
  ...CHASQUI_TRIVIA_QUESTIONS.map(fromQuiz),
  ...ETHNOBOTANICAL_TRIVIA_CORPUS.map((q) => ({
    id: q.id,
    correct: q.correctAnswer,
    distractors: [...q.distractors],
    text: [q.question, q.correctAnswer, ...q.distractors, q.explanation].join(' '),
  })),
];

/** Expected score of a player who always picks the longest (or shortest) option, ties split evenly. */
const lengthStrategyScore = (pick: (...n: number[]) => number) =>
  items.reduce((sum, { correct, distractors }) => {
    const lengths = [correct, ...distractors].map((o) => o.length);
    const target = pick(...lengths);
    return sum + (correct.length === target ? 1 / lengths.filter((l) => l === target).length : 0);
  }, 0) / items.length;

describe('quiz content', () => {
  it('has four distinct options and one valid answer per question', () => {
    for (const { id, correct, distractors } of items) {
      expect(correct, id).toBeTruthy();
      expect(new Set([correct, ...distractors]).size, id).toBe(4);
    }
    expect(new Set(items.map((i) => i.id)).size).toBe(items.length);
  });

  it('cannot be passed by choosing the longest or the shortest option', () => {
    // Passing a node takes 2 of 3 correct; chance is 0.25.
    expect(lengthStrategyScore(Math.max)).toBeLessThanOrEqual(0.3);
    expect(lengthStrategyScore(Math.min)).toBeLessThanOrEqual(0.3);
  });

  it('keeps every correct option close in length to its distractors', () => {
    for (const { id, correct, distractors } of items) {
      const mean = distractors.reduce((s, d) => s + d.length, 0) / distractors.length;
      expect(correct.length / mean, id).toBeGreaterThan(0.75);
      expect(correct.length / mean, id).toBeLessThan(1.25);
    }
  });

  it('gives every map node and every ingredient its own quiz', () => {
    const ids = [
      ...ANDEAN_WORLDS.flatMap((w) => w.nodes.map((n) => n.ingredientId as string)),
      ...BOLIVIAN_SUPERFOODS.map((i) => i.id),
    ];
    for (const id of ids) {
      expect(SUPERFOOD_QUIZZES[id]?.questions, id).toHaveLength(3);
      expect(SUPERFOOD_QUIZZES[id].ingredientId).toBe(id);
    }
  });

  it('keeps the right answer when options are shuffled or moved', () => {
    for (const [id, quiz] of Object.entries(SUPERFOOD_QUIZZES)) {
      getQuizForIngredient(id).questions.forEach((q, i) => {
        const source = quiz.questions[i];
        expect(q.options[q.correctIndex]).toBe(source.options[source.correctIndex]);
      });
    }
    const source = SUPERFOOD_QUIZZES.canahua.questions[0];
    const sector = getSectorTrivia('canahua', 0, 2);
    expect(sector.options).toHaveLength(4);
    expect(sector.options[2]).toBe(source.options[source.correctIndex]);
    expect(getProductTrivia('canahua').distractors).toHaveLength(3);
    expect(getProductTrivia('canahua').distractors).not.toContain(getProductTrivia('canahua').correctAnswer);
  });
});
