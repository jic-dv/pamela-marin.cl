import type { MetadataRoute } from "next";
import { getAllProperties } from "@/features/properties/services/properties";
import { absoluteUrl } from "@/shared/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const properties = await getAllProperties();
  const latest = properties.reduce((max, item) => (item.updatedAt > max ? item.updatedAt : max), "1970-01-01T00:00:00.000Z");

  return [
    { url: absoluteUrl("/"), lastModified: latest, changeFrequency: "weekly", priority: 1 },
    ...properties.map((property) => ({
      url: absoluteUrl(`/propiedades/${property.slug}`),
      lastModified: property.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: absoluteUrl("/privacidad"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/terminos"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/cookies"), changeFrequency: "yearly", priority: 0.2 },
  ];
}
