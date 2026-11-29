import { describe, expect, it } from "vitest";
import { propertiesResponseSchema } from "@/features/properties/schemas/property-record";
import { toProperty } from "@/features/properties/utils/to-property";
import { buildPropertyDescription, buildPropertyTitle } from "@/features/properties/utils/seo";
import { COLLECTIONS, MIN_LISTINGS, summarize } from "@/features/seo/collections";
// Catalogo real por ruta relativa: el alias "@/data/properties" apunta en las pruebas al de ejemplo.
import { catalog } from "../../data/properties/index";

const properties = propertiesResponseSchema.parse(catalog).data.map(toProperty);
const indexable = properties.filter((property) => !property.duplicateOf);
const unique = (values: string[]) => new Set(values).size === values.length;

describe("SEO de las fichas reales", () => {
  it("titulos unicos de hasta 60 caracteres y descripciones unicas de hasta 160", () => {
    const titles = indexable.map(buildPropertyTitle);
    const descriptions = indexable.map(buildPropertyDescription);
    for (const title of titles) expect(title.length, title).toBeLessThanOrEqual(60);
    for (const description of descriptions) expect(description.length, description).toBeLessThanOrEqual(160);
    expect(unique(titles)).toBe(true);
    expect(unique(descriptions)).toBe(true);
  });

  it("nombra Chiloe en las fichas de la isla", () => {
    const quemchi = indexable.find((property) => property.id === "126452352");
    expect(quemchi && buildPropertyTitle(quemchi)).toContain("Chiloé");
    expect(quemchi && buildPropertyDescription(quemchi)).toContain("Chiloé");
  });

  it("no repite el lugar cuando comuna y region coinciden", () => {
    for (const description of indexable.map(buildPropertyDescription)) expect(description).not.toMatch(/en ([^,:]+), \1:/);
  });

  it("cada duplicado apunta a una ficha principal que existe", () => {
    for (const property of properties.filter((item) => item.duplicateOf)) {
      expect(indexable.some((item) => item.id === property.duplicateOf)).toBe(true);
    }
  });
});

describe("paginas de busqueda", () => {
  it("tienen titulo de 50 a 60 caracteres, descripcion de 140 a 160 y textos propios", () => {
    for (const collection of COLLECTIONS) {
      expect(collection.title.length, collection.title).toBeGreaterThanOrEqual(50);
      expect(collection.title.length, collection.title).toBeLessThanOrEqual(60);
      expect(collection.description.length, collection.description).toBeGreaterThanOrEqual(140);
      expect(collection.description.length, collection.description).toBeLessThanOrEqual(160);
    }
    expect(unique(COLLECTIONS.map((collection) => collection.slug))).toBe(true);
    expect(unique(COLLECTIONS.map((collection) => collection.title))).toBe(true);
    expect(unique(COLLECTIONS.flatMap((collection) => collection.intro))).toBe(true);
  });

  it("todas tienen fichas reales suficientes y ninguna repite exactamente el listado de otra", () => {
    const sets = COLLECTIONS.map((collection) => indexable.filter(collection.matches));
    sets.forEach((items, index) => expect(items.length, COLLECTIONS[index]?.slug).toBeGreaterThanOrEqual(MIN_LISTINGS));
    expect(unique(sets.map((items) => items.map((item) => item.id).sort().join()))).toBe(true);
  });

  it("el resumen se calcula desde las fichas", () => {
    const parcels = indexable.filter((property) => property.type.slug === "parcela");
    expect(summarize(parcels)).toContain(`${parcels.length} publicaciones`);
    expect(summarize(parcels)).toContain("precios en pesos desde");
  });
});
