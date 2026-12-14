"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { navigation, profile } from "@/data/portfolio";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex h-14 w-full max-w-4xl items-center justify-between px-6">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-foreground transition-colors duration-150 hover:text-accent"
        >
          {profile.name}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {navigation.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors duration-150 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
            className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-surface text-foreground transition-colors duration-150 hover:border-accent hover:text-accent md:hidden"
          >
            {isOpen ? (
              <X size={16} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu size={16} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isOpen ? (
        <nav
          aria-label="Mobile"
          className="border-t border-border bg-background md:hidden"
        >
          <div className="mx-auto flex w-full max-w-4xl flex-col px-6 py-2">
            {navigation.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="border-b border-border py-3 text-sm text-muted transition-colors duration-150 last:border-b-0 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
