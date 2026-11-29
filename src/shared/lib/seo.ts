import "server-only";
import type { Metadata } from "next";
import { env } from "@/shared/lib/env";

export function absoluteUrl(path: string): string {
  return new URL(path, env.SITE_URL).toString();
}

/** Corta en limite de palabra para respetar el largo recomendado de description. */
export function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 3).replace(/\s+\S*$/, "")}...`;
}

type PageMetadata = {
  title: string;
  description: string;
  /** Ruta absoluta desde la raiz, ej. "/privacidad". Genera canonical y og:url. */
  path: string;
  type?: "website" | "article";
  noindex?: boolean;
  keywords?: string[];
};

export function buildMetadata({ title, description, path, type = "website", noindex = false, keywords }: PageMetadata): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: { title, description, url: path, type, locale: "es_CL" },
    twitter: { card: "summary_large_image", title, description },
  };
}
