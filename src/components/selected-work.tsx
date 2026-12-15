"use client";

import { useState } from "react";
import { flagshipProjects, type Project } from "@/data/portfolio";
import { ProjectCard } from "./project-card";

type ProjectFilter = "all" | "ai" | "fullstack";

const filters: { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI / ML" },
  { id: "fullstack", label: "Full-Stack" },
];

const projectFilterMap: Record<
  string,
  Exclude<ProjectFilter, "all">[]
> = {
  sleepai: ["ai", "fullstack"],
  "nlp-resume-classification": ["ai"],
  "tk-medina": ["fullstack"],
};

function matchesFilter(project: Project, filter: ProjectFilter) {
  if (filter === "all") {
    return true;
  }
  return projectFilterMap[project.slug]?.includes(filter) ?? false;
}

export function SelectedWork() {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const activeIndex = filters.findIndex((item) => item.id === filter);
  const visibleProjects = flagshipProjects.filter((project) =>
    matchesFilter(project, filter),
  );

  return (
    <div>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <h2
          id="projects-heading"
          className="text-2xl font-semibold tracking-tight text-foreground"
        >
          Selected Work
        </h2>

        <div
          role="group"
          aria-label="Filter selected work"
          className="relative inline-grid grid-cols-3 self-start rounded-lg border border-border bg-surface p-1 sm:self-auto"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 left-1 top-1 w-[calc((100%-0.5rem)/3)] rounded-md border border-border/70 bg-background transition-transform duration-200 ease-out"
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
          />
          {filters.map((item) => {
            const isActive = item.id === filter;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilter(item.id)}
                className={`relative z-10 whitespace-nowrap rounded-md px-3 py-1.5 font-mono text-xs tracking-wide transition-colors duration-150 ${
                  isActive
                    ? "text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div key={filter} className="mt-10 flex flex-col gap-6">
        {visibleProjects.map((project, index) => (
          <div
            key={project.slug}
            className="fade-up-in"
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </div>
  );
}
