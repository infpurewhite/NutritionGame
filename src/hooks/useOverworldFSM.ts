/**
 * Overworld Finite State Machine (FSM)
 * Deterministic state reducer governing map exploration, interactive node inspection,
 * pedagogical minigames, harvest rewards, and culinary synthesis transitions.
 */

import { useReducer, useCallback } from 'react';
import { VerticalNodeDef } from '../data/altitudinalSectorsData';
import { ExplorationSector, SectorProduct } from '../data/bolivianExplorationData';
import { AndeanIngredient, AndeanRecipe } from '../types/nutrition';
import { PedagogicalChallenge } from '../types/gameCatalog';

export type OverworldMode =
  | 'MAP_EXPLORE'
  | 'NODE_INSPECT'
  | 'MINIGAME_ACTIVE'
  | 'HARVEST_REWARD'
  | 'CODEX_INSPECT';

export interface InspectedNodePayload {
  nodeDef: VerticalNodeDef;
  sectorData: ExplorationSector;
  product: SectorProduct;
  challenge?: PedagogicalChallenge;
}

export interface HarvestRewardPayload {
  ingredientId: string;
  ingredientName: string;
  gramsAwarded: number;
  xpAwarded: number;
  recipeReward: AndeanRecipe | null;
  nodeSectorId: string;
}

export interface OverworldFSMState {
  mode: OverworldMode;
  worldIndex: number;
  inspectedNode: InspectedNodePayload | null;
  activeChallenge: PedagogicalChallenge | null;
  harvestReward: HarvestRewardPayload | null;
  codexIngredient: AndeanIngredient | null;
  previousMode: OverworldMode;
}

export type OverworldFSMAction =
  | { type: 'SET_WORLD'; worldIndex: number }
  | { type: 'SELECT_NODE'; payload: InspectedNodePayload }
  | { type: 'START_MINIGAME'; challenge: PedagogicalChallenge }
  | { type: 'FINISH_MINIGAME_SUCCESS'; reward: HarvestRewardPayload }
  | { type: 'CANCEL_MINIGAME' }
  | { type: 'CLOSE_MODAL' }
  | { type: 'INSPECT_CODEX'; ingredient: AndeanIngredient }
  | { type: 'CLOSE_CODEX' }
  | { type: 'RETURN_TO_MAP' };

const initialFSMState: OverworldFSMState = {
  mode: 'MAP_EXPLORE',
  worldIndex: 0,
  inspectedNode: null,
  activeChallenge: null,
  harvestReward: null,
  codexIngredient: null,
  previousMode: 'MAP_EXPLORE',
};

function overworldFSMReducer(
  state: OverworldFSMState,
  action: OverworldFSMAction
): OverworldFSMState {
  switch (action.type) {
    case 'SET_WORLD':
      return {
        ...state,
        worldIndex: action.worldIndex,
        mode: 'MAP_EXPLORE',
        inspectedNode: null,
      };

    case 'SELECT_NODE':
      return {
        ...state,
        previousMode: state.mode,
        mode: 'NODE_INSPECT',
        inspectedNode: action.payload,
        activeChallenge: action.payload.challenge || null,
        harvestReward: null,
      };

    case 'START_MINIGAME':
      return {
        ...state,
        previousMode: state.mode,
        mode: 'MINIGAME_ACTIVE',
        activeChallenge: action.challenge,
      };

    case 'FINISH_MINIGAME_SUCCESS':
      return {
        ...state,
        previousMode: state.mode,
        mode: 'HARVEST_REWARD',
        harvestReward: action.reward,
      };

    case 'CANCEL_MINIGAME':
      return {
        ...state,
        mode: state.inspectedNode ? 'NODE_INSPECT' : 'MAP_EXPLORE',
      };

    case 'CLOSE_MODAL':
    case 'RETURN_TO_MAP':
      return {
        ...state,
        mode: 'MAP_EXPLORE',
        inspectedNode: null,
        activeChallenge: null,
        harvestReward: null,
        codexIngredient: null,
      };

    case 'INSPECT_CODEX':
      return {
        ...state,
        previousMode: state.mode,
        mode: 'CODEX_INSPECT',
        codexIngredient: action.ingredient,
      };

    case 'CLOSE_CODEX':
      return {
        ...state,
        mode: state.inspectedNode ? 'NODE_INSPECT' : 'MAP_EXPLORE',
        codexIngredient: null,
      };

    default:
      return state;
  }
}

export function useOverworldFSM(initialWorldIndex = 0) {
  const [state, dispatch] = useReducer(overworldFSMReducer, {
    ...initialFSMState,
    worldIndex: initialWorldIndex,
  });

  const setWorld = useCallback((worldIndex: number) => {
    dispatch({ type: 'SET_WORLD', worldIndex });
  }, []);

  const selectNode = useCallback((payload: InspectedNodePayload) => {
    dispatch({ type: 'SELECT_NODE', payload });
  }, []);

  const startMinigame = useCallback((challenge: PedagogicalChallenge) => {
    dispatch({ type: 'START_MINIGAME', challenge });
  }, []);

  const finishMinigame = useCallback((reward: HarvestRewardPayload) => {
    dispatch({ type: 'FINISH_MINIGAME_SUCCESS', reward });
  }, []);

  const cancelMinigame = useCallback(() => {
    dispatch({ type: 'CANCEL_MINIGAME' });
  }, []);

  const inspectCodex = useCallback((ingredient: AndeanIngredient) => {
    dispatch({ type: 'INSPECT_CODEX', ingredient });
  }, []);

  const closeCodex = useCallback(() => {
    dispatch({ type: 'CLOSE_CODEX' });
  }, []);

  const closeModal = useCallback(() => {
    dispatch({ type: 'CLOSE_MODAL' });
  }, []);

  return {
    state,
    setWorld,
    selectNode,
    startMinigame,
    finishMinigame,
    cancelMinigame,
    inspectCodex,
    closeCodex,
    closeModal,
  };
}
