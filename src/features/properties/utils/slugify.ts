/**
 * "Local Comercial" -> "local-comercial"; "Curaco de Vélez" -> "curaco-de-velez". Si hay que acortar, corta entre
 * palabras: nunca deja una palabra a medias ("...en-el-archipielago-de-chil").
 */
export function slugify(value: string, maxLength = 40): string {
  const slug = value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (slug.length <= maxLength) return slug;
  const cut = slug.slice(0, maxLength);
  return (slug[maxLength] === "-" ? cut : cut.replace(/-[^-]*$/, "")).replace(/-+$/g, "");
}
