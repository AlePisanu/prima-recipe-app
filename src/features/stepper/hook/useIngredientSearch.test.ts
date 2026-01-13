import { describe, expect, it } from "vitest";
import { filterListWithLimit } from "./useIngredientSearch";

describe("filterListWithLimit", () => {
  it("filters ingredients based on the search term", () => {
    const ingredients = [
      "Chicken",
      "Chicken Breast",
      "Beef",
      "Pork",
      "Salmon",
      "Tuna",
      "Tofu",
      "Mushroom",
    ];
    const term = "ch";
    const result = filterListWithLimit(ingredients, term);

    expect(result).toEqual(["Chicken", "Chicken Breast"]);
  });

  it("limits the number of results to maxResults", () => {
    const ingredients = [
      "Chicken",
      "Chicken Breast",
      "Chicken Thigh",
      "Beef",
      "Pork",
    ];
    const term = "ch";
    const result = filterListWithLimit(ingredients, term, 2);

    expect(result).toEqual(["Chicken", "Chicken Breast"]);
  });
});
