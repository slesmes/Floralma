import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

// Exportación estática: se genera como archivo durante `next build`.
export const dynamic = "force-static";
import { legalPages } from "@/data/legal";
import { getProducts } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/cafes`, changeFrequency: "weekly", priority: 0.9 },
    ...getProducts().map((p) => ({ url: `${base}/cafes/${p.slug}`, changeFrequency: "weekly" as const, priority: 0.9 })),
    { url: `${base}/contacto`, changeFrequency: "monthly", priority: 0.6 },
    ...legalPages.map((p) => ({ url: `${base}/legal/${p.slug}`, changeFrequency: "yearly" as const, priority: 0.2 })),
  ];
}
