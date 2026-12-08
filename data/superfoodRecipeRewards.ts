import { AndeanRecipe } from '../types/nutrition';
import { BOLIVIAN_INTERACTIVE_RECIPES } from './defaultRecipes';
import { BOLIVIAN_COLLABORATIVE_RECIPES } from './collaborativeRecipesData';

export interface WorldRewardRecipe {
  superfoodId: string;
  recipeId: string;
  recipeTitle: string;
  recipe: AndeanRecipe;
}

/**
 * Finds or maps the optimal rewarded recipe associated with an explored superfood.
 */
export function getRecipeRewardForSuperfood(superfoodId: string): WorldRewardRecipe | null {
  const allRecipes: AndeanRecipe[] = [
    ...BOLIVIAN_INTERACTIVE_RECIPES,
    ...BOLIVIAN_COLLABORATIVE_RECIPES,
  ];

  // Try finding a recipe that requires this superfood
  const matchingRecipe = allRecipes.find((r) =>
    r.requiredIngredients.some((req) => req.ingredientId === superfoodId)
  );

  if (matchingRecipe) {
    return {
      superfoodId,
      recipeId: matchingRecipe.id,
      recipeTitle: matchingRecipe.title,
      recipe: matchingRecipe,
    };
  }

  // Fallback to the first interactive recipe
  const fallback = allRecipes[0];
  if (!fallback) return null;

  return {
    superfoodId,
    recipeId: fallback.id,
    recipeTitle: fallback.title,
    recipe: fallback,
  };
}
