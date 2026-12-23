import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { NutritionGameProvider, useNutritionGame } from '../../context/NutritionGameContext';
import { ChallengesView } from '../ChallengesView';
import { EpistemicGatekeeper } from '../EpistemicGatekeeper';
import { NodeDiscoveryModal } from '../NodeDiscoveryModal';
import { AltitudeMatchingMinigame } from '../minigames/AltitudeMatchingMinigame';
import { AncestralProcessingMinigame } from '../minigames/AncestralProcessingMinigame';
import { SUPERFOOD_QUIZZES } from '../../data/superfoodQuizzes';
import { retroAudio } from '../../utils/retroAudio';
import type { TriviaQuestion } from '../../types/epistemicTrivia';
import type { VerticalNodeDef } from '../../data/altitudinalSectorsData';

const XpProbe: React.FC = () => {
  const { state } = useNutritionGame();
  return (
    <>
      <output data-testid="xp">{state.xp}</output>
      <output data-testid="completed">{state.completedChallengeIds.join(',')}</output>
    </>
  );
};
const xp = () => Number(screen.getByTestId('xp').textContent);

beforeEach(() => {
  localStorage.clear();
  for (const sound of ['playSuccessSound', 'playLockedSound', 'playStepSound', 'playCollectSound', 'playStageEnterSound'] as const) {
    vi.spyOn(retroAudio, sound).mockImplementation(() => {});
  }
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('node quiz', () => {
  const node = {
    id: 'node_tumbo',
    ingredientId: 'tumbo_andino',
    shortName: 'Tumbo',
    altitudeMeters: 2600,
    altitudeDisplay: '2.600 msnm',
    department: 'Cochabamba',
    biomeEmoji: '🌿',
  } as unknown as VerticalNodeDef;

  const play = (answers: boolean[]) => {
    const onNodeCleared = vi.fn();
    render(
      <NutritionGameProvider>
        <NodeDiscoveryModal
          isOpen
          onClose={() => {}}
          nodeDef={node}
          sectorData={null}
          product={null}
          isCompleted={false}
          isAccessible
          stars={0}
          onNodeCleared={onNodeCleared}
          initialTab="quiz"
        />
      </NutritionGameProvider>
    );
    answers.forEach((right, i) => {
      const { options, correctIndex } = SUPERFOOD_QUIZZES.tumbo_andino!.questions[i]!;
      const text = options[right ? correctIndex : (correctIndex + 1) % options.length]!;
      fireEvent.click(screen.getByText(text));
      fireEvent.click(screen.getByText('Confirmar Respuesta'));
      fireEvent.click(screen.getByText(i < 2 ? 'Siguiente Pregunta' : 'Finalizar Desafío'));
    });
    return onNodeCleared;
  };

  it.each([
    ['only the last answer is right', [false, false, true], 0],
    ['only the first answer is right', [true, false, false], 0],
    ['the last two are right', [false, true, true], 1],
    ['the first and last are right', [true, false, true], 1],
    ['all three are right', [true, true, true], 1],
  ])('when %s', (_name, answers, clears) => {
    expect(play(answers)).toHaveBeenCalledTimes(clears);
  });
});

describe('altitude minigame', () => {
  const setup = () => {
    const onSuccess = vi.fn();
    render(
      <AltitudeMatchingMinigame
        cropName="Tumbo"
        cropEmoji="🌿"
        config={{
          optimalAltitude: 2600,
          targetMinAltitude: 2250,
          targetMaxAltitude: 2950,
          toleranceMeters: 350,
          clue: 'pista',
          scientificContext: 'Crece a 2.600 m.',
        }}
        onSuccess={onSuccess}
      />
    );
    const guess = (metres: number) => {
      fireEvent.change(screen.getByLabelText('Altitud en metros'), { target: { value: String(metres) } });
      fireEvent.click(screen.getByText('Confirmar altitud'));
    };
    return { onSuccess, guess };
  };

  it('does not show the target zone before the player commits', () => {
    const { guess } = setup();
    fireEvent.change(screen.getByLabelText('Altitud en metros'), { target: { value: '2600' } });
    expect(screen.queryByTestId('altitude-target-zone')).toBeNull();
    guess(2600);
    expect(screen.getByTestId('altitude-target-zone')).toBeInTheDocument();
  });

  it('gives a direction after one miss and stops after two', () => {
    const { onSuccess, guess } = setup();
    guess(500);
    expect(screen.getByRole('status')).toHaveTextContent('más arriba');
    expect(screen.queryByTestId('altitude-target-zone')).toBeNull();
    guess(4000);
    expect(screen.getByText('Sin intentos').closest('button')).toBeDisabled();
    expect(screen.getByLabelText('Altitud en metros')).toBeDisabled();
    expect(onSuccess).not.toHaveBeenCalled();
  });
});

describe('processing minigame', () => {
  const step = (id: string) => ({ id, title: `Paso ${id}`, instruction: `Haz ${id}`, actionType: 'sun_dry' as const });
  const setup = () => {
    vi.useFakeTimers();
    const onSuccess = vi.fn();
    render(
      <AncestralProcessingMinigame
        config={{
          cropName: 'Cultivo',
          culturalOrigin: 'Origen',
          traditionalMethodName: 'Técnica',
          steps: [step('a'), step('b'), step('c')],
          decoy: step('x'),
          successLesson: 'Lección',
        }}
        onSuccess={onSuccess}
      />
    );
    const choose = (id: string) => fireEvent.click(screen.getByTestId(`process-step-${id}`));
    const settle = () => act(() => void vi.advanceTimersByTime(3000));
    return { onSuccess, choose, settle };
  };

  it('is won only by rebuilding the order', () => {
    const { onSuccess, choose, settle } = setup();
    ['a', 'b'].forEach(choose);
    settle();
    expect(onSuccess).not.toHaveBeenCalled();
    choose('c');
    settle();
    expect(onSuccess).toHaveBeenCalledTimes(1);
  });

  it('ends after two mistakes and starts from zero', () => {
    const { onSuccess, choose, settle } = setup();
    choose('a');
    choose('x');
    choose('c');
    expect(screen.queryByTestId('process-step-b')).toBeNull();
    fireEvent.click(screen.getByText('Empezar de nuevo'));
    expect(screen.getByTestId('process-step-a')).toBeInTheDocument();
    settle();
    expect(onSuccess).not.toHaveBeenCalled();
  });
});

describe('epistemic gatekeeper', () => {
  const question = {
    id: 'q1',
    question: '¿Pregunta?',
    correctAnswer: 'La buena',
    distractors: ['Mala uno', 'Mala dos', 'Mala tres'],
    explanation: 'La explicación completa.',
  } as TriviaQuestion;

  const Host: React.FC = () => {
    const { recordTriviaAnswer } = useNutritionGame();
    return (
      <EpistemicGatekeeper
        question={question}
        onSuccess={(id) => recordTriviaAnswer(id, true, 150, 'test')}
        onFail={(id) => recordTriviaAnswer(id, false, 150, 'test')}
      />
    );
  };
  const option = (text: string) => screen.getByText(text, { selector: 'button *' });
  const setup = () => {
    render(
      <NutritionGameProvider>
        <XpProbe />
        <Host />
      </NutritionGameProvider>
    );
  };

  it('locks the options after a miss, explains for free and pays nothing on the retry', () => {
    setup();
    const start = xp();
    fireEvent.click(option('Mala uno'));
    expect(option('La buena').closest('button')).toBeDisabled();
    expect(screen.getByText('La explicación completa.')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Volver a intentar'));
    fireEvent.click(option('La buena'));
    expect(xp()).toBe(start);
  });

  it('pays a first-try answer', () => {
    setup();
    const start = xp();
    fireEvent.click(option('La buena'));
    expect(xp()).toBe(start + 150);
  });
});

describe('challenges view', () => {
  const setup = () => {
    const onOpenRecipe = vi.fn();
    const onOpenIngredient = vi.fn();
    render(
      <NutritionGameProvider>
        <XpProbe />
        <ChallengesView onOpenRecipe={onOpenRecipe} onOpenIngredient={onOpenIngredient} />
      </NutritionGameProvider>
    );
    return { onOpenRecipe, onOpenIngredient };
  };

  it('opens the activity instead of completing the challenge', () => {
    const { onOpenRecipe, onOpenIngredient } = setup();
    const start = xp();
    const before = screen.getByTestId('completed').textContent;
    const openChallenge = (title: string) => {
      const heading = screen.getByText(title);
      let card: HTMLElement | null = heading;
      while (card && !within(card).queryByText('Ir al reto →')) card = card.parentElement;
      fireEvent.click(within(card!).getByText('Ir al reto →'));
    };
    openChallenge('Desafío del Chuño y el Yacón');
    openChallenge('Conoce el Tarwi');
    expect(onOpenRecipe).toHaveBeenCalledWith('chairo_paceno_chuno');
    expect(onOpenIngredient).toHaveBeenCalledWith('tarwi_chocho');
    expect(xp()).toBe(start);
    expect(screen.getByTestId('completed').textContent).toBe(before);
  });

  it('starts the simulator empty and pays a good plate once', () => {
    setup();
    fireEvent.click(screen.getByText(/Simulador/, { selector: 'button *' }));
    const evaluate = screen.getByText('Evaluar el plato').closest('button')!;
    expect(evaluate).toBeDisabled();

    const start = xp();
    fireEvent.click(screen.getByText(/^Chuño/, { selector: 'button *' }));
    fireEvent.click(evaluate);
    expect(xp()).toBe(start);
    fireEvent.click(screen.getByText(/^Chuño/, { selector: 'button *' }));

    for (const name of [/^Cañahua/, /^Tarwi/, /^Camu Camu/]) {
      fireEvent.click(screen.getByText(name, { selector: 'button *' }));
    }
    fireEvent.click(evaluate);
    const paid = xp();
    expect(paid).toBeGreaterThan(start);
    for (let i = 0; i < 10; i++) fireEvent.click(evaluate);
    expect(xp()).toBe(paid);
  });
});
