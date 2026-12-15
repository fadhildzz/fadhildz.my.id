import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { copyrightYear, profile } from "@/data/portfolio";
import { GithubIcon } from "./social-icons";

const nameParts = profile.name.split(" ");
const nameLineOne = nameParts[0];
const nameLineTwo = nameParts.slice(1).join(" ");

export function Footer() {
  return (
    <footer className="border-t border-border/60 print:hidden">
      <div className="mx-auto w-full max-w-5xl px-6 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="display-name text-[clamp(1.75rem,5vw,3rem)] text-foreground">
              <span className="block">{nameLineOne}</span>{" "}
              <span className="block">{nameLineTwo}</span>
            </p>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              {profile.role}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/notes"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:text-foreground"
            >
              Notes
            </Link>
            <Link
              href="/cv"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:text-foreground"
            >
              CV
            </Link>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:text-foreground"
            >
              GitHub
              <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:text-foreground"
            >
              LinkedIn
              <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:text-foreground"
            >
              Email
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border/60 pt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">© {copyrightYear} · All rights reserved</p>
          <a
            href={profile.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-foreground"
          >
            <GithubIcon className="size-3.5" />
            Source
          </a>
        </div>
      </div>
    </footer>
  );
}
