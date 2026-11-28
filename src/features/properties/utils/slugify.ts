/** "Local Comercial" -> "local-comercial"; "Curaco de Vélez" -> "curaco-de-velez". */
export function slugify(value: string, maxLength = 40): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, maxLength)
    .replace(/-+$/g, "");
}
