/** Atajos de precio maximo por moneda. */
export const PRICE_PRESETS = {
  clp: [50_000_000, 100_000_000, 200_000_000, 400_000_000],
  uf: [3_000, 6_000, 10_000, 15_000],
} as const;

/** Montos aceptados por moneda: fuera de estos limites el valor de la URL se descarta. */
export const PRICE_LIMITS = {
  clp: { min: 10_000, max: 99_999_999_999 },
  uf: { min: 1, max: 10_000_000 },
} as const;

export const BEDROOM_OPTIONS = [1, 2, 3, 4] as const;
export const BATHROOM_OPTIONS = [1, 2, 3] as const;
export const PARKING_OPTIONS = [1, 2, 3] as const;
/** Superficies minimas en m2: construida y de terreno. */
export const BUILT_OPTIONS = [50, 100, 150, 200] as const;
export const LAND_OPTIONS = [500, 1000, 5000, 10000] as const;

export const SORT_OPTIONS = ["recientes", "precio-asc", "precio-desc"] as const;

export const VIEW_OPTIONS = ["grilla", "lista", "mapa"] as const;

export const PAGE_SIZE_OPTIONS = [6, 9, 12] as const;

export const PAGE_SIZE = PAGE_SIZE_OPTIONS[0];

export const SORT_LABELS: Record<(typeof SORT_OPTIONS)[number], string> = {
  recientes: "Más recientes",
  "precio-asc": "Menor precio",
  "precio-desc": "Mayor precio",
};
