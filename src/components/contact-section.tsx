"use client";

import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import { GithubIcon, KaggleIcon, LinkedinIcon } from "./social-icons";

const socialLinks = [
  { label: "GitHub", href: profile.github, Icon: GithubIcon },
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon },
  { label: "Kaggle", href: profile.kaggle, Icon: KaggleIcon },
];

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div>
      <p className="text-sm leading-relaxed text-muted">
        {profile.role} — {profile.location}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 font-mono text-sm text-foreground transition-colors duration-150 hover:border-accent hover:text-accent"
          aria-live="polite"
        >
          {copied ? (
            <Check size={16} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Copy size={16} strokeWidth={1.75} aria-hidden="true" />
          )}
          {copied ? "Copied" : profile.email}
        </button>

        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-white transition-opacity duration-150 hover:opacity-90"
        >
          <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
          Send email
        </a>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        {socialLinks.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm text-muted transition-colors duration-150 hover:border-accent hover:text-accent"
          >
            <Icon className="size-4" />
            {label}
            <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}
