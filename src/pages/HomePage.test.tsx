import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import type { Recipe } from "../data/types";
import { HomePage } from "./HomePage";

vi.mock("@mantine/core", async () => {
  const actual = await vi.importActual("@mantine/core");
  return {
    ...(actual as any),
    Input: (props: any) => <input {...props} data-testid="mantine-input" />,
  };
});

vi.mock("../components/IngredientFilter", () => ({
  IngredientFilter: ({
    selected,
    onToggle,
    onReset,
  }: {
    selected: string[];
    onToggle: (v: string) => void;
    onReset: () => void;
  }) => {
    return (
      <div data-testid="mock-ingredient-filter">
        <div data-testid="selected-count">{selected.length}</div>
        <button data-testid="reset-btn" onClick={onReset}>
          Сбросить
        </button>
        <button
          data-testid="toggle-chicken"
          onClick={() => onToggle("курица")}
        >
          курица
        </button>
        <button
          data-testid="toggle-rice"
          onClick={() => onToggle("рис")}
        >
          рис
        </button>
      </div>
    );
  },
}));

vi.mock("../components/RecipeList", () => ({
  RecipeList: ({ recipes }: { recipes: Recipe[] }) => {
    return (
      <div data-testid="mock-recipe-list">
        {recipes.map((r: Recipe) => (
          <div key={r.id} data-testid="recipe-card">
            {r.title}
          </div>
        ))}
      </div>
    );
  },
}));

