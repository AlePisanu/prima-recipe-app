export const translations = {
  stepOne: {
    title: "What do you like to cook?",
    subtitle: "Start by selecting a culinary culture.",
    label: "Choose a geographic area",
    next: "Continue",
  },
  stepTwo: {
    title: "What's in your fridge?",
    subtitle: "Type an ingredient (e.g., Chicken, Beef).",
    inputLabel: "Main ingredient",
    inputPlaceholder: "Ex.: Chicken...",
    loading: "Searching...",
    noResults: "No recipes found.",
    back: "Back",
    submit: "Find Recipe"
  },
  recommendation: {
    title: "Your Match!",
    subtitle: (area: string, ing: string) => `Cook ${area} style with ${ing}`,
    shuffle: "Show me another?",
    restart: "Restart recipe selection",
    topMatch: "Top Match",
    recommended: "Recommended",
    categoryPerfect: "Perfect Match",
    categoryRecommended: "Recommended",
    errors: {
      noResults: "No recipes found for these criteria.",
    }
  },
  history: {
    title: "History",
    subtitle: "Your saved recipes and feedback.",
    empty: "You haven't saved any recipes yet.",
    actionNew: "New Recipe",
    badges: {
      like: "Liked",
      dislike: "Disliked"
    }
  },
  errors: {
    loadAreas: "Could not load areas. Please try again.",
  },
  ui: {
    like: "I love it!",
    dislike: "Dislike!",
    selectPlaceholder: "Select an option...",
    viewRecipe: "View Full Recipe",
    loadingSuggestion: "Loading suggestion...",
    loadingState: "Cooking up your idea...",
  }
};