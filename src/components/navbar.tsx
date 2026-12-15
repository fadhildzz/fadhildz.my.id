"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { navigation } from "@/data/portfolio";
import { CommandPalette } from "./command-palette";
import { ThemeToggle } from "./theme-toggle";

function subscribe() {
  return () => {};
}

let macCache: boolean | null = null;

function getIsMac() {
  if (macCache === null) {
    macCache = /Mac|iPhone|iPad|iPod/i.test(
      navigator.platform || navigator.userAgent,
    );
  }
  return macCache;
}

function getServerIsMac() {
  return false;
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  // OS-aware shortcut badge: the server snapshot is always false ("Ctrl K"),
  // so hydration is stable; macOS clients swap to "⌘K" after hydration.
  const isMac = useSyncExternalStore(subscribe, getIsMac, getServerIsMac);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md print:hidden">
        <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-6">
          <Link
            href="/"
            className="whitespace-nowrap text-sm font-semibold tracking-[-0.025em] text-foreground transition-colors duration-150 hover:text-accent sm:text-[0.9375rem]"
          >
            fadhildz.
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
            <Link
              href="/notes"
              className="text-sm text-muted transition-colors duration-150 hover:text-foreground"
            >
              Notes
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Open command menu"
              onClick={() => setIsPaletteOpen(true)}
              className="hidden h-9 items-center rounded-md border border-border bg-surface px-2.5 font-mono text-xs text-muted transition-colors duration-150 hover:border-accent hover:text-accent sm:inline-flex"
            >
              <span aria-hidden="true">{isMac ? "⌘K" : "Ctrl K"}</span>
            </button>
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
            <div className="mx-auto flex w-full max-w-5xl flex-col px-6 py-2">
              {navigation.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="border-b border-border py-3 text-sm text-muted transition-colors duration-150 hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
              <Link
                href="/notes"
                onClick={() => setIsOpen(false)}
                className="border-b border-border py-3 text-sm text-muted transition-colors duration-150 hover:text-foreground"
              >
                Notes
              </Link>
              <Link
                href="/cv"
                onClick={() => setIsOpen(false)}
                className="py-3 text-sm text-muted transition-colors duration-150 hover:text-foreground"
              >
                CV
              </Link>
            </div>
          </nav>
        ) : null}
      </header>
      <CommandPalette open={isPaletteOpen} onOpenChange={setIsPaletteOpen} />
    </>
  );
}
