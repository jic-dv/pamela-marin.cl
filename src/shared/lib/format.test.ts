import { describe, expect, it } from "vitest";
import { formatArea, formatPrice, formatPriceCompact, formatShortDate } from "@/shared/lib/format";

const norm = (value: string) => value.replace(/\s/g, " ");

describe("format", () => {
  it("formatea CLP sin decimales", () => {
    expect(norm(formatPrice(30_000_000, "CLP"))).toBe("$30.000.000");
  });
  it("formatea UF con dos decimales", () => {
    expect(formatPrice(1234.5, "UF")).toContain("1.234,50");
  });
  it("compacta montos desde un millon", () => {
    expect(formatPriceCompact(99_990_000, "CLP")).toBe("$100 M");
    expect(formatPriceCompact(540_000_000, "CLP")).toBe("$540 M");
    expect(norm(formatPriceCompact(250_000, "CLP"))).toBe("$250.000");
  });
  it("fecha corta en hora de Chile", () => {
    expect(formatShortDate("2026-10-27T13:20:00.000Z")).toBe("27 oct. 2026");
    // De madrugada en UTC todavia es el dia anterior en Chile.
    expect(formatShortDate("2026-05-01T01:00:00.000Z")).toBe("30 abr. 2026");
  });
  it("formatea superficies en m2 o hectareas", () => {
    expect(norm(formatArea(5000))).toBe("5.000 m²");
    expect(norm(formatArea(124_700))).toBe("12,47 ha");
  });
});
