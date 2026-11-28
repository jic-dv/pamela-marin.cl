import { describe, expect, it } from "vitest";
import { parseSearchParams } from "@/features/properties/schemas/search-params";
import { searchProperties } from "@/features/properties/services/properties";
import { normalizeText } from "@/features/properties/utils/search-text";

const ids = async (q: string) => (await searchProperties(parseSearchParams({ q, por: "12" }))).all.map((p) => p.id).sort();

describe("busqueda libre", () => {
  it("ignora tildes, mayusculas y puntos de miles", () => {
    expect(normalizeText("  Pucón  $159.000.000 ")).toBe("pucon $159000000");
  });

  it("encuentra por comuna, caracteristica, descripcion, operacion, precio y codigo", async () => {
    expect(await ids("PUCON")).toEqual(["1203"]);
    expect(await ids("piscina chicureo")).toEqual(["1207"]);
    expect(await ids("losa radiante")).toEqual(["1201"]);
    expect(await ids("temporal")).toEqual(["1203", "1208"]);
    expect(await ids("159.000.000")).toEqual(["1210"]);
    expect(await ids("pm-1212")).toEqual(["1212"]);
  });

  it("sin coincidencias devuelve vacio y una busqueda en blanco no filtra", async () => {
    expect(await ids("castillo medieval")).toEqual([]);
    expect(await ids("   ")).toHaveLength(12);
  });
});
