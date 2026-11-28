import type { MetadataRoute } from "next";
import { env } from "@/shared/lib/env";
import { absoluteUrl } from "@/shared/lib/seo";

// Buscadores y bots de IA nombrados de forma explicita. Es una decision de negocio: permitirlos aumenta la
// visibilidad en respuestas generativas. Si el sitio queda detras de un CDN/WAF, revisar que no los bloquee.
const BOTS = ["Googlebot", "Bingbot", "GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Applebot", "Google-Extended"];

export default function robots(): MetadataRoute.Robots {
  if (!env.ALLOW_INDEXING) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: [
      ...BOTS.map((userAgent) => ({ userAgent, allow: "/", disallow: "/api/" })),
      { userAgent: "*", allow: "/", disallow: "/api/" },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
