import { describe, expect, it } from "vitest";
import { normalizeRange, priceRangeLabel, rangeHint } from "@/features/properties/utils/price-range";

describe("price-range", () => {
  it("en pesos no escribe la moneda; en UF si", () => {
    expect(normalizeRange("clp", 50_000_000, 100_000_000)).toEqual({ min: 50_000_000, max: 100_000_000 });
    expect(normalizeRange("uf", undefined, 6_000)).toEqual({ moneda: "uf", max: 6_000 });
  });

  it("intercambia limites invertidos y descarta montos fuera de rango", () => {
    expect(normalizeRange("uf", 9_000, 3_000)).toEqual({ moneda: "uf", min: 3_000, max: 9_000 });
    expect(normalizeRange("clp", 999, 80_000_000)).toEqual({ max: 80_000_000 });
    expect(normalizeRange("uf", 0, undefined)).toEqual({});
  });

  it("avisa mientras se escribe", () => {
    expect(rangeHint("clp", "5000", "")).toMatch(/desde/);
    expect(rangeHint("uf", "9000", "3000")).toMatch(/intercambiamos/);
    expect(rangeHint("clp", "50000000", "90000000")).toBeUndefined();
  });

  it("resume el rango", () => {
    expect(priceRangeLabel({})).toBeUndefined();
    expect(priceRangeLabel({ min: 50_000_000, max: 150_000_000 })).toBe("$50 M - $150 M");
    expect(priceRangeLabel({ moneda: "uf", min: 3_000 })).toMatch(/^Desde UF 3\.?000$/);
  });
});
