import type { ImageData } from "@/shared/lib/image";

export type FilterOption = { value: string; label: string; count: number; /** Region, para agrupar comunas en el selector. */ group?: string };

export type FilterOptions = {
  operations: FilterOption[];
  types: FilterOption[];
  cities: FilterOption[];
};

export type MapMarker = {
  id: string;
  title: string;
  /** Texto corto del pin, ya formateado en el servidor. */
  priceLabel: string;
  /** Precio completo, su periodo (arriendos) y el equivalente en la otra moneda. */
  price: string;
  priceNote: string;
  priceAlt: string | null;
  operation: { slug: string; label: string };
  status: "activa" | "reservada" | "vendida";
  type: string;
  place: string;
  facts: string[];
  /** Fecha de publicacion ya formateada. */
  published: string;
  /** Foto principal para la tarjeta y su miniatura para el pin. */
  image: ImageData | null;
  thumb: ImageData | null;
  href: string;
  lat: number;
  lng: number;
};
