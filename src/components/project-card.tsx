import { ArrowRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import type { Project } from "@/data/portfolio";
import { GithubIcon } from "./social-icons";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group rounded-lg border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-muted">
          {project.category}
        </p>
        {project.publication ? (
          <span className="rounded-full border border-border bg-background px-2.5 py-1 font-mono text-xs text-accent">
            {project.publication}
          </span>
        ) : null}
        {!project.publication && project.badge ? (
          <span className="rounded-full border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted">
            {project.badge}
          </span>
        ) : null}
      </div>

      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          width={1200}
          height={675}
          className="mt-5 aspect-video w-full rounded-md border border-border object-cover object-top"
        />
      ) : null}

      <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
        {project.title}
      </h3>
      <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
      <p className="mt-4 text-sm leading-relaxed text-muted">{project.summary}</p>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Key metrics">
        {project.metrics.map((metric) => (
          <li
            key={metric}
            className="rounded-full border border-border bg-background px-2.5 py-1 font-mono text-xs text-foreground"
          >
            {metric}
          </li>
        ))}
      </ul>

      <ul
        className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted"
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
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors duration-150 hover:text-accent"
            >
              <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
              Live
            </a>
          ) : null}
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors duration-150 hover:text-accent"
            >
              <GithubIcon className="size-4" />
              GitHub
            </a>
          ) : null}
          {project.sourceNote ? (
            <span className="text-sm text-muted">{project.sourceNote}</span>
          ) : null}
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-opacity duration-150 hover:opacity-80"
        >
          Read case study
          <ArrowRight
            size={14}
            strokeWidth={1.75}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </article>
  );
}
