import type { MetadataRoute } from "next";
import { posts } from "@/content/blog";
import { services } from "@/content/services";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
  "",
  "/about",
  "/services",
  "/pricing",
  "/faqs",
  "/blog",
  "/contact",
  "/privacy",
  "/terms",
  "/sitemap",
];
  const updated = "2026-11-10";

  return [
    ...staticRoutes.map((path) => ({
      url: `${site.url}${path}`,
      lastModified: updated,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...services.map((service) => ({
      url: `${site.url}/services/${service.slug}`,
      lastModified: updated,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...posts.map((post) => ({
      url: `${site.url}/blog/${post.slug}`,
      lastModified: post.date,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
