import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { PrintButton } from "@/components/print-button";
import {
  experienceGroups,
  flagshipProjects,
  hero,
  profile,
  skillCategories,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "CV",
  description: `${profile.name} — ${profile.role}. Education, experience, publications, selected projects, and core skills.`,
  openGraph: {
    title: `CV | ${profile.name}`,
    description: `${profile.name} — ${profile.role}`,
    url: `${profile.domain}/cv`,
    siteName: profile.name,
    type: "profile",
  },
};

const educationGroup = experienceGroups.find((group) => group.title === "Education");
const experienceGroup = experienceGroups.find((group) => group.title === "Experience");
const publicationProjects = flagshipProjects.filter((project) => project.publication);

function SectionHeading({ children }: { children: string }) {
  return (
    <h2 className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-accent">
      {children}
    </h2>
  );
}

export default function CvPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl px-6 sm:px-8 print:max-w-none print:px-0">
        <article className="py-12 sm:py-16">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors duration-150 hover:text-accent print:hidden"
          >
            <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
            Back to portfolio
          </Link>

          <header className="mt-8 border-b border-border pb-8 print:mt-0 print:border-black">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Curriculum Vitae
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-2 text-lg text-muted">{profile.role}</p>
            <p className="mt-4 font-mono text-xs leading-relaxed tabular-nums text-muted">
              {profile.location} ·{" "}
              <a
                href={`mailto:${profile.email}`}
                className="underline-offset-2 hover:text-accent hover:underline"
              >
                {profile.email}
              </a>{" "}
              · fadhildz.my.id
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-accent"
              >
                GitHub
                <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-accent"
              >
                LinkedIn
                <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a
                href={profile.kaggle}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-accent"
              >
                Kaggle
                <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </header>

          <div className="mt-8 flex flex-wrap gap-3 print:hidden">
            <PrintButton />
            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors duration-150 hover:border-accent hover:text-accent"
            >
              <Download size={16} strokeWidth={1.75} aria-hidden="true" />
              Download PDF
            </a>
          </div>

          <section aria-labelledby="cv-summary-heading" className="mt-10">
            <h2 id="cv-summary-heading" className="sr-only">
              Summary
            </h2>
            <p className="max-w-2xl leading-relaxed text-muted">{hero.subheadline}</p>
          </section>

          {educationGroup ? (
            <section
              aria-labelledby="cv-education-heading"
              className="mt-12 border-t border-border/60 pt-8 print:border-black"
            >
              <div id="cv-education-heading">
                <SectionHeading>Education</SectionHeading>
              </div>
              <ol className="mt-6 divide-y divide-border print:divide-zinc-300">
                {educationGroup.items.map((item) => (
                  <li key={item.title} className="py-5 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-medium text-foreground">{item.title}</h3>
                      {item.period ? (
                        <span className="font-mono text-xs uppercase tracking-wide tabular-nums text-accent">
                          {item.period}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-sm text-muted">{item.organization}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {experienceGroup ? (
            <section
              aria-labelledby="cv-experience-heading"
              className="mt-12 border-t border-border/60 pt-8 print:border-black"
            >
              <div id="cv-experience-heading">
                <SectionHeading>Experience</SectionHeading>
              </div>
              <ol className="mt-6 divide-y divide-border print:divide-zinc-300">
                {experienceGroup.items.map((item) => (
                  <li key={item.title} className="py-5 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-medium text-foreground">{item.title}</h3>
                      {item.period ? (
                        <span className="font-mono text-xs uppercase tracking-wide tabular-nums text-accent">
                          {item.period}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-sm text-muted">{item.organization}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {publicationProjects.length > 0 ? (
            <section
              aria-labelledby="cv-publications-heading"
              className="mt-12 border-t border-border/60 pt-8 print:border-black"
            >
              <div id="cv-publications-heading">
                <SectionHeading>Publications</SectionHeading>
              </div>
              <ol className="mt-6 flex flex-col gap-5">
                {publicationProjects.map((project) => (
                  <li key={project.slug}>
                    <h3 className="text-base font-medium text-foreground">
                      {project.subtitle}
                    </h3>
                    <p className="mt-1 font-mono text-xs tabular-nums text-accent">{project.publication}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
                    <p className="mt-2 font-mono text-xs tabular-nums text-muted">
                      {project.metrics.join(" · ")}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          <section
            aria-labelledby="cv-projects-heading"
            className="mt-12 border-t border-border/60 pt-8 print:border-black"
          >
            <div id="cv-projects-heading">
              <SectionHeading>Selected Projects</SectionHeading>
            </div>
            <ol className="mt-6 flex flex-col gap-6">
              {flagshipProjects.map((project) => (
                <li key={project.slug}>
                  <h3 className="text-base font-medium text-foreground">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors duration-150 hover:text-accent print:text-black"
                    >
                      {project.title}
                    </Link>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-2 inline-flex items-center gap-1 align-middle font-mono text-[11px] text-muted transition-colors duration-150 hover:text-accent print:hidden"
                      >
                        Live
                        <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    ) : null}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
                  <p className="mt-2 font-mono text-xs tabular-nums text-muted">
                    {project.metrics.join(" · ")}
                  </p>
                  <p className="mt-1.5 font-mono text-xs tabular-nums text-muted">
                    {project.stack.join(" · ")}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section
            aria-labelledby="cv-skills-heading"
            className="mt-12 border-t border-border/60 pt-8 print:border-black"
          >
            <div id="cv-skills-heading">
              <SectionHeading>Core Skills</SectionHeading>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {skillCategories.map((category) => (
                <div key={category.title}>
                  <h3 className="text-sm font-semibold tracking-tight text-foreground">
                    {category.title}
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2 print:block print:space-y-1">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-xs text-muted print:rounded-none print:border-0 print:bg-transparent print:p-0"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
