import { describe, expect, it } from 'vitest';
import { evaluateTriviaAnswer, hasPassedQuiz } from '../learningRewards';

const TODAY = '2026-03-02';
const YESTERDAY = '2026-03-01';

describe('hasPassedQuiz', () => {
  it('needs two right answers out of three', () => {
    expect([0, 1, 2, 3].map(hasPassedQuiz)).toEqual([false, false, true, true]);
  });
});

describe('evaluateTriviaAnswer', () => {
  it('pays the first right answer', () => {
    expect(evaluateTriviaAnswer(undefined, true, TODAY)).toEqual({
      earnsXP: true,
      countsForQuest: true,
      record: { date: TODAY, correct: true },
    });
  });

  it('pays nothing for getting it right after seeing the answer the same day', () => {
    const miss = evaluateTriviaAnswer(undefined, false, TODAY);
    expect(miss.earnsXP).toBe(false);
    const retry = evaluateTriviaAnswer(miss.record, true, TODAY);
    expect(retry).toMatchObject({ earnsXP: false, countsForQuest: false });
    expect(retry.record.correct).toBe(false);
  });

  it('lets a missed question pay on a later day', () => {
    const missed = { date: YESTERDAY, correct: false };
    expect(evaluateTriviaAnswer(missed, true, TODAY).earnsXP).toBe(true);
  });

  it('never pays twice, but a later review still counts for the daily quest', () => {
    const mastered = { date: YESTERDAY, correct: true };
    expect(evaluateTriviaAnswer(mastered, true, TODAY)).toMatchObject({ earnsXP: false, countsForQuest: true });
    expect(evaluateTriviaAnswer(mastered, false, TODAY).record.correct).toBe(true);
  });
});
