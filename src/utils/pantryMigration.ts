import type { UserGameState } from '../types/nutrition';

const LEGACY_KOA_ID = 'koa_ceremonial';
const KOA_ID = 'koa_silvestre';

type PantryState = Pick<UserGameState, 'pantryStock' | 'unlockedIngredients'>;

/** Daily prizes were once saved under an id that no food has. Hands them over to the real one. */
export const recoverKoaPrizes = <T extends PantryState>(state: T): T => {
  if (!state.pantryStock || !(LEGACY_KOA_ID in state.pantryStock)) return state;

  const { [LEGACY_KOA_ID]: owedGrams = 0, ...pantryStock } = state.pantryStock;
  if (owedGrams <= 0) return { ...state, pantryStock };

  return {
    ...state,
    pantryStock: { ...pantryStock, [KOA_ID]: (pantryStock[KOA_ID] ?? 0) + owedGrams },
    unlockedIngredients: Array.from(new Set([...(state.unlockedIngredients ?? []), KOA_ID])),
  };
};
