import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { AndeanExplorationGame } from '../AndeanExplorationGame';
import { ExplorationErrorBoundary } from '../ExplorationErrorBoundary';
import {
  NutritionGameProvider,
  useNutritionGame,
} from '../../context/NutritionGameContext';
import { retroAudio } from '../../utils/retroAudio';
import { haptics } from '../../utils/haptics';
import { telemetry, logTelemetryEvent } from '../../utils/telemetry';
import { ANDEAN_WORLDS } from '../../data/andeanWorldsData';

// Helper component to test clearing actions directly against context
const TestNodeClearDispatcher: React.FC<{
  sectorId: string;
  superfoodId: string;
  recipeId: string;
}> = ({ sectorId, superfoodId, recipeId }) => {
  const { state, dispatch } = useNutritionGame();

  return (
    <div>
      <div data-testid="test-xp-value">{state.xp}</div>
      <div data-testid="test-cleared-count">{state.clearedNodeIds?.length ?? 0}</div>
      <div data-testid="test-pantry-grams">{state.pantryStock[superfoodId] || 0}</div>
      <div data-testid="test-saved-recipes">{JSON.stringify(state.savedRecipeIds)}</div>
      <button
        data-testid="dispatch-clear-node-btn"
        onClick={() => {
          dispatch({
            type: 'CLEAR_NODE_SUCCESS',
            payload: {
              sectorId,
              superfoodId,
              rewardedRecipeId: recipeId,
              xpAmount: 150,
              pantryGrams: 200,
            },
          });
        }}
      >
        Clear Node
      </button>
    </div>
  );
};

