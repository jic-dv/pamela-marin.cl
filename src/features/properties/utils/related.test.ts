import { describe, expect, it } from "vitest";
import type { Property } from "@/features/properties/schemas/property";
import { rankRelated } from "@/features/properties/utils/related";

const emptyFacts = { landM2: null, builtM2: null, hectares: null, bedrooms: null, bathrooms: null, parking: null, floors: null, commonExpenses: null };

function make(id: string, type: string, region: string, city: string, price: number, currency: "CLP" | "UF" = "CLP"): Property {
  return {
    id,
    slug: `p-${id}`,
    title: "t",
    description: [],
    summary: "",
    operation: { slug: "venta", label: "Venta" },
    type: { slug: type, label: type },
    currency,
    price,
    highlighted: false,
    status: "activa",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
    location: { publicName: "x", city: { slug: city, label: city }, region, lat: 0, lng: 0 },
    facts: emptyFacts,
    features: [],
    attributes: [],
    reference: null,
    images: [],
  };
}

const current = make("1", "casa", "Los Lagos", "frutillar", 150_000_000);
const items = [
  current,
  make("2", "terreno", "Los Lagos", "frutillar", 150_000_000),
  make("3", "casa", "Biobío", "concepcion", 400_000_000),
  make("4", "casa", "Los Lagos", "osorno", 900_000_000),
  make("5", "casa", "Los Lagos", "puerto-montt", 160_000_000),
  make("6", "local-comercial", "Valparaíso", "vina-del-mar", 150_000_000),
];

describe("rankRelated", () => {
  it("excluye la propiedad actual y prioriza tipo, luego region, luego precio cercano", () => {
    expect(rankRelated(items, current, 10).map((p) => p.id)).toEqual(["5", "4", "3", "2", "6"]);
  });

  it("respeta el limite", () => {
    expect(rankRelated(items, current, 2)).toHaveLength(2);
  });

  it("compara precios en UF contra pesos con la cotizacion", () => {
    const inUf = make("7", "casa", "Los Lagos", "osorno", 4_000, "UF");
    const ranked = rankRelated([...items, inUf], current, 3, 40_000);
    expect(ranked.map((p) => p.id)).toEqual(["5", "7", "4"]);
  });
});
