import type { MetadataRoute } from "next";
import { env } from "@/shared/lib/env";
import { absoluteUrl } from "@/shared/lib/seo";

// Buscadores y bots de IA nombrados de forma explicita. Es una decision de negocio: permitirlos aumenta la
// visibilidad en respuestas generativas. Si el sitio queda detras de un CDN/WAF, revisar que no los bloquee.
const BOTS = ["Googlebot", "Bingbot", "GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Applebot", "Google-Extended"];

// Bots que solo leen la vista previa (foto, titulo y precio) de un enlace compartido en Facebook, WhatsApp y otras
// redes; no indexan. Se permiten aunque el sitio aun no se indexe: si no, Facebook publica el enlace sin foto.
const PREVIEW_BOTS = ["facebookexternalhit", "Facebot", "Twitterbot", "LinkedInBot", "WhatsApp", "TelegramBot", "Slackbot-LinkExpanding", "Discordbot"];

export default function robots(): MetadataRoute.Robots {
  if (!env.ALLOW_INDEXING) {
    return {
      rules: [
        { userAgent: PREVIEW_BOTS, allow: "/", disallow: "/api/" },
        { userAgent: "*", disallow: "/" },
      ],
    };
  }
  return {
    rules: [
      ...BOTS.map((userAgent) => ({ userAgent, allow: "/", disallow: "/api/" })),
      { userAgent: "*", allow: "/", disallow: "/api/" },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
