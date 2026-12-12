import "server-only";
import type { Property } from "@/features/properties/schemas/property";
import { isInChiloe } from "@/features/properties/utils/geo";
import { buildPropertyDescription } from "@/features/properties/utils/seo";
import { BRAND_NAMES } from "@/features/seo/keywords";
import { SITE } from "@/shared/constants/site";
import { absoluteUrl } from "@/shared/lib/seo";

type JsonLd = Record<string, unknown>;

const AGENT_ID = "#corredora";

function agent(): JsonLd {
  return {
    "@type": "RealEstateAgent",
    "@id": absoluteUrl(`/${AGENT_ID}`),
    name: SITE.name,
    alternateName: BRAND_NAMES,
    description: `Corretaje de propiedades en Chiloé y el sur de Chile: venta de terrenos, parcelas, campos y casas, y gestión de arriendos.`,
    url: absoluteUrl("/"),
    telephone: SITE.phoneHref.replace("tel:", ""),
    email: SITE.email,
    areaServed: [...SITE.coverage, "Región de Los Lagos"].map((zone) => `${zone}, Chile`),
    knowsAbout: ["Venta de terrenos en Chiloé", "Parcelas en el sur de Chile", "Campos agrícolas en Chiloé", "Casas en Chiloé"],
    address: { "@type": "PostalAddress", streetAddress: SITE.address.street, addressLocality: SITE.address.city, addressRegion: SITE.address.region, addressCountry: "CL" },
    geo: { "@type": "GeoCoordinates", latitude: SITE.address.lat, longitude: SITE.address.lng },
    logo: absoluteUrl(SITE.logo),
    image: absoluteUrl(SITE.avatar),
    sameAs: [SITE.chilePropiedades, ...SITE.social.map((network) => network.href)],
    employee: { "@type": "Person", name: SITE.agent, jobTitle: "Corredora de propiedades", image: absoluteUrl(SITE.avatar) },
  };
}

/** Home: corredora + sitio + listado. Se genera desde los mismos datos que renderiza el listado visible. */
export function buildHomeJsonLd(properties: Property[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@graph": [
      agent(),
      { "@type": "WebSite", "@id": absoluteUrl("/#sitio"), url: absoluteUrl("/"), name: SITE.name, alternateName: BRAND_NAMES, inLanguage: SITE.locale, publisher: { "@id": absoluteUrl(`/${AGENT_ID}`) } },
      {
        "@type": "ItemList",
        name: "Propiedades disponibles",
        numberOfItems: properties.length,
        itemListElement: properties.map((property, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: absoluteUrl(`/propiedades/${property.slug}`),
          name: property.title,
        })),
      },
    ],
  };
}

export function buildPropertyJsonLd(property: Property): JsonLd[] {
  const url = absoluteUrl(`/propiedades/${property.slug}`);
  return [
    {
      "@context": "https://schema.org",
      "@type": "RealEstateListing",
      "@id": url,
      url,
      name: property.title,
      description: buildPropertyDescription(property),
      datePosted: property.createdAt,
      dateModified: property.updatedAt,
      inLanguage: SITE.locale,
      image: property.images.slice(0, 5).map((image) => absoluteUrl(image.src)),
      offers: {
        "@type": "Offer",
        price: property.price,
        priceCurrency: property.currency === "UF" ? "CLF" : "CLP",
        availability: { activa: "https://schema.org/InStock", reservada: "https://schema.org/Reserved", vendida: "https://schema.org/SoldOut" }[property.status],
        seller: { "@id": absoluteUrl(`/${AGENT_ID}`) },
      },
      contentLocation: {
        "@type": "Place",
        name: property.location.publicName,
        ...(isInChiloe(property) ? { containedInPlace: { "@type": "Place", name: "Chiloé" } } : {}),
        address: {
          "@type": "PostalAddress",
          addressLocality: property.location.city.label,
          addressRegion: property.location.region,
          addressCountry: "CL",
        },
        geo: { "@type": "GeoCoordinates", latitude: property.location.lat, longitude: property.location.lng },
      },
      provider: agent(),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Propiedades", item: absoluteUrl("/#propiedades") },
        { "@type": "ListItem", position: 3, name: property.title, item: url },
      ],
    },
  ];
}
