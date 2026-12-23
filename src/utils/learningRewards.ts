/**
 * Rules that decide when an answer counts as evidence of learning.
 * XP is paid once per question, and only when the first attempt of the day is right.
 */
import type { TriviaAnswerRecord } from '../types/nutrition';

export const QUIZ_PASS_MARK = 2;

export const hasPassedQuiz = (correctAnswers: number): boolean => correctAnswers >= QUIZ_PASS_MARK;

export interface TriviaAnswerOutcome {
  /** The answer pays XP: right, first attempt today, never paid before. */
  earnsXP: boolean;
  /** The answer counts for the daily quest: right on the first attempt today. */
  countsForQuest: boolean;
  /** The record to store. */
  record: TriviaAnswerRecord;
}

export const evaluateTriviaAnswer = (
  previous: TriviaAnswerRecord | undefined,
  correct: boolean,
  today: string
): TriviaAnswerOutcome => {
  const isFirstToday = previous?.date !== today;
  const wasMastered = previous?.correct ?? false;
  const countsForQuest = correct && isFirstToday;
  const earnsXP = countsForQuest && !wasMastered;
  return { earnsXP, countsForQuest, record: { date: today, correct: wasMastered || earnsXP } };
};
