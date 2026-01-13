export interface MealDBResponse<T> {
  meals: T[] | null;
}

export interface ApiArea {
  strArea: string;
}

export interface ApiCategory {
  strCategory: string;
}

export interface ApiIngredient {
  idIngredient: string;
  strIngredient: string;
  strDescription: string;
  strThumb: string;
  strType: string | null;
}

export interface ApiMeal {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strArea?: string;
  strCategory?: string;
  strYoutube?: string;
  strSource?: string;
}
