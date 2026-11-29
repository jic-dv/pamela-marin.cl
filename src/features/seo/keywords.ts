/**
 * Palabras clave pedidas por la corredora, sin repetidas y con su ortografia. Google ignora la etiqueta
 * `keywords`: lo que posiciona es el titulo, la descripcion, el contenido y los enlaces de cada pagina
 * (ver `collections.ts`). "Arriendo en Chiloé" se declara porque la corredora gestiona arriendos.
 */
export const BRAND_NAMES = ["Pamela Marín", "Pamela Marin", "Pamela Propiedades", "Pamela Marin Propiedades"];

export const HOME_KEYWORDS = [
  "Pamela Marín Propiedades",
  ...BRAND_NAMES,
  "Propiedades en Chiloé",
  "Venta en Chiloé",
  "Arriendo en Chiloé",
  "Terrenos en Chiloé",
  "Terreno en Chiloé",
  "Compra de terreno en Chiloé",
  "Parcelas en Chiloé",
  "Casas en Chiloé",
  "Venta de casa en Chiloé",
  "Campo en Chiloé",
  "Campos agrícolas en Chiloé",
  "Venta en el sur de Chile",
  "Terrenos en el sur",
  "Parcelas en el sur de Chile",
  "Terrenos en Los Lagos",
];
