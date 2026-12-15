import type { MetadataRoute } from "next";
import { engineeringNotes } from "@/data/notes";
import { flagshipProjects, profile } from "@/data/portfolio";

const lastModified = "2026-12-15";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectUrls: MetadataRoute.Sitemap = flagshipProjects.map((project) => ({
    url: `${profile.domain}/projects/${project.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const noteUrls: MetadataRoute.Sitemap = engineeringNotes.map((note) => ({
    url: `${profile.domain}/notes/${note.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    {
      url: profile.domain,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${profile.domain}/notes`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${profile.domain}/cv`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...projectUrls,
    ...noteUrls,
  ];
}
