import { describe, expect, it } from "vitest";
import type { Property } from "@/features/properties/schemas/property";
import { filterProperties, getPageWindow, paginate, sortProperties } from "@/features/properties/utils/filter-properties";

const emptyFacts = { landM2: null, builtM2: null, hectares: null, bedrooms: null, bathrooms: null, parking: null, floors: null, commonExpenses: null };

function make(overrides: Partial<Property> & { id: string }): Property {
  return {
    slug: `p-${overrides.id}`,
    title: "t",
    description: [],
    summary: "",
    operation: { slug: "venta", label: "Venta" },
    type: { slug: "casa", label: "Casa" },
    currency: "CLP",
    price: 100,
    highlighted: false,
    status: "activa",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
    location: { publicName: "x", city: { slug: "quinchao", label: "Quinchao" }, region: "Los Lagos", lat: 0, lng: 0 },
    facts: { ...emptyFacts, bedrooms: 2 },
    features: [],
    attributes: [],
    reference: null,
    images: [],
    ...overrides,
  };
}

const base = { orden: "recientes", vista: "grilla", pagina: 1, por: 6 } as const;

const items = [
  make({ id: "1", price: 30_000_000, createdAt: "2026-03-01T00:00:00.000Z" }),
  make({ id: "2", price: 200_000_000, type: { slug: "terreno", label: "Terreno" }, facts: emptyFacts, createdAt: "2026-05-01T00:00:00.000Z" }),
  make({
    id: "3",
    price: 90_000_000,
    location: { publicName: "y", city: { slug: "coronel", label: "Coronel" }, region: "Biobío", lat: 0, lng: 0 },
    facts: { ...emptyFacts, bedrooms: 4 },
    createdAt: "2026-04-01T00:00:00.000Z",
  }),
];

describe("filterProperties", () => {
  it("sin filtros devuelve todo", () => {
    expect(filterProperties(items, { ...base })).toHaveLength(3);
  });
  it("filtra por rango en UF convirtiendo las propiedades en pesos", () => {
    // Con UF a 1.000 pesos, un rango de 150.000 a 250.000 UF equivale a 150 a 250 millones de pesos.
    expect(filterProperties(items, { ...base, moneda: "uf", min: 150_000, max: 250_000 }, 1_000).map((i) => i.id)).toEqual(["2"]);
  });

  it("combina tipo, ciudad y precio maximo", () => {
    expect(filterProperties(items, { ...base, tipo: "casa", max: 100_000_000 }).map((i) => i.id)).toEqual(["1", "3"]);
    expect(filterProperties(items, { ...base, ciudad: "coronel" }).map((i) => i.id)).toEqual(["3"]);
  });
  it("dormitorios minimos excluye registros sin dato", () => {
    expect(filterProperties(items, { ...base, dorm: 3 }).map((i) => i.id)).toEqual(["3"]);
  });
  it("exige los minimos avanzados y todas las caracteristicas elegidas", () => {
    const rich = make({ id: "9", facts: { ...emptyFacts, bathrooms: 2, parking: 1, builtM2: 120, landM2: 800 }, features: ["Calefacción (pellet)", "Agua"] });
    const list = [...items, rich];
    const ids = (filters: Partial<Parameters<typeof filterProperties>[1]>) => filterProperties(list, { ...base, ...filters }).map((item) => item.id);
    expect(ids({ banos: 2, estac: 1 })).toEqual(["9"]);
    expect(ids({ m2c: 100, m2t: 500 })).toEqual(["9"]);
    expect(ids({ m2t: 1000 })).toEqual([]);
    expect(ids({ car: ["calefaccion", "agua"] })).toEqual(["9"]);
    expect(ids({ car: ["agua", "closets"] })).toEqual([]);
  });
  it("devuelve vacio cuando nada coincide", () => {
    expect(filterProperties(items, { ...base, tipo: "casa", ciudad: "coronel", max: 50_000_000 })).toEqual([]);
  });
});

describe("sortProperties", () => {
  it("ordena por precio y por fecha sin mutar el original", () => {
    expect(sortProperties(items, "precio-asc").map((i) => i.id)).toEqual(["1", "3", "2"]);
    expect(sortProperties(items, "precio-desc").map((i) => i.id)).toEqual(["2", "3", "1"]);
    expect(sortProperties(items, "recientes").map((i) => i.id)).toEqual(["2", "3", "1"]);
    expect(items.map((i) => i.id)).toEqual(["1", "2", "3"]);
  });
});

describe("paginate", () => {
  const list = Array.from({ length: 13 }, (_, i) => i);
  it("corta por pagina", () => {
    const page = paginate(list, 2, 6);
    expect(page.items).toEqual([6, 7, 8, 9, 10, 11]);
    expect(page.totalPages).toBe(3);
  });
  it("limita paginas fuera de rango y soporta lista vacia", () => {
    expect(paginate(list, 99, 6).page).toBe(3);
    expect(paginate([], 1, 6)).toEqual({ items: [], total: 0, page: 1, totalPages: 1 });
  });
});

describe("getPageWindow", () => {
  it("muestra todas las paginas cuando son pocas", () => {
    expect(getPageWindow(1, 2)).toEqual([1, 2]);
    expect(getPageWindow(3, 6)).toEqual([1, 2, 3, 4, 5, 6]);
  });
  it("agrega puntos suspensivos y salta de numero segun donde este la pagina actual", () => {
    expect(getPageWindow(1, 7)).toEqual([1, 2, 3, 4, "ellipsis", 7]);
    expect(getPageWindow(5, 7)).toEqual([1, "ellipsis", 4, 5, 6, 7]);
    expect(getPageWindow(1, 20)).toEqual([1, 2, 3, 4, "ellipsis", 20]);
    expect(getPageWindow(3, 20)).toEqual([1, 2, 3, 4, "ellipsis", 20]);
    expect(getPageWindow(4, 20)).toEqual([1, "ellipsis", 3, 4, 5, "ellipsis", 20]);
    expect(getPageWindow(10, 20)).toEqual([1, "ellipsis", 9, 10, 11, "ellipsis", 20]);
    expect(getPageWindow(18, 20)).toEqual([1, "ellipsis", 17, 18, 19, 20]);
    expect(getPageWindow(20, 20)).toEqual([1, "ellipsis", 17, 18, 19, 20]);
  });
  it("nunca supera 7 botones, ni con cien paginas", () => {
    for (let page = 1; page <= 100; page += 1) expect(getPageWindow(page, 100).length).toBeLessThanOrEqual(7);
  });
});
