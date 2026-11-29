import type { MetadataRoute } from "next";
import { getIndexableProperties } from "@/features/properties/services/properties";
import { getCollections } from "@/features/seo/services";
import { absoluteUrl } from "@/shared/lib/seo";

const latestOf = (dates: string[]) => dates.reduce((max, date) => (date > max ? date : max), "1970-01-01T00:00:00.000Z");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [properties, collections] = await Promise.all([getIndexableProperties(), getCollections()]);

  return [
    { url: absoluteUrl("/"), lastModified: latestOf(properties.map((item) => item.updatedAt)), changeFrequency: "daily", priority: 1 },
    ...collections.map(({ collection, properties: items }) => ({
      url: absoluteUrl(`/${collection.slug}`),
      lastModified: latestOf(items.map((item) => item.updatedAt)),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...properties.map((property) => ({
      url: absoluteUrl(`/propiedades/${property.slug}`),
      lastModified: property.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: property.images.slice(0, 10).map((image) => absoluteUrl(image.src)),
    })),
    { url: absoluteUrl("/privacidad"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/terminos"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/cookies"), changeFrequency: "yearly", priority: 0.2 },
  ];
}
