import { ArrowRight, Download } from "lucide-react";
import { hero, profile } from "@/data/portfolio";
import { GithubIcon, KaggleIcon, LinkedinIcon } from "./social-icons";

const socialLinks = [
  { label: "GitHub", href: profile.github, Icon: GithubIcon },
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon },
  { label: "Kaggle", href: profile.kaggle, Icon: KaggleIcon },
];

export function Hero() {
  return (
    <section className="py-16 sm:py-24">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
        {hero.eyebrow}
      </p>
      <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
        {hero.headline}
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
        {hero.subheadline}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a
          href={hero.primaryCta.href}
          className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-opacity duration-150 hover:opacity-90"
        >
          {hero.primaryCta.label}
          <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </a>
        <a
          href={hero.secondaryCta.href}
          className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors duration-150 hover:border-accent hover:text-accent"
        >
          <Download size={16} strokeWidth={1.75} aria-hidden="true" />
          {hero.secondaryCta.label}
        </a>
      </div>

      <div className="mt-8 flex items-center gap-2">
        {socialLinks.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-surface text-muted transition-colors duration-150 hover:border-accent hover:text-accent"
          >
            <Icon className="size-4" />
          </a>
        ))}
      </div>
    </section>
  );
}
