import { placeholderImage } from "../constants/placeholders";
import { BASE_URL } from "../constants/constants";
import type { MealDBResponse, ApiArea, ApiIngredient, ApiMeal } from "../types/api";
import type { Recipe, RecipePartial } from "../types/recipe";


async function fetchFromApi<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`);
  if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
  return response.json();
}

const mapMealToRecipe = (meal: ApiMeal): RecipePartial => {
  return {
    id: meal.idMeal,
    title: meal.strMeal,
    image: meal.strMealThumb || placeholderImage,
  };
}

export const api = {
  getAreas: async (): Promise<string[]> => {
    const data = await fetchFromApi<MealDBResponse<ApiArea>>(
      "/list.php?a=list"
    );
    return data.meals?.map((m) => m.strArea) || [];
  },

  getIngredients: async (): Promise<string[]> => {
    const data = await fetchFromApi<MealDBResponse<ApiIngredient>>(
      "/list.php?i=list"
    );
    return data.meals?.map((m) => m.strIngredient) || [];
  },

  filterByIngredient: async (ingredient: string): Promise<RecipePartial[]> => {
    const data = await fetchFromApi<MealDBResponse<ApiMeal>>(
      `/filter.php?i=${ingredient}`
    );

    return data.meals?.map((m) => (mapMealToRecipe(m))) || [];
  },

  filterByArea: async (area: string): Promise<RecipePartial[]> => {
    const data = await fetchFromApi<MealDBResponse<ApiMeal>>(
      `/filter.php?a=${area}`
    );

    return data.meals?.map((m) => (mapMealToRecipe(m))) || [];
  },

  filterByCategory: async (category: string): Promise<RecipePartial[]> => {
    const data = await fetchFromApi<MealDBResponse<ApiMeal>>(
      `/filter.php?c=${category}`
    );

    return data.meals?.map((m) => (mapMealToRecipe(m))) || [];
  },

  getMealDetails: async (id: string): Promise<Recipe | null> => {
    const data = await fetchFromApi<MealDBResponse<ApiMeal>>(
      `/lookup.php?i=${id}`
    );
    return data.meals ?
      {
        id: data.meals[0].idMeal,
        title: data.meals[0].strMeal,
        image: data.meals[0].strMealThumb ? `${data.meals[0].strMealThumb}/medium` : placeholderImage,
        area: data.meals[0].strArea || "Unknown",
        category: data.meals[0].strCategory || "Unknown",
        youtubeUrl: data.meals[0].strYoutube || "",
        sourceUrl: data.meals[0].strSource || "",
      }
      : null;
  },
};
