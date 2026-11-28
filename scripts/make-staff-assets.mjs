// Recorta la foto de la casa desde el afiche public/images/staff/staff.webp (sin el marco ni los textos, que la
// seccion Staff recrea en HTML). Uso: node scripts/make-staff-assets.mjs
import sharp from "sharp";

const toPath = (relative) => new URL(relative, import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");

await sharp(toPath("../public/images/staff/staff.webp"))
  .extract({ left: 28, top: 28, width: 966, height: 648 })
  .webp({ quality: 88 })
  .toFile(toPath("../public/images/staff/regularizacion-casa.webp"));
console.log("foto de la seccion staff lista");
