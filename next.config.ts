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
  allowedDevOrigins: ["*.trycloudflare.com", ...extraDevOrigins],
  cacheComponents: true,
  devIndicators: false,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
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
