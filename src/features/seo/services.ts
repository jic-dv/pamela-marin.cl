import "server-only";
import { cache } from "react";
import { getIndexableProperties } from "@/features/properties/services/properties";
import type { Property } from "@/features/properties/schemas/property";
import { COLLECTIONS, MIN_LISTINGS, type Collection } from "@/features/seo/collections";

export type CollectionResult = { collection: Collection; properties: Property[] };

/** Paginas de busqueda con fichas suficientes, sin duplicados de un mismo inmueble y de la mas reciente a la mas antigua. */
export const getCollections = cache(async (): Promise<CollectionResult[]> => {
  const all = await getIndexableProperties();
  return COLLECTIONS.map((collection) => ({ collection, properties: all.filter(collection.matches).sort((a, b) => b.createdAt.localeCompare(a.createdAt)) })).filter(
    (result) => result.properties.length >= MIN_LISTINGS,
  );
});

export async function getCollection(slug: string): Promise<CollectionResult | null> {
  return (await getCollections()).find((result) => result.collection.slug === slug) ?? null;
}
