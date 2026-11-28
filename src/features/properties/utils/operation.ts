/** Periodo al que corresponde el precio segun la operacion. Cadena vacia en ventas. */
export function priceSuffix(operationSlug: string): "" | "al mes" | "por noche" {
  if (operationSlug === "arriendo") return "al mes";
  if (operationSlug === "arriendo-temporal") return "por noche";
  return "";
}
