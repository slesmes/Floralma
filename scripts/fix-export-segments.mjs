/**
 * Ajustes de los archivos de prefetch por segmento de `output: "export"` (`__next.<ruta>.txt`).
 *
 * 1. Windows: Next escribe cada segmento como `__next.<ruta con puntos>.txt`, pero en Windows
 *    `path.relative` devuelve `\` y Next solo reemplaza `/`, así que termina creando carpetas:
 *      out/cafes/__next.cafes/__PAGE__.txt   (lo que queda)
 *      out/cafes/__next.cafes.__PAGE__.txt   (lo que pide el navegador)
 *    Se aplanan esas carpetas. En Linux/macOS (p. ej. el build de Cloudflare) no hay nada que hacer.
 *
 * 2. Cloudflare: las rutas dinámicas (`[slug]`) generan nombres con `$`, p. ej.
 *    `__next.cafes.$d$slug.__PAGE__.txt`. El navegador los pide con `$` literal, pero el servidor de
 *    assets de Cloudflare compara cada tramo con `encodeURIComponent` y, si no coincide, responde
 *    307 hacia `%24d%24slug`: cada prefetch de producto o página legal costaba un viaje extra.
 *    Una reescritura (estado 200) en `_redirects` hacia la forma codificada lo sirve directo.
 *    Las reglas se generan aquí para cada archivo afectado, así cubren productos nuevos.
 */
import { readdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";

const outDir = process.argv[2] ?? "out";

/* ---------- 1. Aplanar carpetas de segmentos (Windows) ---------- */

let flattened = 0;

async function listFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((e) => (e.isDirectory() ? listFiles(join(dir, e.name)) : [join(dir, e.name)])),
  );
  return nested.flat();
}

async function flattenSegments(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const full = join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      for (const file of await listFiles(full)) {
        const flatName = relative(dir, file).split(sep).join(".");
        await rename(file, join(dir, flatName));
        flattened++;
      }
      await rm(full, { recursive: true, force: true });
    } else if (entry.name !== "_next") {
      await flattenSegments(full);
    }
  }
}

await flattenSegments(outDir);
if (flattened > 0) console.log(`fix-export-segments: ${flattened} archivo(s) de prefetch corregidos en ${outDir}/`);

/* ---------- 2. Reescrituras para nombres que Cloudflare redirige ---------- */

/**
 * Caracteres que el navegador deja tal cual en una ruta pero `encodeURIComponent` codifica.
 * (`:` y `*` quedan fuera: en `_redirects` son marcadores; además no son válidos en Windows.)
 */
const LITERAL_IN_PATH = /[$&+,;=@]/;
const BEGIN = "# >>> generado por scripts/fix-export-segments.mjs: no editar a mano";
const END = "# <<< fin de reglas generadas";

const toUrlPath = (file) => "/" + relative(outDir, file).split(sep).join("/");
const encodeUrlPath = (path) => path.split("/").map(encodeURIComponent).join("/");

const rules = (await listFiles(outDir))
  .filter((file) => !/\s/.test(file))
  .map(toUrlPath)
  .filter((path) => !path.startsWith("/_next/") && LITERAL_IN_PATH.test(path))
  .sort()
  .map((path) => `${path} ${encodeUrlPath(path)} 200`);

const redirectsFile = join(outDir, "_redirects");
// Conserva las reglas propias (copiadas de public/_redirects) y reemplaza solo el bloque generado.
const existing = await readFile(redirectsFile, "utf8").catch(() => "");
const own = existing.replace(new RegExp(`${BEGIN}[\\s\\S]*?${END}\\n?`), "").trimEnd();

if (rules.length > 0 || own !== existing.trimEnd()) {
  const generated = rules.length > 0 ? [BEGIN, ...rules, END].join("\n") : "";
  await writeFile(redirectsFile, [own, generated].filter(Boolean).join("\n\n") + "\n");
}
if (rules.length > 0) console.log(`fix-export-segments: ${rules.length} reescritura(s) para Cloudflare en ${outDir}/_redirects`);
