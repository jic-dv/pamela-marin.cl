/**
 * Genera en el build los tamanos de cada foto WebP propia (public/images/opt/<ancho>/...), para no depender de la
 * optimizacion de imagenes de Vercel, que tiene cuota y al agotarse responde 402 (las fotos nuevas no se ven).
 * Salta las que ya estan al dia. La salida no va al repositorio. Los anchos deben coincidir con image-loader.ts.
 */
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [384, 640, 1080];
const ROOT = "public/images";
const OUT = path.join(ROOT, "opt");

const mtime = async (file) => (await stat(file).catch(() => null))?.mtimeMs ?? 0;

const files = (await readdir(ROOT, { recursive: true })).filter((file) => file.endsWith(".webp") && !file.startsWith("opt"));
let made = 0;
const queue = files.flatMap((file) => WIDTHS.map((width) => ({ source: path.join(ROOT, file), target: path.join(OUT, String(width), file), width })));

async function worker() {
  for (let job = queue.pop(); job; job = queue.pop()) {
    if ((await mtime(job.target)) >= (await mtime(job.source))) continue;
    await mkdir(path.dirname(job.target), { recursive: true });
    await sharp(job.source).resize({ width: job.width, withoutEnlargement: true }).webp({ quality: 72 }).toFile(job.target);
    made += 1;
  }
}

await Promise.all(Array.from({ length: 6 }, worker));
process.stdout.write(`Tamanos de imagen: ${made} generados, ${files.length} originales.\n`);
