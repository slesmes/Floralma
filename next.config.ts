import type { NextConfig } from "next";

/**
 * Orígenes extra permitidos en `next dev` (túneles para probar desde el celular).
 * Por defecto: túneles rápidos de Cloudflare. Para un dominio propio:
 *   ALLOWED_DEV_ORIGINS="tienda.midominio.com,*.ngrok-free.app" npm run dev
 */
const extraDevOrigins = (process.env.ALLOWED_DEV_ORIGINS ?? "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

const nextConfig: NextConfig = {
  /**
   * Exportación estática: `npm run build` genera la carpeta `out/` con HTML/CSS/JS
   * listos para Cloudflare Pages (o cualquier hosting estático). No hay servidor Node.
   */
  output: "export",
  allowedDevOrigins: ["*.trycloudflare.com", ...extraDevOrigins],
  // `cacheComponents` / `partialPrefetching` (PPR) necesitan servidor y chocan con
  // `output: "export"` (p. ej. en robots.txt y sitemap.xml). En un sitio estático no aportan nada.
  devIndicators: false,
  images: {
    // Sin servidor no existe el optimizador `/_next/image`: se sirven los archivos de `public/` tal cual.
    unoptimized: true,
    qualities: [75, 85],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
