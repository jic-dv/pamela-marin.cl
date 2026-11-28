// Genera el avatar (encuadre en el rostro) desde el retrato sin fondo public/images/pamela-marin/pamela-marin.webp.
// Uso: node scripts/make-avatar.mjs
import sharp from "sharp";

const toPath = (relative) => new URL(relative, import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const source = toPath("../public/images/pamela-marin/pamela-marin.webp");

const { width, height } = await sharp(source).metadata();
// Cuadro centrado en el rostro, en proporcion al retrato para que siga sirviendo si cambia la resolucion.
const side = Math.round(width * 0.58);
const left = Math.round(width * 0.52 - side / 2);
await sharp(source)
  .extract({ left, top: 0, width: side, height: Math.min(side, height) })
  .flatten({ background: "#ffffff" })
  .resize(320, 320)
  .webp({ quality: 90 })
  .toFile(toPath("../public/images/pamela-marin/pamela-marin-avatar.webp"));
console.log("avatar listo");
