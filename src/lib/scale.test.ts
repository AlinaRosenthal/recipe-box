import { describe, expect, it } from "vitest";
import {
  roundAmount,
  scaleAmount,
  formatAmount,
  servingsCoefficient,
  MIN_SERVINGS,
  MAX_SERVINGS,
} from "./scale";

describe("roundAmount", () => {
  it("rounds values >= 10 to whole numbers", () => {
    expect(roundAmount(600)).toBe(600);
    expect(roundAmount(400)).toBe(400);
  });

  it("rounds values between 1 and 10 to 0.5 steps", () => {
    expect(roundAmount(2)).toBe(2);
    expect(roundAmount(3)).toBe(3);
    expect(roundAmount(2.5)).toBe(2.5);
  });

  it("rounds values below 1 to 0.25 steps", () => {
    expect(roundAmount(0.5)).toBe(0.5);
    expect(roundAmount(0.25)).toBe(0.25);
    expect(roundAmount(0.1)).toBe(0.25);
  });

  it("returns 0.25 as minimum for positive values", () => {
    expect(roundAmount(0.01)).toBe(0.25);
  });

  it("returns 0 for non-positive values", () => {
    expect(roundAmount(-5)).toBe(0);
    expect(roundAmount(0)).toBe(0);
  });
});

describe("scaleAmount", () => {
  it("returns null for null amounts (by taste)", () => {
    expect(scaleAmount(null, 2)).toBeNull();
    expect(scaleAmount(null, 1.5)).toBeNull();
  });

  it("scales numeric amounts correctly", () => {
    expect(scaleAmount(400, 1.5)).toBe(600);
    expect(scaleAmount(600, 1.5)).toBe(900);
    expect(scaleAmount(200, 0.8333333333333334)).toBe(167);
    expect(scaleAmount(3, 0.8333333333333334)).toBe(2.5);
  });
});

describe("formatAmount", () => {
  it("returns 'по вкусу' for null", () => {
    expect(formatAmount(null)).toBe("по вкусу");
  });

  it("formats numbers with comma decimal separator", () => {
    expect(formatAmount(2.5)).toBe("2,5");
    expect(formatAmount(166.67)).toBe("166,67");
    expect(formatAmount(600)).toBe("600");
  });

  it("truncates to 2 decimal places", () => {
    expect(formatAmount(166.666)).toBe("166,67");
  });
});

describe("servingsCoefficient", () => {
  it("calculates correct coefficient", () => {
    expect(servingsCoefficient(6, 4)).toBe(1.5);
    expect(servingsCoefficient(5, 6)).toBeCloseTo(0.833333, 3);
    expect(servingsCoefficient(1, 4)).toBe(0.25);
  });

  it("returns 1 when baseServings is 0 (safety)", () => {
    expect(servingsCoefficient(4, 0)).toBe(1);
  });
});

describe("constants", () => {
  it("exports MIN_SERVINGS and MAX_SERVINGS", () => {
    expect(MIN_SERVINGS).toBe(1);
    expect(MAX_SERVINGS).toBe(20);
  });
});
