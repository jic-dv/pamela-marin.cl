// Optimiza las fotos de una ficha hacia public/images/propiedades/<codigo>/NN.webp: corrige la orientacion, limita el
// ancho a 1600 px, quita los metadatos (incluida la ubicacion GPS) y salta las fotos repetidas. El orden de la galeria
// es el orden alfabetico de los originales y la primera es la portada.
// Uso: node scripts/import-property-photos.mjs <codigo> <carpeta-con-originales>
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const [code, source] = process.argv.slice(2);
if (!/^\d{1,9}$/.test(code ?? "") || !source) {
  process.stderr.write("Uso: node scripts/import-property-photos.mjs <codigo> <carpeta-con-originales>\n");
  process.exit(1);
}

const files = (await readdir(source)).filter((name) => /\.(jpe?g|png|webp|avif)$/i.test(name)).sort((a, b) => a.localeCompare(b, "es", { numeric: true }));
if (files.length === 0) throw new Error(`No hay fotos en ${source}`);

const target = join(fileURLToPath(new URL("../public/images/propiedades", import.meta.url)), code);
await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });

const seen = new Set();
for (const name of files) {
  const original = await readFile(join(source, name));
  const hash = createHash("sha256").update(original).digest("hex");
  if (seen.has(hash)) continue;
  seen.add(hash);
  await sharp(original)
    .rotate()
    .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 78, effort: 6 })
    .toFile(join(target, `${String(seen.size).padStart(2, "0")}.webp`));
}
process.stdout.write(`${seen.size} fotos en public/images/propiedades/${code} (${files.length - seen.size} repetidas omitidas)\n`);
