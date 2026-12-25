import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/projects";

/* Change this when the site content changes. */
const UPDATED = "2026-12-25";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://waris.dev", lastModified: UPDATED, changeFrequency: "monthly", priority: 1 },
    ...PROJECTS.map((p) => ({
      url: `https://waris.dev/projects/${p.slug}`,
      lastModified: UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
