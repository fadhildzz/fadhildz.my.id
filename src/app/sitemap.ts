import type { MetadataRoute } from "next";
import { flagshipProjects, profile } from "@/data/portfolio";

const lastModified = "2026-12-14";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectUrls: MetadataRoute.Sitemap = flagshipProjects.map((project) => ({
    url: `${profile.domain}/projects/${project.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: profile.domain,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projectUrls,
  ];
}
