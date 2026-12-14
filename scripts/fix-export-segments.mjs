/**
 * Corrige los archivos de prefetch por segmento de `output: "export"` cuando el build corre en Windows.
 *
 * Next escribe cada segmento como `__next.<ruta con puntos>.txt`, pero en Windows `path.relative`
 * devuelve `\` y Next solo reemplaza `/`, así que termina creando carpetas:
 *   out/cafes/__next.cafes/__PAGE__.txt   (lo que queda)
 *   out/cafes/__next.cafes.__PAGE__.txt   (lo que pide el navegador)
 * Este script aplana esas carpetas. En Linux/macOS (p. ej. el build de Cloudflare) no encuentra nada.
 */
import { readdir, rename, rm } from "node:fs/promises";
import { join, relative, sep } from "node:path";

const outDir = process.argv[2] ?? "out";
let fixed = 0;

async function listFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((e) => (e.isDirectory() ? listFiles(join(dir, e.name)) : [join(dir, e.name)])),
  );
  return nested.flat();
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const full = join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      for (const file of await listFiles(full)) {
        const flatName = relative(dir, file).split(sep).join(".");
        await rename(file, join(dir, flatName));
        fixed++;
      }
      await rm(full, { recursive: true, force: true });
    } else if (entry.name !== "_next") {
      await walk(full);
    }
  }
}

await walk(outDir);
if (fixed > 0) console.log(`fix-export-segments: ${fixed} archivo(s) de prefetch corregidos en ${outDir}/`);
