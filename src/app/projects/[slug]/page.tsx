import { ArrowLeft, ArrowRight, Check, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { GithubIcon } from "@/components/social-icons";
import { Navbar } from "@/components/navbar";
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
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
      images: ["/opengraph-image"],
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

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl px-6">
        <article className="py-12 sm:py-16">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors duration-150 hover:text-accent"
          >
            <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
            Back to projects
          </Link>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs uppercase tracking-[0.15em] text-muted">
              {project.category}
            </span>
            {project.publication ? (
              <span className="rounded-full border border-accent bg-background px-3 py-1 font-mono text-xs text-accent">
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
          <p className="mt-6 max-w-2xl leading-relaxed text-muted">
            {project.summary}
          </p>

          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              width={1200}
              height={675}
              className="mt-10 aspect-video w-full rounded-lg border border-border object-cover object-top"
            />
          ) : null}

          {(project.liveUrl || project.repoUrl) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-opacity duration-150 hover:opacity-90"
                >
                  <ExternalLink size={16} strokeWidth={1.75} aria-hidden="true" />
                  Live Demo
                </a>
              ) : null}
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors duration-150 hover:border-accent hover:text-accent"
                >
                  <GithubIcon className="size-4" />
                  GitHub Repo
                </a>
              ) : null}
            </div>
          )}

          <ul
            aria-label="Key metrics"
            className={`mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border ${metricsColumns}`}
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

          <section aria-labelledby="problem-heading" className="mt-14">
            <h2
              id="problem-heading"
              className="text-xl font-semibold tracking-tight text-foreground"
            >
              Problem &amp; Context
            </h2>
            <p className="mt-4 leading-relaxed text-muted">{project.problem}</p>
          </section>

          <section
            aria-labelledby="architecture-heading"
            className="mt-12 border-t border-border pt-10"
          >
            <h2
              id="architecture-heading"
              className="text-xl font-semibold tracking-tight text-foreground"
            >
              Architecture &amp; Key Decisions
            </h2>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {project.architecture.map((item) => (
                <li key={item} className="py-4 text-sm leading-relaxed text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="results-heading"
            className="mt-12 border-t border-border pt-10"
          >
            <h2
              id="results-heading"
              className="text-xl font-semibold tracking-tight text-foreground"
            >
              Verified Outcomes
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
                  <span className="text-sm leading-relaxed text-muted">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="stack-heading"
            className="mt-12 border-t border-border pt-10"
          >
            <h2
              id="stack-heading"
              className="text-xl font-semibold tracking-tight text-foreground"
            >
              Tech Stack
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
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

          <nav
            aria-label="Project navigation"
            className="mt-16 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
          >
            <Link
              href={`/projects/${previous.slug}`}
              className="group rounded-lg border border-border bg-surface p-5 transition-colors duration-150 hover:border-accent"
            >
              <span className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-muted">
                <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
                Previous project
              </span>
              <span className="mt-3 block font-medium text-foreground transition-colors duration-150 group-hover:text-accent">
                {previous.title}
              </span>
            </Link>
            <Link
              href={`/projects/${next.slug}`}
              className="group rounded-lg border border-border bg-surface p-5 text-right transition-colors duration-150 hover:border-accent sm:justify-self-stretch"
            >
              <span className="flex items-center justify-end gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-muted">
                Next project
                <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="mt-3 block font-medium text-foreground transition-colors duration-150 group-hover:text-accent">
                {next.title}
              </span>
            </Link>
          </nav>
        </article>
      </main>
      <Footer />
    </div>
  );
}
