import { readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { propertiesResponseSchema } from "@/features/properties/schemas/property-record";
import { propertySchema } from "@/features/properties/schemas/property";
import { matchesQuery } from "@/features/properties/utils/search-text";
import { toProperty } from "@/features/properties/utils/to-property";
// Ruta relativa a proposito: el alias "@/data/properties" apunta en las pruebas al catalogo de ejemplo.
import { catalog } from "./index";

const properties = propertiesResponseSchema.parse(catalog).data.map(toProperty);

describe("catalogo real", () => {
  it("cada ficha pasa el contrato y produce un modelo publico valido", () => {
    expect(properties.length).toBeGreaterThan(0);
    for (const property of properties) expect(() => propertySchema.parse(property)).not.toThrow();
  });

  it("no repite codigos ni direcciones web", () => {
    expect(new Set(properties.map((property) => property.id)).size).toBe(properties.length);
    expect(new Set(properties.map((property) => property.slug)).size).toBe(properties.length);
  });

  it("sirve fotos propias: cada archivo existe y no queda ninguno sin usar", () => {
    // Las fichas sin fotos aun (carpeta por llegar) quedan fuera de esta comprobacion.
    for (const property of properties.filter((item) => item.images.length > 0)) {
      const files = readdirSync(`public/images/propiedades/${property.id}`).filter((name) => name.endsWith(".webp")).map((name) => `/images/propiedades/${property.id}/${name}`);
      expect(property.images.map((image) => image.src)).toEqual(files);
    }
  });

  it("la superficie en m2 coincide con las hectareas declaradas", () => {
    for (const { facts } of properties) {
      if (facts.hectares) expect(facts.landM2).toBe(Math.round(facts.hectares * 10_000));
    }
  });

  it("publica los atributos y el codigo de la ficha, y se pueden buscar", () => {
    const field = properties.find((property) => property.id === "618243");
    expect(field?.reference).toBe("KP618243");
    expect(field?.facts.landM2).toBe(93_300);
    expect(field?.attributes).toContainEqual({ label: "Agua", value: "Vertientes" });
    expect(field && matchesQuery(field, "vertientes kp618243")).toBe(true);
  });
});
