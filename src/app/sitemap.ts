import type { MetadataRoute } from "next";
import { content } from "@/content";

const { site, projects } = content;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
    { path: "/", priority: 1, changeFrequency: "monthly" },
    { path: "/a-propos", priority: 0.8, changeFrequency: "monthly" },
    { path: "/competences", priority: 0.85, changeFrequency: "monthly" },
    { path: "/projets", priority: 0.95, changeFrequency: "monthly" },
    { path: "/audiovisuel", priority: 0.75, changeFrequency: "monthly" },
    { path: "/methode", priority: 0.75, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route.path === "/" ? "/" : route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...projects.map((project) => ({
      url: `${base}/projets/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: project.featured ? 0.85 : 0.7,
    })),
  ];
}
