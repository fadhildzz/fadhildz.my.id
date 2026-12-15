import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { engineeringNotes, getNoteBySlug } from "@/data/notes";
import { flagshipProjects, profile } from "@/data/portfolio";

export function generateStaticParams() {
  return engineeringNotes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = getNoteBySlug(slug);

  if (!note) {
    return {};
  }

  const title = `${note.title} | ${profile.name}`;

  return {
    title: note.title,
    description: note.summary,
    openGraph: {
      title,
      description: note.summary,
      url: `${profile.domain}/notes/${note.slug}`,
      siteName: profile.name,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: note.summary,
    },
  };
}

export default async function NotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = engineeringNotes.findIndex((note) => note.slug === slug);

  if (index === -1) {
    notFound();
  }

  const note = engineeringNotes[index];
  const relatedProject = flagshipProjects.find(
    (project) => project.slug === note.relatedProjectSlug,
  );
  const nextNote =
    engineeringNotes[(index + 1) % engineeringNotes.length];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl px-6 sm:px-8">
        <article className="max-w-3xl py-12 sm:py-16">
          <Link
            href="/notes"
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors duration-150 hover:text-accent"
          >
            <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
            All notes
          </Link>

          <div className="mt-10 flex flex-wrap gap-2">
            {note.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="mt-6 text-3xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-4xl">
            {note.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{note.summary}</p>
          <p className="mt-4 font-mono text-xs tabular-nums text-muted">
            {profile.name} · {note.date} · {note.readingTime}
          </p>

          {note.sections.map((section) => (
            <section
              key={section.heading}
              className="mt-12 border-t border-border/60 pt-8"
              aria-label={section.heading}
            >
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-4 leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
              {section.bullets ? (
                <ul className="mt-5 flex flex-col gap-3">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-[9px] size-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span className="text-sm leading-relaxed text-muted">{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {section.code ? (
                <figure className="mt-6">
                  <pre className="overflow-x-auto rounded-lg border border-border bg-surface p-4 sm:p-5">
                    <code className="font-mono text-[13px] leading-relaxed text-foreground">
                      {section.code.code}
                    </code>
                  </pre>
                  {section.code.caption ? (
                    <figcaption className="mt-2 font-mono text-[11px] text-muted">
                      {section.code.caption}
                    </figcaption>
                  ) : null}
                </figure>
              ) : null}
            </section>
          ))}

          {relatedProject ? (
            <section
              aria-labelledby="related-project-heading"
              className="mt-14 border-t border-border/60 pt-8"
            >
              <h2
                id="related-project-heading"
                className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-muted"
              >
                Related case study
              </h2>
              <Link
                href={`/projects/${relatedProject.slug}`}
                className="group mt-4 flex items-center justify-between gap-4 rounded-lg border border-border bg-surface p-5 transition-colors duration-150 hover:border-accent"
              >
                <span>
                  <span className="block font-medium text-foreground transition-colors duration-150 group-hover:text-accent">
                    {relatedProject.title}
                  </span>
                  <span className="mt-1 block font-mono text-xs tabular-nums text-muted">
                    {relatedProject.metrics.join(" · ")}
                  </span>
                </span>
                <ArrowRight
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="shrink-0 text-muted transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </Link>
            </section>
          ) : null}

          <nav aria-label="More notes" className="mt-10">
            <Link
              href={`/notes/${nextNote.slug}`}
              className="group flex items-center justify-between gap-4 rounded-lg border border-border bg-surface p-5 transition-colors duration-150 hover:border-accent"
            >
              <span>
                <span className="block font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
                  Next note
                </span>
                <span className="mt-2 block font-medium text-foreground transition-colors duration-150 group-hover:text-accent">
                  {nextNote.title}
                </span>
              </span>
              <ArrowRight
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="shrink-0 text-muted transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
              />
            </Link>
          </nav>
        </article>
      </main>
      <Footer />
    </div>
  );
}
