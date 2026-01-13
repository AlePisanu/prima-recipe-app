import type { RecipePartialHistory } from "./recipe";

export type FeedbackStatus = "like" | "dislike";

export type RecommendationInputs = {
  area: string;
  ingredient: string;
};

export type HistoryEntry = {
  recipe: RecipePartialHistory;
  feedback: FeedbackStatus;
  inputs: RecommendationInputs;
};

export type HistoryItem = HistoryEntry & {
  timestamp: number;
};
