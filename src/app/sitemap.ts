import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    { path: "", changeFrequency: "weekly" as const, priority: 1.0 },
    { path: "/about", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/resume", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/projects", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/research", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services", changeFrequency: "monthly" as const, priority: 0.9 },
    { path: "/get-quote", changeFrequency: "monthly" as const, priority: 0.9 },
    { path: "/contact", changeFrequency: "yearly" as const, priority: 0.6 },
    { path: "/expertmind", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/complaints", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/complaints/track", changeFrequency: "yearly" as const, priority: 0.4 },
    { path: "/media", changeFrequency: "weekly" as const, priority: 0.8 },
  ];
  return routes.map(({ path, changeFrequency, priority }) => ({
    url: `${SITE_CONFIG.url}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));
}
