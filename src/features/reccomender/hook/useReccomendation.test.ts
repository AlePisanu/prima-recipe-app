import { describe, it, expect } from "vitest";
import { excludeCurrentMeal, findPerfectMatches, selectFinalList } from "./useReccomendation";
import type { RecipePartial } from "../../../types/recipe";

describe("findPerfectMatches", () => {
  it("returns meals present in both ingredient and area lists", () => {
    const ingredientMeals = [
      { id: "1", title: "A", image: "a.jpg" },
      { id: "2", title: "B", image: "b.jpg" },
    ];

    const areaMeals = [
      { id: "2", title: "B", image: "b.jpg" },
      { id: "3", title: "C", image: "c.jpg" },
    ];

    const result = findPerfectMatches(ingredientMeals, areaMeals);

    expect(result).toEqual([{ id: "2", title: "B", image: "b.jpg" }]);
  });

  it("returns empty array when no matches exist", () => {
    const result = findPerfectMatches(
      [{ id: "1", title: "A", image: "a.jpg" }],
      [{ id: "2", title: "B", image: "b.jpg" }]
    );

    expect(result).toEqual([]);
  });
});

describe("excludeCurrentMeal", () => {
  it("excludes the current meal from the list", () => {
    const meals = [
      { id: "1", title: "A", image: "a.jpg" },
      { id: "2", title: "B", image: "b.jpg" },
    ];
    const currentMealId = "1";

    const result = excludeCurrentMeal(meals, currentMealId);

    expect(result).toEqual([{ id: "2", title: "B", image: "b.jpg" }]);
  });
});


describe("selectFinalList", () => {
  it("returns perfect matches and marks as perfect match when available", () => {
    const perfectMatches = [
      { id: "1", title: "A", image: "a.jpg" }
    ];
    const ingredientMeals = [
      { id: "1", title: "A", image: "a.jpg" },
      { id: "2", title: "B", image: "b.jpg" },
    ];

    const result = selectFinalList(perfectMatches, ingredientMeals);

    expect(result).toEqual({
      list: [{ id: "1", title: "A", image: "a.jpg" }],
      isPerfectMatch: true,
    });
  });

  it("returns ingredient meals as fallback when no perfect matches exist", () => {
    const perfectMatches: RecipePartial[] = [];
    const ingredientMeals: RecipePartial[] = [
      { id: "1", title: "A", image: "a.jpg" },
      { id: "2", title: "B", image: "b.jpg" },
    ];

    const result = selectFinalList(perfectMatches, ingredientMeals);

    expect(result).toEqual({
      list: ingredientMeals,
      isPerfectMatch: false,
    });
  });
});