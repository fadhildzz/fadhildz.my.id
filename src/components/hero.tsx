"use client";

import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { useRef } from "react";
import { copyrightYear, hero, profile, proofHighlights } from "@/data/portfolio";
import { LiveDot } from "./live-dot";
import { Magnetic } from "./magnetic";
import { GithubIcon, KaggleIcon, LinkedinIcon } from "./social-icons";
import { SpotlightCard } from "./spotlight-card";
import { useCursorReactive } from "./use-cursor-reactive";

const socialLinks = [
  { label: "GitHub", href: profile.github, Icon: GithubIcon },
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon },
  { label: "Kaggle", href: profile.kaggle, Icon: KaggleIcon },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  // Cursor spotlight: the rAF-throttled pointermove handler writes --mx/--my
  // straight onto the section (no React state, no re-renders) and the radial
  // layer in globals.css follows. Inert on coarse pointers / reduced motion.
  useCursorReactive(sectionRef, {
    onMove: (element, x, y) => {
      element.style.setProperty("--mx", `${x}px`);
      element.style.setProperty("--my", `${y}px`);
      element.dataset.cursorActive = "true";
    },
    onLeave: (element) => {
      element.dataset.cursorActive = "false";
    },
  });

  return (
    <section
      ref={sectionRef}
      className="hero-spotlight relative pt-10 pb-16 sm:pt-14 sm:pb-20"
    >
      <div aria-hidden="true" className="hero-ambient" />
      <div aria-hidden="true" className="hero-cursor-spotlight" />
      <div className="relative">
        <div className="fade-up-in flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border/70 pb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600 dark:text-zinc-400 sm:text-[11px]">
          <p>Portfolio / {copyrightYear}</p>
          <p className="inline-flex items-center gap-2 text-right">
            <LiveDot />
            {hero.statusLine}
          </p>
        </div>

        <div className="pt-10 sm:pt-14">
          <h1 className="fade-up-in fade-up-in-1 text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
            {profile.name}
          </h1>

          <p className="fade-up-in fade-up-in-2 mt-7 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent sm:mt-8 sm:text-xs">
            {profile.role}
          </p>

          <div className="fade-up-in fade-up-in-3 mt-8 max-w-xl sm:mt-10">
            <p className="max-w-xl text-balance text-lg leading-relaxed text-foreground sm:text-xl">
              {hero.headline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {hero.subheadline}
            </p>
          </div>

          <div className="fade-up-in fade-up-in-3 mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Magnetic
              href={hero.primaryCta.href}
              className="btn-sheen group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
            >
              {hero.primaryCta.label}
              <ArrowRight
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Magnetic>
            <a
              href={hero.secondaryCta.href}
              className="group inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent active:scale-[0.98]"
            >
              <Download
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-y-0.5"
              />
              {hero.secondaryCta.label}
            </a>
            <span
              aria-hidden="true"
              className="hidden h-5 w-px bg-border sm:block"
            />
            <div className="flex items-center gap-1">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-9 items-center justify-center text-muted transition-colors duration-150 hover:text-accent"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <nav
          aria-label="Flagship work"
          className="fade-up-in fade-up-in-4 relative mt-14 border-y border-border sm:mt-16"
        >
          <span aria-hidden="true" className="hairline-beam -top-px">
            <span />
          </span>
          <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
            {proofHighlights.map((proof) => (
              <SpotlightCard
                key={proof.slug}
                href={`/projects/${proof.slug}`}
                className="group flex flex-col justify-between gap-6 py-5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface/70 md:min-h-[132px] md:px-6 md:py-6 md:first:pl-0 md:last:pr-0"
              >
                <span className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600 dark:text-zinc-400">
                  <span>
                    {proof.index} / {proof.label}
                  </span>
                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="shrink-0 transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  />
                </span>
                <span>
                  <span className="block text-base font-semibold tracking-tight text-foreground transition-colors duration-200 group-hover:text-accent">
                    {proof.title}
                  </span>
                  <span className="mt-1 block font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
                    {proof.summary}
                  </span>
                </span>
              </SpotlightCard>
            ))}
          </div>
        </nav>
      </div>
    </section>
  );
}
