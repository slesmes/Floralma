import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

// Exportación estática: se genera como archivo durante `next build`.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/checkout", "/carrito"] }],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
