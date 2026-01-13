import { useState, useEffect, useCallback } from "react";
import { api } from "../../../services/api";
import type { Recipe, RecipePartial } from "../../../types/recipe";
import { getErrorMessage } from "../../../lib/utils";

interface RecommendationState {
  mealsList: RecipePartial[];
  currentMeal: Recipe | null;
  isLoading: boolean;
  isPerfectMatch: boolean;
  error: string | null;
}

export function findPerfectMatches(
  ingredientMeals: RecipePartial[],
  areaMeals: RecipePartial[]
) {
  return ingredientMeals.filter((ingredientMeal) =>
    areaMeals.some((areaMeal) => areaMeal.id === ingredientMeal.id)
  );
}

export function randomItemFromArray<T>(items: T[]): T {
  const randomIndex = Math.floor(Math.random() * items.length);
  return items[randomIndex];
}

export function excludeCurrentMeal(
  meals: RecipePartial[],
  currentMealId?: string
): RecipePartial[] {
  return meals.filter((meal) => meal.id !== currentMealId);
}

export function selectFinalList(
  perfectMatches: RecipePartial[],
  ingredientMeals: RecipePartial[]
): { list: RecipePartial[]; isPerfectMatch: boolean } {
  if (perfectMatches.length > 0) {
    return { list: perfectMatches, isPerfectMatch: true };
  }
  return { list: ingredientMeals, isPerfectMatch: false };
}

export const useRecommendation = (area: string, ingredient: string) => {
  const [state, setState] = useState<RecommendationState>({
    mealsList: [],
    currentMeal: null,
    isLoading: true,
    isPerfectMatch: false,
    error: null,
  });

  const fetchRecipes = useCallback(async () => {
    if (!area || !ingredient) {
      setState((prev) => ({ ...prev, isLoading: false }));
      return;
    }

    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const [areaMeals, ingredientMeals] = await Promise.all([
        api.filterByArea(area),
        api.filterByIngredient(ingredient),
      ]);

      const perfectMatches = findPerfectMatches(ingredientMeals, areaMeals);
      const hasPerfectMatches = perfectMatches.length > 0;
      const finalList = selectFinalList(perfectMatches, ingredientMeals);

      if (finalList.list.length === 0) {
        throw new Error("No recipes found for this criteria.");
      }

      const selectedPreview = randomItemFromArray<RecipePartial>(
        finalList.list
      );

      const fullRecipe = await api.getMealDetails(selectedPreview.id);

      if (!fullRecipe) {
        throw new Error("Could not load recipe details.");
      }

      setState({
        mealsList: finalList.list,
        currentMeal: fullRecipe,
        isPerfectMatch: hasPerfectMatches,
        isLoading: false,
        error: null,
      });
    } catch (err) {

      console.error(getErrorMessage(err));

      const message = "Error loading recommendations";

      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: message,
      }));
    }
  }, [area, ingredient]);

  useEffect(() => {
    fetchRecipes();
  }, [fetchRecipes]);

  const nextMatch = useCallback(async () => {
    const availableMeals = excludeCurrentMeal(
      state.mealsList,
      state.currentMeal?.id
    );

    if (availableMeals.length === 0) return;

    const selectedMeal = randomItemFromArray<RecipePartial>(availableMeals);

    setState((prev) => ({ ...prev, isLoading: true }));

    try {
      const fullRecipe = await api.getMealDetails(selectedMeal.id);
      setState((prev) => ({
        ...prev,
        currentMeal: fullRecipe,
        isLoading: false,
        error: null,
      }));
    } catch (err) {
      console.error(getErrorMessage(err));
      const message = "Error loading next recipe";
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: message,
      }));
    }
  }, [state.mealsList, state.currentMeal]);

  return {
    ...state,
    nextMatch,
  };
};
