import type { MetadataRoute } from "next";
import { collections } from "@/content/collections";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["/", 1, "weekly"],
    ["/collections", 0.9, "monthly"],
    ["/visualizer", 0.9, "monthly"],
    ["/gallery", 0.8, "weekly"],
    ["/quote", 0.8, "yearly"],
    ["/about", 0.6, "yearly"],
    ["/contact", 0.7, "yearly"],
    ["/privacy", 0.2, "yearly"],
  ];
  return [
    ...pages.map(([path, priority, changeFrequency]) => ({ url: `${site.url}${path}`, lastModified: now, changeFrequency, priority })),
    ...collections.map((c) => ({ url: `${site.url}/collections/${c.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
