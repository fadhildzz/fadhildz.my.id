"use client";

import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { useRef } from "react";
import { copyrightYear, hero, profile, proofHighlights } from "@/data/portfolio";
import { LiveDot } from "./live-dot";
import { LocalTime } from "./local-time";
import { Magnetic } from "./magnetic";
import { GithubIcon, KaggleIcon, LinkedinIcon } from "./social-icons";
import { SpotlightCard } from "./spotlight-card";
import { useCursorReactive } from "./use-cursor-reactive";

const socialLinks = [
  { label: "GitHub", href: profile.github, Icon: GithubIcon },
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon },
  { label: "Kaggle", href: profile.kaggle, Icon: KaggleIcon },
];

const statusParts = hero.statusLine.split(" · ");
const statusAvailability = statusParts.slice(1).join(" · ");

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
      className="hero-spotlight relative w-full overflow-x-clip pt-16 pb-20 sm:pt-24 sm:pb-24"
    >
      <div aria-hidden="true" className="hero-ambient">
        <div className="hero-grid-bg" />
      </div>
      <div aria-hidden="true" className="hero-cursor-spotlight" />
      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 sm:px-8">
        <div className="fade-up-in mb-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border/60 pb-5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:mb-12 sm:text-[11px]">
          <p className="tabular-nums">Portfolio / {copyrightYear}</p>
          <p className="inline-flex flex-wrap items-center justify-end gap-x-2 gap-y-1 text-right">
            <LiveDot />
            <span>{profile.location}</span>
            <span aria-hidden="true" className="text-muted/60">
              ·
            </span>
            <LocalTime />
            {statusAvailability ? (
              <>
                <span aria-hidden="true" className="text-muted/60">
                  ·
                </span>
                <span>{statusAvailability}</span>
              </>
            ) : null}
          </p>
        </div>

        <h1 className="fade-up-in fade-up-in-1 text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
          {profile.name}
        </h1>

        <p className="fade-up-in fade-up-in-2 mt-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent sm:text-xs">
          {profile.role}
        </p>

        <div className="fade-up-in fade-up-in-3">
          <p className="max-w-3xl text-balance mt-7 text-xl sm:text-2xl font-medium leading-snug text-foreground/95">
            {hero.headline}
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            {hero.subheadline}
          </p>
        </div>

        <div className="fade-up-in fade-up-in-3 mt-8 sm:mt-10 flex flex-wrap items-center gap-3.5">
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

        <nav
          aria-label="Flagship work"
          className="fade-up-in fade-up-in-4 relative mt-14 sm:mt-16"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {proofHighlights.map((proof) => (
              <SpotlightCard
                key={proof.slug}
                borderHighlight
                href={`/projects/${proof.slug}`}
                className="group flex h-full flex-col justify-between gap-4 rounded-xl border border-border bg-surface p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50"
              >
                <span className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em] tabular-nums text-muted">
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
                <span className="block">
                  <span className="block text-base font-semibold text-foreground transition-colors group-hover:text-accent">
                    {proof.title}
                  </span>
                  <span className="mt-1.5 block font-mono text-xs tabular-nums text-muted">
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
