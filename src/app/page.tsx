import { ArrowUpRight } from "lucide-react";
import { ContactSection } from "@/components/contact-section";
import { ExperienceList } from "@/components/experience-list";
import { FocusSection } from "@/components/focus-section";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SkillsGrid } from "@/components/skills-grid";
import { archiveRepos, flagshipProjects } from "@/data/portfolio";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl px-6">
        <Hero />

        <FocusSection />

        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="scroll-mt-20 border-t border-border py-16 sm:py-20"
        >
          <h2
            id="projects-heading"
            className="text-2xl font-semibold tracking-tight text-foreground"
          >
            Selected Work
          </h2>

          <div className="mt-10 flex flex-col gap-6">
            {flagshipProjects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 70}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>

          <h3 className="mt-14 text-base font-semibold tracking-tight text-foreground">
            Open-Source Archive
          </h3>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {archiveRepos.map((repo) => (
              <li key={repo.name}>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-4 py-4 transition-colors duration-200"
                >
                  <span>
                    <span className="block font-mono text-sm text-foreground transition-colors duration-150 group-hover:text-accent">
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
                    className="mt-0.5 shrink-0 text-muted transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="scroll-mt-20 border-t border-border py-16 sm:py-20"
        >
          <h2
            id="experience-heading"
            className="text-2xl font-semibold tracking-tight text-foreground"
          >
            Experience &amp; Education
          </h2>
          <div className="mt-10">
            <ExperienceList />
          </div>
        </section>

        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="scroll-mt-20 border-t border-border py-16 sm:py-20"
        >
          <h2
            id="skills-heading"
            className="text-2xl font-semibold tracking-tight text-foreground"
          >
            Skills
          </h2>
          <div className="mt-10">
            <SkillsGrid />
          </div>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="scroll-mt-20 border-t border-border py-16 sm:py-20"
        >
          <h2
            id="contact-heading"
            className="text-2xl font-semibold tracking-tight text-foreground"
          >
            Contact
          </h2>
          <div className="mt-8">
            <ContactSection />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
