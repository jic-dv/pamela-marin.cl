import { describe, expect, it } from "vitest";
import { buildPriceView, priceInClp } from "@/shared/lib/money";
import { pickUfFromSerie } from "@/shared/lib/uf";

const norm = (value: string | null) => value?.replace(/\s/g, " ") ?? null;

describe("buildPriceView", () => {
  it("propiedad en CLP: principal en pesos y equivalente en UF", () => {
    const view = buildPriceView(39_526_350, "CLP", 39_526.35);
    expect(norm(view.primary)).toBe("$39.526.350");
    expect(view.secondary).toContain("UF");
    expect(view.secondary).toContain("1.000,00");
    expect(view.secondaryCurrency).toBe("UF");
  });

  it("propiedad en UF: principal en UF y equivalente en pesos", () => {
    const view = buildPriceView(1000, "UF", 39_526.35);
    expect(view.primary).toContain("UF");
    expect(norm(view.secondary)).toBe("≈ $39.526.350");
    expect(view.secondaryCurrency).toBe("CLP");
  });

  it("sin cotizacion de la UF no inventa equivalentes", () => {
    expect(buildPriceView(100, "CLP", null)).toMatchObject({ secondary: null, secondaryCurrency: null });
    expect(buildPriceView(100, "UF", null).secondary).toBeNull();
  });
});

describe("priceInClp", () => {
  it("convierte UF a pesos solo si hay cotizacion", () => {
    expect(priceInClp(1000, "CLP", null)).toBe(1000);
    expect(priceInClp(2, "UF", 39_526.35)).toBe(79_053);
    expect(priceInClp(2, "UF", null)).toBeNull();
  });
});

describe("pickUfFromSerie", () => {
  const serie = [
    { fecha: "2026-12-05T03:00:00.000Z", valor: 40_100 },
    { fecha: "2026-11-12T03:00:00.000Z", valor: 39_526.35 },
    { fecha: "2026-11-11T03:00:00.000Z", valor: 39_520 },
  ];
  it("elige la de hoy y no las fechas futuras", () => {
    expect(pickUfFromSerie(serie, new Date("2026-11-12T15:00:00.000Z"))?.valor).toBe(39_526.35);
  });
  it("si todas son futuras usa la mas cercana", () => {
    expect(pickUfFromSerie(serie, new Date("2026-01-01T00:00:00.000Z"))?.valor).toBe(39_520);
  });
  it("serie vacia devuelve null", () => {
    expect(pickUfFromSerie([], new Date())).toBeNull();
  });
});
