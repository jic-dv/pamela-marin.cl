import { describe, expect, it } from "vitest";
import { parseSearchParams } from "@/features/properties/schemas/search-params";
import { buildSearchQuery, searchHref } from "@/features/properties/utils/search-query";

describe("filtros avanzados en la URL", () => {
  it("acepta solo las opciones ofrecidas y ordena las caracteristicas sin repetir", () => {
    const parsed = parseSearchParams({ banos: "2", estac: "9", m2c: "100", m2t: "7", car: "closets,agua,inventada,agua" });
    expect(parsed).toMatchObject({ banos: 2, m2c: 100, car: ["agua", "closets"] });
    expect(parsed.estac).toBeUndefined();
    expect(parsed.m2t).toBeUndefined();
  });

  it("sin caracteristicas validas no deja el filtro", () => {
    expect(parseSearchParams({ car: "../x,," }).car).toBeUndefined();
  });
});

describe("parseSearchParams", () => {
  it("aplica valores por defecto", () => {
    expect(parseSearchParams({})).toEqual({ orden: "recientes", vista: "grilla", pagina: 1, por: 6 });
  });
  it("acepta valores validos", () => {
    const parsed = parseSearchParams({ tipo: "casa", ciudad: "quinchao", max: "150000000", dorm: "3", orden: "precio-asc", pagina: "2" });
    expect(parsed).toMatchObject({ tipo: "casa", ciudad: "quinchao", max: 150_000_000, dorm: 3, orden: "precio-asc", pagina: 2 });
  });
  it("descarta valores fuera de la allowlist sin romper los demas", () => {
    const parsed = parseSearchParams({ tipo: "../etc/passwd", max: "999", min: "-5", moneda: "usd", dorm: "9", orden: "x", vista: "y", pagina: "-4", por: "500", ciudad: "quinchao" });
    expect(parsed).toEqual({ ciudad: "quinchao", orden: "recientes", vista: "grilla", pagina: 1, por: 6 });
  });
  it("acepta un rango en pesos o en UF y corrige uno invertido", () => {
    expect(parseSearchParams({ min: "50000000", max: "90000000" })).toMatchObject({ min: 50_000_000, max: 90_000_000 });
    expect(parseSearchParams({ moneda: "uf", min: "9000", max: "3000" })).toMatchObject({ moneda: "uf", min: 3_000, max: 9_000 });
    expect(parseSearchParams({ moneda: "uf" }).moneda).toBeUndefined();
    expect(buildSearchQuery({ moneda: "uf", min: 3_000, max: 9_000 })).toBe("moneda=uf&min=3000&max=9000");
  });
  it("trata cadena vacia como ausente y toma el primer valor de un arreglo", () => {
    expect(parseSearchParams({ tipo: "", ciudad: ["coronel", "otra"] })).toMatchObject({ ciudad: "coronel" });
    expect(parseSearchParams({ tipo: "" }).tipo).toBeUndefined();
  });
});

describe("buildSearchQuery", () => {
  it("omite valores por defecto y arma una URL estable", () => {
    expect(buildSearchQuery({ orden: "recientes", vista: "grilla", pagina: 1, por: 6 })).toBe("");
    expect(buildSearchQuery({ vista: "lista" })).toBe("vista=lista");
    expect(buildSearchQuery({ banos: 2, m2t: 1000, car: ["agua", "closets"] })).toBe("banos=2&m2t=1000&car=agua%2Cclosets");
    expect(buildSearchQuery({ tipo: "casa", max: 100_000_000, orden: "precio-asc", pagina: 2 })).toBe("tipo=casa&max=100000000&orden=precio-asc&pagina=2");
  });
  it("searchHref apunta al listado", () => {
    expect(searchHref({})).toBe("/#propiedades");
    expect(searchHref({ tipo: "casa" })).toBe("/?tipo=casa#propiedades");
  });
});
