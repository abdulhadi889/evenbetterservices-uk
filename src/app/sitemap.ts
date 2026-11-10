import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/services", "/contact", "/privacy", "/terms", "/sitemap"];
  const updated = "2026-11-10";

  return staticRoutes.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: updated,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
}
