import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { ROTAS } from "@/config/rotas";

export default function sitemap(): MetadataRoute.Sitemap {
  return ROTAS.map((r) => ({
    url: `${site.url}${r.href === "/" ? "" : r.href}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: r.href === "/" ? 1 : 0.7,
  }));
}
