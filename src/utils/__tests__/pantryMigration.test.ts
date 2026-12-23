import { describe, expect, it } from 'vitest';
import { recoverKoaPrizes } from '../pantryMigration';

describe('recoverKoaPrizes', () => {
  it('moves lost prizes to the real koa, once', () => {
    const fixed = recoverKoaPrizes({
      pantryStock: { koa_ceremonial: 200, koa_silvestre: 50, quinua_real: 10 },
      unlockedIngredients: ['quinua_real'],
    });
    expect(fixed.pantryStock).toEqual({ koa_silvestre: 250, quinua_real: 10 });
    expect(fixed.unlockedIngredients).toEqual(['quinua_real', 'koa_silvestre']);
    expect(recoverKoaPrizes(fixed)).toBe(fixed);
  });

  it('leaves other saves untouched', () => {
    const state = { pantryStock: { quinua_real: 10 }, unlockedIngredients: ['quinua_real'] };
    expect(recoverKoaPrizes(state)).toBe(state);
  });
});
