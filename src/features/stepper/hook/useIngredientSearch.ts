import { useState, useEffect, useMemo } from "react";
import { api } from "../../../services/api";
import { useRecipeStore } from "../../../store/useRecipeStore";
import { getErrorMessage } from "../../../lib/utils";

export function filterListWithLimit(
  ingredients: string[],
  term: string,
  limit = 10
): string[] {
  const lowerTerm = term.toLowerCase();

  return ingredients
    .filter((ingredient) => ingredient.toLowerCase().includes(lowerTerm))
    .slice(0, limit);
}

export const useIngredientSearch = (initialValue: string) => {
  const [searchTerm, setSearchTerm] = useState(initialValue);
  const [allIngredients, setAllIngredients] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const setIngredient = useRecipeStore((state) => state.setIngredient);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const list = await api.getIngredients();
        setAllIngredients(list);
      } catch (err) {
        console.error(getErrorMessage(err));
        setError("Can't load ingredients");
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const filteredIngredients = useMemo(() => {
    return filterListWithLimit(allIngredients, searchTerm);
  }, [searchTerm, allIngredients]);

  useEffect(() => {
    setIngredient(searchTerm);
  }, [searchTerm, setIngredient]);

  return {
    searchTerm,
    setSearchTerm,
    filteredIngredients,
    isLoading,
    error,
  };
};
