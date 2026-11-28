import { describe, expect, it } from "vitest";
import { normalizeTitle } from "@/features/properties/utils/to-property";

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