describe("HomePage", () => {
  it("shows all recipes when no filters are applied", () => {
    const recipes: Recipe[] = [
      {
        id: "r1",
        title: "Плов",
        baseServings: 4,
        ingredients: [
          { id: "r1-i1", name: "рис", amount: 400, unit: "г" },
          { id: "r1-i2", name: "курица", amount: 600, unit: "г" },
        ],
        steps: ["Шаг 1"],
        ownerId: "test",
        createdAt: "2026-01-01T00:00:00Z",
      },
      {
        id: "r2",
        title: "Куриный суп",
        baseServings: 4,
        ingredients: [
          { id: "r2-i1", name: "курица", amount: 500, unit: "г" },
          { id: "r2-i2", name: "картофель", amount: 3, unit: "шт" },
        ],
        steps: ["Шаг 1"],
        ownerId: "test",
        createdAt: "2026-01-01T00:00:00Z",
      },
      {
        id: "r3",
        title: "Брауни",
        baseServings: 6,
        ingredients: [
          { id: "r3-i1", name: "шоколад", amount: 200, unit: "г" },
        ],
        steps: ["Шаг 1"],
        ownerId: "test",
        createdAt: "2026-01-01T00:00:00Z",
      },
    ];

    render(<HomePage recipes={recipes} />);

    const cards = screen.getAllByTestId("recipe-card");
    expect(cards).toHaveLength(3);
  });

  it("filters recipes when ingredient is selected", () => {
    const recipes: Recipe[] = [
      {
        id: "r1",
        title: "Плов",
        baseServings: 4,
        ingredients: [
          { id: "r1-i1", name: "рис", amount: 400, unit: "г" },
          { id: "r1-i2", name: "курица", amount: 600, unit: "г" },
        ],
        steps: ["Шаг 1"],
        ownerId: "test",
        createdAt: "2026-01-01T00:00:00Z",
      },
      {
        id: "r2",
        title: "Куриный суп",
        baseServings: 4,
        ingredients: [
          { id: "r2-i1", name: "курица", amount: 500, unit: "г" },
          { id: "r2-i2", name: "картофель", amount: 3, unit: "шт" },
        ],
        steps: ["Шаг 1"],
        ownerId: "test",
        createdAt: "2026-01-01T00:00:00Z",
      },
      {
        id: "r3",
        title: "Брауни",
        baseServings: 6,
        ingredients: [
          { id: "r3-i1", name: "шоколад", amount: 200, unit: "г" },
        ],
        steps: ["Шаг 1"],
        ownerId: "test",
        createdAt: "2026-01-01T00:00:00Z",
      },
    ];

    render(<HomePage recipes={recipes} />);

    let cards = screen.getAllByTestId("recipe-card");
    expect(cards).toHaveLength(3);

    fireEvent.click(screen.getByTestId("toggle-chicken"));

    cards = screen.getAllByTestId("recipe-card");
    expect(cards).toHaveLength(2);
    const titles = cards.map((c) => c.textContent);
    expect(titles).toContain("Плов");
    expect(titles).toContain("Куриный суп");
  });

  it("filters by AND logic: chicken AND rice", () => {
    const recipes: Recipe[] = [
      {
        id: "r1",
        title: "Плов",
        baseServings: 4,
        ingredients: [
          { id: "r1-i1", name: "рис", amount: 400, unit: "г" },
          { id: "r1-i2", name: "курица", amount: 600, unit: "г" },
        ],
        steps: ["Шаг 1"],
        ownerId: "test",
        createdAt: "2026-01-01T00:00:00Z",
      },
      {
        id: "r2",
        title: "Куриный суп",
        baseServings: 4,
        ingredients: [
          { id: "r2-i1", name: "курица", amount: 500, unit: "г" },
          { id: "r2-i2", name: "рис", amount: 100, unit: "г" },
        ],
        steps: ["Шаг 1"],
        ownerId: "test",
        createdAt: "2026-01-01T00:00:00Z",
      },
      {
        id: "r3",
        title: "Брауни",
        baseServings: 6,
        ingredients: [
          { id: "r3-i1", name: "шоколад", amount: 200, unit: "г" },
        ],
        steps: ["Шаг 1"],
        ownerId: "test",
        createdAt: "2026-01-01T00:00:00Z",
      },
    ];

    render(<HomePage recipes={recipes} />);

    fireEvent.click(screen.getByTestId("toggle-chicken"));
    fireEvent.click(screen.getByTestId("toggle-rice"));

    const cards = screen.getAllByTestId("recipe-card");
    expect(cards).toHaveLength(2);
  });

  it("resets ingredient filter", () => {
    const recipes: Recipe[] = [
      {
        id: "r1",
        title: "Плов",
        baseServings: 4,
        ingredients: [
          { id: "r1-i1", name: "рис", amount: 400, unit: "г" },
          { id: "r1-i2", name: "курица", amount: 600, unit: "г" },
        ],
        steps: ["Шаг 1"],
        ownerId: "test",
        createdAt: "2026-01-01T00:00:00Z",
      },
      {
        id: "r2",
        title: "Брауни",
        baseServings: 6,
        ingredients: [
          { id: "r2-i1", name: "шоколад", amount: 200, unit: "г" },
        ],
        steps: ["Шаг 1"],
        ownerId: "test",
        createdAt: "2026-01-01T00:00:00Z",
      },
    ];

    render(<HomePage recipes={recipes} />);

    fireEvent.click(screen.getByTestId("toggle-chicken"));
    let cards = screen.getAllByTestId("recipe-card");
    expect(cards).toHaveLength(1);

    fireEvent.click(screen.getByTestId("reset-btn"));
    cards = screen.getAllByTestId("recipe-card");
    expect(cards).toHaveLength(2);
  });

  it("searches by recipe title", () => {
    const recipes: Recipe[] = [
      {
        id: "r1",
        title: "Овсянка с яблоком",
        baseServings: 2,
        ingredients: [],
        steps: ["Шаг 1"],
        ownerId: "test",
        createdAt: "2026-01-01T00:00:00Z",
      },
      {
        id: "r2",
        title: "Плов",
        baseServings: 4,
        ingredients: [],
        steps: ["Шаг 1"],
        ownerId: "test",
        createdAt: "2026-01-01T00:00:00Z",
      },
      {
        id: "r3",
        title: "Брауни",
        baseServings: 6,
        ingredients: [],
        steps: ["Шаг 1"],
        ownerId: "test",
        createdAt: "2026-01-01T00:00:00Z",
      },
    ];

    render(<HomePage recipes={recipes} />);

    const inputs = screen.getAllByRole("textbox");
    fireEvent.change(inputs[0], { target: { value: "овсянка" } });

    const cards = screen.getAllByTestId("recipe-card");
    expect(cards).toHaveLength(1);
  });
});
