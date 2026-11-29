import "server-only";
import type { CollectionResult } from "@/features/seo/services";
import { absoluteUrl } from "@/shared/lib/seo";

/** Pagina de busqueda: coleccion con su lista de fichas y las migas, desde los mismos datos que se ven. */
export function buildCollectionJsonLd({ collection, properties }: CollectionResult): Record<string, unknown> {
  const url = absoluteUrl(`/${collection.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url,
        url,
        name: collection.h1,
        description: collection.description,
        inLanguage: "es-CL",
        isPartOf: { "@id": absoluteUrl("/#sitio") },
        about: { "@id": absoluteUrl("/#corredora") },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: properties.length,
          itemListElement: properties.map((property, index) => ({ "@type": "ListItem", position: index + 1, url: absoluteUrl(`/propiedades/${property.slug}`), name: property.title })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: collection.label, item: url },
        ],
      },
    ],
  };
}
