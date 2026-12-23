import React from 'react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { NutritionGameProvider, useNutritionGame } from '../../context/NutritionGameContext';
import { ChasquiMissionsModal } from '../ChasquiMissionsModal';
import { retroAudio } from '../../utils/retroAudio';
import * as questsManager from '../../utils/dailyQuestsManager';

const Probe: React.FC = () => {
  const { state } = useNutritionGame();
  return (
    <output data-testid="pantry">
      {JSON.stringify([state.pantryStock, state.unlockedIngredients.includes('koa_silvestre')])}
    </output>
  );
};

beforeEach(() => {
  localStorage.clear();
  vi.spyOn(retroAudio, 'playSuccessSound').mockImplementation(() => {});
});
afterEach(() => vi.restoreAllMocks());

it('puts the 100 g of koa it announces in the pantry', () => {
  const done = questsManager.getDailyQuests().map((q) => ({ ...q, completed: true, claimed: true }));
  vi.spyOn(questsManager, 'getDailyQuests').mockReturnValue(done);
  render(
    <NutritionGameProvider>
      <Probe />
      <ChasquiMissionsModal isOpen onClose={() => {}} onNavigateTab={() => {}} />
    </NutritionGameProvider>
  );
  fireEvent.click(screen.getByText(/Reclamar: \+150 XP/));
  const [stock, unlocked] = JSON.parse(screen.getByTestId('pantry').textContent!);
  expect(stock.koa_silvestre).toBe(100);
  expect(stock).not.toHaveProperty('koa_ceremonial');
  expect(unlocked).toBe(true);
});
