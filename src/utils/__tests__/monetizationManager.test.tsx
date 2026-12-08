import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  monetizationManager,
  INTERSTITIAL_COOLDOWN_MS,
  AD_TIMEOUT_MS,
} from '../monetizationManager';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import React from 'react';
import { NodeDiscoveryModal } from '../../components/NodeDiscoveryModal';
import { NutritionGameProvider } from '../../context/NutritionGameContext';
import { VerticalNodeDef, ALTITUDINAL_SECTORS_ORDER } from '../../data/altitudinalSectorsData';
import { BOLIVIAN_EXPLORATION_LEVELS, ExplorationSector, SectorProduct } from '../../data/bolivianExplorationData';
import * as quizData from '../../data/superfoodQuizzes';

describe('Monetization Manager Unit Tests (monetizationManager.ts)', () => {
  beforeEach(() => {
    localStorage.clear();
    monetizationManager.resetForTesting();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    localStorage.clear();
    monetizationManager.resetForTesting();
    // Clean up any remaining ad modal in DOM
    const existingModal = document.getElementById('andean-rewarded-ad-modal');
    if (existingModal?.parentNode) {
      existingModal.parentNode.removeChild(existingModal);
    }
  });

  it('Timeout Resilience: Mock a hanging ad SDK promise and assert that showRewardedAd resolves with { success: false, rewarded: false } precisely after 5000ms threshold without throwing', async () => {
    vi.useFakeTimers();

    // Mock window.adBreak as a hanging SDK that never resolves or calls callbacks
    (window as any).adBreak = vi.fn(() => {
      // Intentionally never calls adViewed, adDismissed, or adBreakDone
    });

    const adPromise = monetizationManager.showRewardedAd('double_harvest');

    // Advance 4999ms - timeout hasn't elapsed
    await vi.advanceTimersByTimeAsync(4999);

    // Fast-forward past the 5000ms threshold
    await vi.advanceTimersByTimeAsync(1);

    const result = await adPromise;
    expect(result).toEqual({ success: false, rewarded: false });

    delete (window as any).adBreak;
  });

  it('Frequency Capping: Triggering showInterstitialAd("world_transition") twice within 300,000ms triggers underlying ad SDK only once', async () => {
    const adBreakMock = vi.fn(({ adBreakDone }: { adBreakDone?: () => void }) => {
      if (adBreakDone) adBreakDone();
    });
    (window as any).adBreak = adBreakMock;

    expect(monetizationManager.canShowInterstitial()).toBe(true);

    // First call: cooldown has elapsed, should invoke ad SDK
    await monetizationManager.showInterstitialAd('world_transition');
    expect(adBreakMock).toHaveBeenCalledTimes(1);

    // Immediate second call: cooldown (300,000ms) has NOT elapsed
    expect(monetizationManager.canShowInterstitial()).toBe(false);
    expect(monetizationManager.getRemainingInterstitialCooldown()).toBeGreaterThan(0);
    expect(monetizationManager.getRemainingInterstitialCooldown()).toBeLessThanOrEqual(INTERSTITIAL_COOLDOWN_MS);

    await monetizationManager.showInterstitialAd('world_transition');
    // Ad SDK must NOT be triggered a second time
    expect(adBreakMock).toHaveBeenCalledTimes(1);

    delete (window as any).adBreak;
  });

  it('Reward Idempotency: "Doble Cosecha Andina" button disables immediately upon click to prevent double-click race conditions', async () => {
    // Delay resolution of showRewardedAd so we can inspect the disabled DOM state during pending execution
    let resolveAd!: (value: { success: boolean; rewarded: boolean }) => void;
    const pendingAdPromise = new Promise<{ success: boolean; rewarded: boolean }>((res) => {
      resolveAd = res;
    });

    const rewardedSpy = vi.spyOn(monetizationManager, 'showRewardedAd').mockReturnValue(pendingAdPromise);

    // Mock quiz so option 0 is guaranteed to be correct for all questions
    vi.spyOn(quizData, 'getQuizForIngredient').mockReturnValue({
      ingredientId: 'castana_amazonica',
      ingredientName: 'Castaña Amazónica',
      introLore: 'Lore de prueba',
      questions: [
        {
          id: 'q1',
          question: 'Pregunta 1',
          options: ['Opción Correcta 1', 'Opción 2', 'Opción 3'],
          correctIndex: 0,
          explanation: 'Explicación 1',
          geneticLink: 'Enlace genético 1',
        },
        {
          id: 'q2',
          question: 'Pregunta 2',
          options: ['Opción Correcta 2', 'Opción 2', 'Opción 3'],
          correctIndex: 0,
          explanation: 'Explicación 2',
          geneticLink: 'Enlace genético 2',
        },
        {
          id: 'q3',
          question: 'Pregunta 3',
          options: ['Opción Correcta 3', 'Opción 2', 'Opción 3'],
          correctIndex: 0,
          explanation: 'Explicación 3',
          geneticLink: 'Enlace genético 3',
        },
      ],
    });

    const mockNodeDef: VerticalNodeDef = ALTITUDINAL_SECTORS_ORDER[0];
    const mockSector: ExplorationSector = BOLIVIAN_EXPLORATION_LEVELS[0].sectors[0];
    const mockProduct: SectorProduct = mockSector.products[0];

    render(
      <NutritionGameProvider>
        <NodeDiscoveryModal
          isOpen={true}
          initialTab="quiz"
          onClose={() => {}}
          nodeDef={mockNodeDef}
          sectorData={mockSector}
          product={mockProduct}
          isCompleted={true}
          isAccessible={true}
          stars={3}
          onNodeCleared={() => {}}
        />
      </NutritionGameProvider>
    );

    // Answer 3 questions correctly to achieve victory card
    for (let q = 0; q < 3; q++) {
      // Find option 0 button
      const option0Btn = screen.getByTestId('quiz-option-0');
      fireEvent.click(option0Btn);

      const confirmBtn = screen.getByRole('button', { name: /Confirmar Respuesta/i });
      fireEvent.click(confirmBtn);

      const nextOrFinishBtn = screen.getByRole('button', {
        name: /Siguiente Pregunta|Finalizar Desafío/i,
      });
      fireEvent.click(nextOrFinishBtn);
    }

    // Now on Victory summary card: locate the Doble Cosecha Andina button
    const doubleHarvestBtn = await screen.findByRole('button', {
      name: /Doble Cosecha Andina/i,
    });
    expect(doubleHarvestBtn).toBeInTheDocument();
    expect(doubleHarvestBtn).not.toBeDisabled();

    // Fire first click
    fireEvent.click(doubleHarvestBtn);

    // Check that button is IMMEDIATELY disabled to prevent race conditions
    expect(doubleHarvestBtn).toBeDisabled();
    expect(screen.getByText(/Cargando patrocinio ancestral/i)).toBeInTheDocument();

    // Clicking again while disabled must not call showRewardedAd a second time
    fireEvent.click(doubleHarvestBtn);
    expect(rewardedSpy).toHaveBeenCalledTimes(1);

    // Resolve the promise
    resolveAd({ success: true, rewarded: true });

    // Expect the granted confirmation badge
    await waitFor(() => {
      expect(screen.getByText(/¡Doble Cosecha Andina concedida!/i)).toBeInTheDocument();
    });
  });
});
