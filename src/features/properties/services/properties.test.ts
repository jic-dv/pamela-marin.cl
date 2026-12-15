import { describe, expect, it } from "vitest";
import { parseSearchParams } from "@/features/properties/schemas/search-params";
import { propertySchema } from "@/features/properties/schemas/property";
import { getFilterOptions, getLatestProperties, getPropertyBySlug, searchProperties } from "@/features/properties/services/properties";

describe("properties service (mock)", () => {
  it("el mock pasa el schema y produce modelos publicos validos", async () => {
    const { all } = await searchProperties(parseSearchParams({}));
    expect(all).toHaveLength(12);
    for (const item of all) expect(() => propertySchema.parse(item)).not.toThrow();
  });

  it("no filtra datos de clientes ni claves internas al modelo publico", async () => {
    const { all } = await searchProperties(parseSearchParams({}));
    const serialized = JSON.stringify(all);
    expect(serialized).not.toContain("customer");
    expect(serialized).not.toContain("observations");
  });

  it("pagina de a 6 y ordena por precio", async () => {
    const first = await searchProperties(parseSearchParams({ orden: "precio-desc" }));
    expect(first.items).toHaveLength(6);
    expect(first.totalPages).toBe(2);
    // Sin cotizacion de la UF, las propiedades en UF se ordenan por su monto en UF: la primera es la mayor en CLP.
    expect(first.items[0]?.price).toBe(420_000_000);
  });

  it("deriva superficie de hectareas cuando falta el dato en m2", async () => {
    const { all } = await searchProperties(parseSearchParams({}));
    const agricultural = all.find((item) => item.id === "1206");
    expect(agricultural?.slug).toBe("campo-de-12-hectareas-con-huerto-de-manzanos-en-osorno-1206");
    expect(agricultural?.facts.landM2).toBe(120_000);
    // Una reservada se sigue publicando, marcada como tal.
    expect(all.filter((item) => item.status === "reservada").map((item) => item.id)).toEqual(["1206"]);
    expect(await getPropertyBySlug(agricultural?.slug ?? "")).toEqual(agricultural);
    expect(await getPropertyBySlug("no-existe-1")).toBeNull();
  });

  it("mas recientes y opciones de filtro salen de los datos", async () => {
    const dates = (await getLatestProperties()).map((p) => p.createdAt);
    expect(dates).toEqual([...dates].sort((a, b) => b.localeCompare(a)));
    const options = await getFilterOptions();
    expect(options.types.map((t) => t.value)).toContain("local-comercial");
    expect(options.cities.filter((c) => c.group === "Los Lagos")).toHaveLength(5);
    expect(options.cities.find((c) => c.value === "puerto-varas")?.count).toBe(1);
  });
});
