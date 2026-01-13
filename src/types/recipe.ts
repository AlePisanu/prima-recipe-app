export interface RecipePartial {
  id: string;
  title: string;
  image: string;
}

export interface RecipePartialHistory extends RecipePartial {
  url: string;
}

export interface Recipe extends RecipePartial {
  category: string;
  area: string;
  youtubeUrl?: string;
  sourceUrl?: string;
}
