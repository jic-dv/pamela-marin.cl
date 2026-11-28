import { describe, expect, it } from "vitest";
import { resolveEnv } from "@/shared/lib/env";

describe("resolveEnv", () => {
  it("en local usa localhost y no indexa", () => {
    expect(resolveEnv({})).toEqual({ SITE_URL: "http://localhost:3000", ALLOW_INDEXING: false });
  });

  it("sin SITE_URL en Vercel usa el dominio de produccion del proyecto", () => {
    expect(resolveEnv({ VERCEL_ENV: "production", VERCEL_PROJECT_PRODUCTION_URL: "pamela.vercel.app" }).SITE_URL).toBe("https://pamela.vercel.app");
  });

  it("SITE_URL explicita gana sobre el dominio de Vercel", () => {
    expect(resolveEnv({ SITE_URL: "https://www.ejemplo.cl", VERCEL_PROJECT_PRODUCTION_URL: "pamela.vercel.app" }).SITE_URL).toBe("https://www.ejemplo.cl");
  });

  it("indexa solo en produccion aunque ALLOW_INDEXING este en todos los entornos", () => {
    expect(resolveEnv({ ALLOW_INDEXING: "true", VERCEL_ENV: "production" }).ALLOW_INDEXING).toBe(true);
    expect(resolveEnv({ ALLOW_INDEXING: "true", VERCEL_ENV: "preview" }).ALLOW_INDEXING).toBe(false);
    expect(resolveEnv({ ALLOW_INDEXING: "true" }).ALLOW_INDEXING).toBe(true);
  });

  it("tolera espacios, mayusculas, dominio sin https y barra final", () => {
    expect(resolveEnv({ SITE_URL: "  www.ejemplo.cl/ " }).SITE_URL).toBe("https://www.ejemplo.cl");
    expect(resolveEnv({ SITE_URL: "http://localhost:3100" }).SITE_URL).toBe("http://localhost:3100");
    expect(resolveEnv({ SITE_URL: "   ", VERCEL_PROJECT_PRODUCTION_URL: "pamela.vercel.app" }).SITE_URL).toBe("https://pamela.vercel.app");
    expect(resolveEnv({ ALLOW_INDEXING: " TRUE ", VERCEL_ENV: "production" }).ALLOW_INDEXING).toBe(true);
  });

  it("rechaza valores invalidos", () => {
    expect(() => resolveEnv({ SITE_URL: "ftp://ejemplo.cl" })).toThrow();
    expect(() => resolveEnv({ SITE_URL: "no-es-url" })).toThrow();
    expect(() => resolveEnv({ ALLOW_INDEXING: "si" })).toThrow();
  });
});
