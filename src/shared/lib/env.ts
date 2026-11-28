import "server-only";
import { z } from "@/shared/lib/zod";

const serverSchema = z.object({
  SITE_URL: z
    .url({ protocol: /^https?$/, hostname: /^(localhost|[^.]+(\.[^.]+)+)$/, error: "SITE_URL debe ser una direccion como https://www.tudominio.cl" })
    .default("http://localhost:3000"),
  ALLOW_INDEXING: z
    .enum(["true", "false"], { error: "ALLOW_INDEXING solo admite true o false" })
    .default("false")
    .transform((value) => value === "true"),
  VERCEL_ENV: z.enum(["production", "preview", "development"]).optional(),
});

type Source = Record<string, string | undefined>;

/** Admite lo que suele pegarse en el panel de Vercel: espacios, el dominio sin https o una barra final. */
function normalizeUrl(value: string | undefined): string | undefined {
  const text = value?.trim();
  if (!text) return undefined;
  return (text.includes("://") ? text : `https://${text}`).replace(/\/+$/, "");
}

/**
 * Lee y valida las variables. La app no levanta si una es invalida. No hay variables NEXT_PUBLIC_: nada se expone
 * al navegador.
 * - SITE_URL: si falta, en Vercel se usa el dominio de produccion del proyecto (VERCEL_PROJECT_PRODUCTION_URL) para
 *   que canonical, sitemap e imagenes OG nunca apunten a localhost.
 * - Indexacion: exige ALLOW_INDEXING=true y, dentro de Vercel, que el despliegue sea de produccion. Asi un preview
 *   nunca se indexa aunque la variable se haya puesto para todos los entornos.
 */
export function resolveEnv(source: Source) {
  const vercelDomain = source.VERCEL_PROJECT_PRODUCTION_URL;
  const parsed = serverSchema.parse({
    SITE_URL: normalizeUrl(source.SITE_URL) ?? (vercelDomain ? `https://${vercelDomain}` : undefined),
    ALLOW_INDEXING: source.ALLOW_INDEXING?.trim().toLowerCase() || undefined,
    VERCEL_ENV: source.VERCEL_ENV || undefined,
  });
  return {
    SITE_URL: parsed.SITE_URL,
    ALLOW_INDEXING: parsed.ALLOW_INDEXING && (parsed.VERCEL_ENV === undefined || parsed.VERCEL_ENV === "production"),
  };
}

export const env = resolveEnv(process.env);
