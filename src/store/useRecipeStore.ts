import { create } from "zustand";
import { devtools } from 'zustand/middleware';

interface RecipeState {
  selection: {
    area: string;
    ingredient: string;
  };
  setArea: (area: string) => void;
  setIngredient: (ingredient: string) => void;
  resetSelection: () => void;
}

export const useRecipeStore = create<RecipeState>()(
  devtools(
    (set) => ({
      selection: { area: "", ingredient: "" },

      setArea: (area) =>
        set((state) => ({ selection: { ...state.selection, area } })),

      setIngredient: (ingredient) =>
        set((state) => ({ selection: { ...state.selection, ingredient } })),

      resetSelection: () => set({ selection: { area: "", ingredient: "" } }),
    })
  )
);
