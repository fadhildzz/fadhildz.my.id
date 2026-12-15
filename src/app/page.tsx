import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ContactSection } from "@/components/contact-section";
import { ExperienceList } from "@/components/experience-list";
import { FocusSection } from "@/components/focus-section";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { ReadingProgress } from "@/components/reading-progress";
import { Reveal } from "@/components/reveal";
import { SelectedWork } from "@/components/selected-work";
import { SkillsGrid } from "@/components/skills-grid";
import { engineeringNotes } from "@/data/notes";
import { archiveRepos } from "@/data/portfolio";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <ReadingProgress />
      <Navbar />
      <main className="w-full">
        <Hero />

        <div className="mx-auto w-full max-w-5xl px-6 sm:px-8">
          <FocusSection />

          <section
            id="projects"
            aria-labelledby="projects-heading"
            className="scroll-mt-20 border-t border-border/60 py-16 sm:py-24"
          >
            <SelectedWork />

            <h3 className="mt-16 text-base font-semibold tracking-tight text-foreground">
              Open-Source Archive
            </h3>
            <Reveal>
              <ul className="mt-4 divide-y divide-border/80 border-y border-border/80">
                {archiveRepos.map((repo) => (
                  <li key={repo.name}>
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-4 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface/60"
                    >
                      <span>
                        <span className="block font-mono text-sm text-foreground transition-colors duration-200 group-hover:text-accent">
                          {repo.name}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-muted">
                          {repo.description}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-muted transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>

          <section
            id="experience"
            aria-labelledby="experience-heading"
            className="scroll-mt-20 border-t border-border/60 py-16 sm:py-24"
          >
            <h2
              id="experience-heading"
              className="text-2xl font-semibold tracking-tight text-foreground"
            >
              Experience &amp; Education
            </h2>
            <div className="mt-10">
              <Reveal>
                <ExperienceList />
              </Reveal>
            </div>
          </section>

          <section
            id="skills"
            aria-labelledby="skills-heading"
            className="scroll-mt-20 border-t border-border/60 py-16 sm:py-24"
          >
            <h2
              id="skills-heading"
              className="text-2xl font-semibold tracking-tight text-foreground"
            >
              Skills
            </h2>
            <div className="mt-10">
              <Reveal>
                <SkillsGrid />
              </Reveal>
            </div>
          </section>

          <section
            id="notes"
            aria-labelledby="notes-heading"
            className="scroll-mt-20 border-t border-border/60 py-16 sm:py-24"
          >
            <div className="flex items-center justify-between gap-4">
              <h2
                id="notes-heading"
                className="text-2xl font-semibold tracking-tight text-foreground"
              >
                Engineering Notes
              </h2>
              <Link
                href="/notes"
                className="group inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors duration-200 hover:text-accent"
              >
                All notes
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
            <ul className="mt-10 divide-y divide-border/80 border-y border-border/80">
              {engineeringNotes.map((note, index) => (
                <li key={note.slug}>
                  <Reveal delay={index * 70}>
                    <Link
                      href={`/notes/${note.slug}`}
                      className="group flex items-start justify-between gap-4 py-5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface/60"
                    >
                      <span>
                        <span className="block text-base font-medium text-foreground transition-colors duration-200 group-hover:text-accent">
                          {note.title}
                        </span>
                        <span className="mt-1 block max-w-2xl text-sm leading-relaxed text-muted">
                          {note.summary}
                        </span>
                        <span className="mt-2 block font-mono text-xs tabular-nums text-muted">
                          {note.readingTime} · {note.tags.join(" · ")}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-muted transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      />
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </section>

          <section
            id="contact"
            aria-labelledby="contact-heading"
            className="scroll-mt-20 border-t border-border/60 py-16 sm:py-24"
          >
            <h2
              id="contact-heading"
              className="text-2xl font-semibold tracking-tight text-foreground"
            >
              Contact
            </h2>
            <div className="mt-8">
              <Reveal>
                <ContactSection />
              </Reveal>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
