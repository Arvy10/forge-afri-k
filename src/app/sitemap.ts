import type { MetadataRoute } from "next";
import { ACTUALITES } from "@/site/actualites";
import { SITE, SITE_PATHS } from "@/site/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ACTUALITES.length > 0 ? [...SITE_PATHS, "/actualites"] : SITE_PATHS;
  return paths.map((p) => ({
    url: `${SITE.url}${p === "/" ? "" : p}`,
    changeFrequency: p === "/" ? "weekly" : "monthly",
    priority: p === "/" ? 1 : 0.7,
  }));
}
