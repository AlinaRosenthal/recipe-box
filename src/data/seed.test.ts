import { describe, expect, it } from "vitest";
import { createSeedRecipes, isSeedRecipe } from "./seed";
import type { Recipe } from "./types";

describe("createSeedRecipes", () => {
  it("creates exactly 8 recipes", () => {
    const recipes = createSeedRecipes("test-user-1");
    expect(recipes).toHaveLength(8);
  });

  it("assigns correct ownerId to all recipes", () => {
    const recipes = createSeedRecipes("user-abc");
    expect(recipes.every((r) => r.ownerId === "user-abc")).toBe(true);
  });

  it("creates unique ids for all recipes", () => {
    const recipes = createSeedRecipes("user-1");
    const ids = recipes.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("assigns seed-plov as first recipe id", () => {
    const recipes = createSeedRecipes("user-1");
    expect(recipes[0].id).toBe("seed-plov");
  });

  it("assigns correct baseServings to known recipes", () => {
    const recipes = createSeedRecipes("user-1");
    const byId = new Map(recipes.map((r) => [r.id, r]));

    expect(byId.get("seed-plov")?.baseServings).toBe(4);
    expect(byId.get("seed-brownie")?.baseServings).toBe(6);
    expect(byId.get("seed-greek-salad")?.baseServings).toBe(2);
    expect(byId.get("seed-syrniki")?.baseServings).toBe(3);
  });

  it("creates ingredients for each recipe", () => {
    const recipes = createSeedRecipes("user-1");
    for (const recipe of recipes) {
      expect(recipe.ingredients.length).toBeGreaterThan(0);
    }
  });

  it("creates steps for each recipe", () => {
    const recipes = createSeedRecipes("user-1");
    for (const recipe of recipes) {
      expect(recipe.steps.length).toBeGreaterThan(0);
    }
  });

  it("has at least one null amount (by taste) in some recipes", () => {
    const recipes = createSeedRecipes("user-1");
    const hasByTaste = recipes.some((r) =>
      r.ingredients.some((ing) => ing.amount === null),
    );
    expect(hasByTaste).toBe(true);
  });
});

describe("isSeedRecipe", () => {
  it("returns true for seed recipes", () => {
    const seedRecipe: Recipe = {
      id: "seed-plov",
      title: "Плов",
      baseServings: 4,
      ingredients: [],
      steps: [],
      ownerId: "user",
      createdAt: "2026-11-01T00:00:00.000Z",
    };
    expect(isSeedRecipe(seedRecipe)).toBe(true);
  });

  it("returns false for non-seed recipes", () => {
    const userRecipe: Recipe = {
      id: "abc-123",
      title: "Мой рецепт",
      baseServings: 2,
      ingredients: [],
      steps: [],
      ownerId: "user",
      createdAt: "2026-12-01T00:00:00.000Z",
    };
    expect(isSeedRecipe(userRecipe)).toBe(false);
  });
});
