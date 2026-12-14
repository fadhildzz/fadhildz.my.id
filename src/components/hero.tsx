import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import Link from "next/link";
import { hero, profile, proofHighlights } from "@/data/portfolio";
import { GithubIcon, KaggleIcon, LinkedinIcon } from "./social-icons";

const socialLinks = [
  { label: "GitHub", href: profile.github, Icon: GithubIcon },
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon },
  { label: "Kaggle", href: profile.kaggle, Icon: KaggleIcon },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-14 sm:pt-16 sm:pb-16">
      <div
        aria-hidden="true"
        className="hero-grid-bg pointer-events-none absolute inset-0 text-foreground"
      />
      <div className="relative">
        <div className="fade-up-in flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-6">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
            {hero.eyebrow}
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
            {hero.statusLine}
          </p>
        </div>

        <div className="pt-8 sm:pt-10">
          <h1 className="fade-up-in fade-up-in-1 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]">
            {hero.headline}
          </h1>
          <p className="fade-up-in fade-up-in-2 mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {hero.subheadline}
          </p>

          <div className="fade-up-in fade-up-in-3 mt-7 flex flex-wrap items-center gap-3">
            <a
              href={hero.primaryCta.href}
              className="group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.98]"
            >
              {hero.primaryCta.label}
              <ArrowRight
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>
            <a
              href={hero.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-[transform,color,border-color] duration-150 hover:border-accent hover:text-accent active:scale-[0.98]"
            >
              <Download size={16} strokeWidth={1.75} aria-hidden="true" />
              {hero.secondaryCta.label}
            </a>
            <span
              aria-hidden="true"
              className="mx-1 hidden h-5 w-px bg-border sm:block"
            />
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-surface text-muted transition-[transform,color,border-color] duration-150 hover:border-accent hover:text-accent active:scale-[0.98]"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div
          className="fade-up-in fade-up-in-4 mt-12 grid grid-cols-1 gap-3 md:grid-cols-3"
          aria-label="Flagship work"
        >
          {proofHighlights.map((proof) => (
            <Link
              key={proof.slug}
              href={`/projects/${proof.slug}`}
              className="group flex flex-col justify-between rounded-lg border border-border bg-surface/90 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50"
            >
              <span className="flex items-start justify-between gap-3">
                <span className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-muted">
                  {proof.index} · {proof.label}
                </span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="shrink-0 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                />
              </span>
              <span className="mt-10 block">
                <span className="block text-base font-semibold tracking-tight text-foreground">
                  {proof.title}
                </span>
                <span className="mt-1.5 block font-mono text-xs text-muted">
                  {proof.summary}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
