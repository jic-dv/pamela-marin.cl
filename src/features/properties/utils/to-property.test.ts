import { describe, expect, it } from "vitest";
import { propertiesResponseSchema } from "@/features/properties/schemas/property-record";
import { normalizeTitle, toProperty } from "@/features/properties/utils/to-property";
import { catalog } from "@/data/properties";

describe("estado de la ficha", () => {
  it("marca como reservada solo la que tiene ese estado", () => {
    const [record] = propertiesResponseSchema.parse(catalog).data;
    if (!record) throw new Error("catalogo vacio");
    expect(toProperty({ ...record, propertyStatus: { id: "4", name: "Activa" } }).reserved).toBe(false);
    expect(toProperty({ ...record, propertyStatus: { id: "reservada", name: "Reservada" } }).reserved).toBe(true);
  });
});

describe("normalizeTitle", () => {
  it("convierte titulos en mayusculas a Title Case con preposiciones en minuscula", () => {
    expect(normalizeTitle("SE VENDE CASA NUEVA CON VISTA AL LAGO EN FRUTILLAR ")).toBe("Se Vende Casa Nueva con Vista al Lago en Frutillar");
  });
  it("no toca titulos con capitalizacion normal", () => {
    expect(normalizeTitle("Se vende casa amoblada vista al mar Curaco de Vélez ")).toBe("Se vende casa amoblada vista al mar Curaco de Vélez");
  });
  it("respeta titulos cortos y colapsa espacios", () => {
    expect(normalizeTitle("  Casa   Chaitén ")).toBe("Casa Chaitén");
  });
});
