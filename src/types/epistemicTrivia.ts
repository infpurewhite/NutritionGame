/**
 * Epistemic Gatekeeper Trivia Contracts for NutriAndina Bolivia
 * Rigorous types for ethnobotanical cognitive unlock challenges
 */

export interface TriviaQuestion {
  id: string;
  question: string;
  correctAnswer: string;
  distractors: [string, string, string] | string[];
  explanation: string;
}
