import { ArrowLeft, ArrowRight, Check, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { Footer } from "@/components/footer";
import { Magnetic } from "@/components/magnetic";
import { Navbar } from "@/components/navbar";
import { ProjectPreview } from "@/components/project-preview";
import { ReadingProgress } from "@/components/reading-progress";
import { GithubIcon, KaggleIcon } from "@/components/social-icons";
import { engineeringNotes } from "@/data/notes";
import { flagshipProjects, profile } from "@/data/portfolio";

export function generateStaticParams() {
  return flagshipProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = flagshipProjects.find((item) => item.slug === slug);

  if (!project) {
    return {};
  }

  const title = `${project.title} | ${profile.name}`;

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title,
      description: project.summary,
      url: `${profile.domain}/projects/${project.slug}`,
      siteName: profile.name,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = flagshipProjects.findIndex((item) => item.slug === slug);

  if (index === -1) {
    notFound();
  }

  const project = flagshipProjects[index];
  const previous =
    flagshipProjects[(index - 1 + flagshipProjects.length) % flagshipProjects.length];
  const next = flagshipProjects[(index + 1) % flagshipProjects.length];
  const metricsColumns =
    project.metrics.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3";
  const showKaggle = project.slug === "sleepai";
  const relatedNotes = engineeringNotes.filter(
    (note) => note.relatedProjectSlug === project.slug,
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ReadingProgress />
      <Navbar />
      <main className="mx-auto w-full max-w-5xl px-6 sm:px-8">
        <article className="py-16 sm:py-24">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors duration-150 hover:text-accent"
          >
            <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
            Back to projects
          </Link>

          <header className="mt-10 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs uppercase tracking-[0.15em] text-muted">
                {project.category}
              </span>
              {project.publication ? (
                <span className="rounded-full border border-accent bg-background px-3 py-1 font-mono text-xs tabular-nums text-accent">
                  {project.publication}
                </span>
              ) : null}
              {project.sourceNote ? (
                <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted">
                  {project.sourceNote}
                </span>
              ) : null}
            </div>

            <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-3 text-lg text-muted">{project.subtitle}</p>
            <p className="mt-6 leading-relaxed text-muted">{project.summary}</p>

            {(project.liveUrl || project.repoUrl || showKaggle) && (
              <div className="mt-8 flex flex-wrap gap-3">
                {project.liveUrl ? (
                  <Magnetic
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sheen group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
                  >
                    <ExternalLink
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                    Live Demo
                  </Magnetic>
                ) : null}
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent active:scale-[0.98]"
                  >
                    <GithubIcon className="size-4" />
                    GitHub Repo
                  </a>
                ) : null}
                {showKaggle ? (
                  <a
                    href={profile.kaggle}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent active:scale-[0.98]"
                  >
                    <KaggleIcon className="size-4" />
                    Kaggle
                  </a>
                ) : null}
              </div>
            )}
          </header>

          <ul
            aria-label="Key metrics"
            className={`mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border tabular-nums ${metricsColumns}`}
          >
            {project.metrics.map((metric, metricIndex) => (
              <li
                key={metric}
                className={`bg-surface px-5 py-4 font-mono text-sm text-foreground ${
                  metricIndex === project.metrics.length - 1 &&
                  project.metrics.length % 2 === 1
                    ? "col-span-2 md:col-span-1"
                    : ""
                }`}
              >
                {metric}
              </li>
            ))}
          </ul>

          {project.image ? (
            <div className="mt-8">
              <ProjectPreview
                project={project}
                sizes="(max-width: 639px) calc(100vw - 3rem), (max-width: 1023px) calc(100vw - 4rem), 960px"
              />
            </div>
          ) : null}

          <div className="mt-16 max-w-3xl">
            <section aria-labelledby="problem-heading">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.15em] tabular-nums text-accent">
                01 / Problem
              </p>
              <h2
                id="problem-heading"
                className="mt-3 text-xl font-semibold tracking-tight text-foreground"
              >
                Context &amp; Problem
              </h2>
              <p className="mt-4 leading-relaxed text-muted">{project.problem}</p>
            </section>

            <section
              aria-labelledby="architecture-heading"
              className="mt-12 border-t border-border/60 pt-10"
            >
              <p className="font-mono text-xs font-medium uppercase tracking-[0.15em] tabular-nums text-accent">
                02 / Architecture
              </p>
              <h2
                id="architecture-heading"
                className="mt-3 text-xl font-semibold tracking-tight text-foreground"
              >
                System Architecture
              </h2>
              <ArchitectureDiagram slug={project.slug} />

              {project.comparison ? (
                <div className="mt-10">
                  <h3 className="text-base font-semibold tracking-tight text-foreground">
                    TF-IDF vs. SBERT — benchmark comparison
                  </h3>
                  <div className="mt-4 overflow-x-auto rounded-lg border border-border">
                    <table className="w-full min-w-[640px] border-collapse text-left text-sm tabular-nums">
                      <caption className="sr-only">
                        {project.comparison.caption ??
                          "Comparison of TF-IDF, SBERT, and hybrid approaches"}
                      </caption>
                      <thead>
                        <tr className="border-b border-border bg-surface">
                          {project.comparison.columns.map(
                            (column, columnIndex) => (
                              <th
                                key={column}
                                scope="col"
                                className={`px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted ${
                                  columnIndex === 0 ? "text-foreground" : ""
                                }`}
                              >
                                {column}
                              </th>
                            ),
                          )}
                        </tr>
                      </thead>
                      <tbody>
                        {project.comparison.rows.map((row) => {
                          const isSubmitted = row[0].includes("(submitted)");
                          return (
                            <tr
                              key={row[0]}
                              className={`border-b border-border last:border-b-0 ${
                                isSubmitted ? "bg-surface" : ""
                              }`}
                            >
                              {row.map((cell, cellIndex) => (
                                <td
                                  key={`${row[0]}-${project.comparison?.columns[cellIndex]}`}
                                  className={`px-4 py-3.5 leading-relaxed ${
                                    cellIndex === 0
                                      ? "font-medium text-foreground"
                                      : "text-muted"
                                  } ${
                                    isSubmitted && cellIndex > 0
                                      ? "font-mono text-[13px] tabular-nums text-foreground"
                                      : ""
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                  {project.comparison.caption ? (
                    <p className="mt-3 text-xs leading-relaxed tabular-nums text-muted">
                      {project.comparison.caption}
                    </p>
                  ) : null}
                </div>
              ) : null}

              {project.decisions ? (
                <section
                  aria-labelledby="decisions-heading"
                  className="mt-12 border-t border-border/60 pt-10"
                >
                  <h3
                    id="decisions-heading"
                    className="text-base font-semibold tracking-tight text-foreground"
                  >
                    Key Engineering Decisions
                  </h3>
                  <ol className="mt-5 flex flex-col gap-5">
                    {project.decisions.map((decision, decisionIndex) => (
                      <li key={decision} className="flex items-start gap-4">
                        <span className="mt-0.5 shrink-0 font-mono text-xs tabular-nums text-accent">
                          {String(decisionIndex + 1).padStart(2, "0")}
                        </span>
                        <span className="text-sm leading-relaxed text-muted">
                          {decision}
                        </span>
                      </li>
                    ))}
                  </ol>
                </section>
              ) : null}
            </section>

            <section
              aria-labelledby="results-heading"
              className="mt-12 border-t border-border/60 pt-10"
            >
              <p className="font-mono text-xs font-medium uppercase tracking-[0.15em] tabular-nums text-accent">
                03 / Outcomes
              </p>
              <h2
                id="results-heading"
                className="mt-3 text-xl font-semibold tracking-tight text-foreground"
              >
                Verified Results
              </h2>
              <ul className="mt-5 flex flex-col gap-4">
                {project.results.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-accent"
                    />
                    <span className="text-sm leading-relaxed tabular-nums text-muted">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {relatedNotes.length > 0 ? (
              <section
                aria-labelledby="related-notes-heading"
                className="mt-12 border-t border-border/60 pt-10"
              >
                <h2
                  id="related-notes-heading"
                  className="text-xl font-semibold tracking-tight text-foreground"
                >
                  Engineering Notes from This Project
                </h2>
                <ul className="mt-5 divide-y divide-border/80 border-y border-border/80">
                  {relatedNotes.map((note) => (
                    <li key={note.slug}>
                      <Link
                        href={`/notes/${note.slug}`}
                        className="group flex items-center justify-between gap-4 py-4"
                      >
                        <span>
                          <span className="block text-sm font-medium text-foreground transition-colors duration-150 group-hover:text-accent">
                            {note.title}
                          </span>
                          <span className="mt-0.5 block font-mono text-xs tabular-nums text-muted">
                            {note.readingTime} · {note.tags.join(" · ")}
                          </span>
                        </span>
                        <ArrowRight
                          size={14}
                          strokeWidth={1.75}
                          aria-hidden="true"
                          className="shrink-0 text-muted transition-[transform,color] duration-200 group-hover:translate-x-1 group-hover:text-accent"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section
              aria-labelledby="stack-heading"
              className="mt-12 border-t border-border/60 pt-10"
            >
              <h2
                id="stack-heading"
                className="text-xl font-semibold tracking-tight text-foreground"
              >
                Tech Stack
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2 tabular-nums">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <nav
            aria-label="Project navigation"
            className="mt-16 grid gap-4 border-t border-border/60 pt-8 sm:grid-cols-2"
          >
            <Link
              href={`/projects/${previous.slug}`}
              className="group flex flex-col rounded-lg border border-border bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 active:translate-y-0 active:scale-[0.99]"
            >
              <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
                <ArrowLeft
                  size={14}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:-translate-x-0.5"
                />
                Previous project
              </span>
              <span className="mt-3 block font-medium text-foreground transition-colors duration-200 group-hover:text-accent">
                {previous.title}
              </span>
              <span className="mt-1 block text-sm text-muted">
                {previous.subtitle}
              </span>
            </Link>
            <Link
              href={`/projects/${next.slug}`}
              className="group flex flex-col rounded-lg border border-border bg-surface p-5 text-right transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 active:translate-y-0 active:scale-[0.99]"
            >
              <span className="flex items-center justify-end gap-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
                Next project
                <ArrowRight
                  size={14}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </span>
              <span className="mt-3 block font-medium text-foreground transition-colors duration-200 group-hover:text-accent">
                {next.title}
              </span>
              <span className="mt-1 block text-sm text-muted">
                {next.subtitle}
              </span>
            </Link>
          </nav>
        </article>
      </main>
      <Footer />
    </div>
  );
}
