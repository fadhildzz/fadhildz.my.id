import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";
import type { Project } from "@/data/portfolio";
import { LiveDot } from "./live-dot";
import { ProjectPreview } from "./project-preview";
import { SheenCard } from "./sheen-card";
import { GithubIcon } from "./social-icons";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <SheenCard className="group rounded-lg border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-muted">
          {project.category}
        </p>
        {project.publication ? (
          <span className="rounded-full border border-border bg-background px-2.5 py-1 font-mono text-xs tabular-nums text-accent">
            {project.publication}
          </span>
        ) : null}
        {!project.publication && project.badge ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 font-mono text-xs tabular-nums text-muted">
            {project.badge.toLowerCase().includes("live") ? <LiveDot small /> : null}
            {project.badge}
          </span>
        ) : null}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-[1.15fr_1fr] md:items-center lg:gap-8">
        <div className="order-2 md:order-1">
          <h3 className="text-xl font-semibold tracking-tight text-foreground">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">{project.summary}</p>

          <ul
            className="mt-5 flex flex-wrap gap-2 tabular-nums"
            aria-label="Key metrics"
          >
            {project.metrics.map((metric) => (
              <li
                key={metric}
                className="whitespace-nowrap rounded-full border border-border bg-background px-2.5 py-1 font-mono text-xs text-foreground"
              >
                {metric}
              </li>
            ))}
          </ul>

          <ul
            className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs tabular-nums text-muted"
            aria-label="Tech stack"
          >
            {project.stack.map((tech, index) => (
              <Fragment key={tech}>
                {index > 0 ? <li aria-hidden="true">·</li> : null}
                <li>{tech}</li>
              </Fragment>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
            <div className="flex flex-wrap items-center gap-4">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors duration-200 hover:text-accent"
                >
                  <LiveDot small />
                  <ExternalLink
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                  Live
                </a>
              ) : null}
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors duration-200 hover:text-accent"
                >
                  <GithubIcon className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
                  GitHub
                </a>
              ) : null}
              {project.sourceNote ? (
                <span className="whitespace-nowrap text-sm text-muted">
                  {project.sourceNote}
                </span>
              ) : null}
            </div>

            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-accent transition-opacity duration-150 hover:opacity-80"
            >
              Read case study
              <ArrowRight
                size={14}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="order-1 block md:order-2"
        >
          <ProjectPreview
            project={project}
            eager
            sizes="(max-width: 767px) calc(100vw - 5rem), (max-width: 1023px) 40vw, 470px"
          />
        </Link>
      </div>
    </SheenCard>
  );
}