describe('Andean Exploration Engine & State Progression Tests (AndeanExplorationGame.tsx)', () => {
  beforeEach(() => {
    localStorage.clear();
    telemetry.clearHistory();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    localStorage.clear();
    telemetry.clearHistory();
  });

  it('Progression Invariant: World 2 (Valles) and World 3 (Altiplano) tabs are disabled/aria-disabled on initial state, and clicking them triggers retroAudio.playLockedSound and haptics.trigger("warning")', () => {
    const playLockedSpy = vi.spyOn(retroAudio, 'playLockedSound').mockImplementation(() => {});
    const hapticSpy = vi.spyOn(haptics, 'trigger').mockImplementation(() => {});

    render(
      <NutritionGameProvider>
        <AndeanExplorationGame onNavigateTab={() => {}} />
      </NutritionGameProvider>
    );

    // World 1 (Tierras Bajas): unlocked
    const world1Tab = screen.getByTestId('world-tab-piso_1_amazonia');
    expect(world1Tab).toHaveAttribute('aria-disabled', 'false');

    // World 2 (Valles): locked initially
    const world2Tab = screen.getByTestId('world-tab-piso_2_valles');
    expect(world2Tab).toHaveAttribute('aria-disabled', 'true');

    // World 3 (Altiplano): locked initially
    const world3Tab = screen.getByTestId('world-tab-piso_3_altiplano');
    expect(world3Tab).toHaveAttribute('aria-disabled', 'true');

    // Clicking World 2 tab triggers locked sound and warning haptics
    fireEvent.click(world2Tab);
    expect(playLockedSpy).toHaveBeenCalledTimes(1);
    expect(hapticSpy).toHaveBeenCalledWith('warning');

    // Clicking World 3 tab triggers locked sound and warning haptics
    fireEvent.click(world3Tab);
    expect(playLockedSpy).toHaveBeenCalledTimes(2);
    expect(hapticSpy).toHaveBeenCalledWith('warning');
  });

  it('Linear Path Traversal: Clicking Node index 1 while Node index 0 is incomplete does NOT open NodeDiscoveryModal, but displays the "¡Camino Bloqueado!" tooltip', async () => {
    const playLockedSpy = vi.spyOn(retroAudio, 'playLockedSound').mockImplementation(() => {});
    const hapticSpy = vi.spyOn(haptics, 'trigger').mockImplementation(() => {});

    render(
      <NutritionGameProvider>
        <AndeanExplorationGame onNavigateTab={() => {}} />
      </NutritionGameProvider>
    );

    // In World 1: Node 0 is Cacao Silvestre ('sector_yungas_cacao'), Node 1 is Castaña Amazónica ('sector_pando_castana')
    const world1 = ANDEAN_WORLDS[0];
    const node0 = world1.nodes[0];
    const node1 = world1.nodes[1];

    expect(node0).toBeDefined();
    expect(node1).toBeDefined();

    // Node 1 stage button in DOM
    const node1Btn = screen.getByTestId(`stage-node-${node1.sectorId}`);
    expect(node1Btn).toBeInTheDocument();
    expect(node1Btn).toHaveAttribute('aria-disabled', 'true');

    // Click Node 1
    fireEvent.click(node1Btn);

    // Audio & haptics verification
    expect(playLockedSpy).toHaveBeenCalled();
    expect(hapticSpy).toHaveBeenCalledWith('warning');

    // Verify modal is NOT opened
    expect(screen.queryByRole('heading', { name: /Sabiduría Ancestral de/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/Desafío del Guardián/i)).not.toBeInTheDocument();

    // Verify retro "Camino Bloqueado" visual tooltip banner appears
    expect(await screen.findByText('¡Camino Bloqueado!')).toBeInTheDocument();
    expect(
      screen.getByText(new RegExp(`Completa el nodo inmediatamente anterior para desbloquear ${node1.shortName}`, 'i'))
    ).toBeInTheDocument();
  });

  it('Atomic Clearance & Idempotency: Simulating node clearance increments XP by exactly 150, appends recipe to savedRecipeIds, adds 200g pantry stock, and re-clearing does NOT award runaway XP or duplicate recipes', () => {
    render(
      <NutritionGameProvider>
        <TestNodeClearDispatcher
          sectorId="sector_yungas_cacao"
          superfoodId="cacao_silvestre_alto_beni"
          recipeId="rec_choc_cacao_ancestral"
        />
      </NutritionGameProvider>
    );

    const initialXP = parseInt(screen.getByTestId('test-xp-value').textContent || '0', 10);
    const initialClearedCount = parseInt(screen.getByTestId('test-cleared-count').textContent || '0', 10);
    const initialPantry = parseInt(screen.getByTestId('test-pantry-grams').textContent || '0', 10);

    const clearBtn = screen.getByTestId('dispatch-clear-node-btn');

    // 1. First node clear
    fireEvent.click(clearBtn);

    const xpAfterFirst = parseInt(screen.getByTestId('test-xp-value').textContent || '0', 10);
    const clearedAfterFirst = parseInt(screen.getByTestId('test-cleared-count').textContent || '0', 10);
    const pantryAfterFirst = parseInt(screen.getByTestId('test-pantry-grams').textContent || '0', 10);
    const savedRecipesAfterFirst = JSON.parse(screen.getByTestId('test-saved-recipes').textContent || '[]');

    // Assertions:
    // a) XP is incremented by exactly 150
    expect(xpAfterFirst).toBe(initialXP + 150);
    // b) The rewarded recipe is appended to savedRecipeIds
    expect(savedRecipesAfterFirst).toContain('rec_choc_cacao_ancestral');
    // c) 200g is added to pantryStock
    expect(pantryAfterFirst).toBe(initialPantry + 200);
    expect(clearedAfterFirst).toBe(initialClearedCount + 1);

    // 2. Second node clear for the SAME node (Idempotency test)
    fireEvent.click(clearBtn);

    const xpAfterSecond = parseInt(screen.getByTestId('test-xp-value').textContent || '0', 10);
    const clearedAfterSecond = parseInt(screen.getByTestId('test-cleared-count').textContent || '0', 10);
    const pantryAfterSecond = parseInt(screen.getByTestId('test-pantry-grams').textContent || '0', 10);
    const savedRecipesAfterSecond = JSON.parse(screen.getByTestId('test-saved-recipes').textContent || '[]');

    // d) Clearing the SAME node a second time does NOT duplicate recipe IDs or award runaway XP
    expect(xpAfterSecond).toBe(xpAfterFirst); // No runaway XP!
    expect(pantryAfterSecond).toBe(pantryAfterFirst); // No duplicate pantry stock!
    expect(clearedAfterSecond).toBe(clearedAfterFirst); // No duplicate cleared ids!
    const occurrences = savedRecipesAfterSecond.filter((id: string) => id === 'rec_choc_cacao_ancestral').length;
    expect(occurrences).toBe(1); // No duplicate recipe entries!
  });
});

describe('Defensive Hardening & Crash Isolation (ExplorationErrorBoundary.tsx)', () => {
  // Prevent noisy uncaught error output in test output during deliberate boundary catch
  const originalConsoleError = console.error;
  beforeEach(() => {
    console.error = vi.fn();
    telemetry.clearHistory();
  });

  afterEach(() => {
    console.error = originalConsoleError;
    telemetry.clearHistory();
  });

  const CrashingMapComponent: React.FC = () => {
    throw new Error('Corrupted map projection: invalid altitude palette gradient');
  };

  it('Catches render crash, logs "map_render_crash" telemetry event, and displays the retro recovery screen', () => {
    const onResetSpy = vi.fn();

    render(
      <ExplorationErrorBoundary onResetNavigation={onResetSpy}>
        <CrashingMapComponent />
      </ExplorationErrorBoundary>
    );

    // Verify Error Boundary fallback is displayed
    expect(screen.getByTestId('exploration-error-boundary-fallback')).toBeInTheDocument();
    expect(screen.getByText(/Error en la Cartografía Andina - Reiniciar Nivel/i)).toBeInTheDocument();
    expect(screen.getByText(/Corrupted map projection: invalid altitude palette gradient/i)).toBeInTheDocument();

    // Verify map_render_crash telemetry event was logged
    const history = telemetry.getHistory();
    const crashEvent = history.find((e) => e.eventName === 'map_render_crash');
    expect(crashEvent).toBeDefined();
    expect(crashEvent?.params?.errorMessage).toContain('Corrupted map projection');

    // Click "Reiniciar Nivel" reset button
    const resetBtn = screen.getByRole('button', { name: /Reiniciar Nivel/i });
    fireEvent.click(resetBtn);
    expect(onResetSpy).toHaveBeenCalledTimes(1);
  });
});
