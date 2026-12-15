"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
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
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";
  // OS-aware shortcut badge: the server snapshot is always false ("Ctrl K"),
  // so hydration is stable; macOS clients swap to "⌘K" after hydration.
  const isMac = useSyncExternalStore(subscribe, getIsMac, getServerIsMac);

  useEffect(() => {
    if (!isHome || !("IntersectionObserver" in window)) {
      return;
    }

    const sections = navigation
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);
    if (sections.length === 0) {
      return;
    }

    const visibleIds = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleIds.add(entry.target.id);
          } else {
            visibleIds.delete(entry.target.id);
          }
        }
        const current = navigation.find((link) =>
          visibleIds.has(link.href.slice(1)),
        );
        setActiveHref(current ? current.href : null);
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md print:hidden">
        <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-6 sm:px-8">
          <Link
            href="/"
            className="whitespace-nowrap text-sm font-semibold tracking-[-0.025em] text-foreground transition-colors duration-150 hover:text-accent sm:text-[0.9375rem]"
          >
            fadhildz.
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
            {navigation.map((link) => {
              const isActive = isHome && activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={isHome ? link.href : `/${link.href}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => {
                    if (isHome) {
                      setActiveHref(link.href);
                    }
                  }}
                  className={`relative py-1 text-sm transition-colors duration-150 ${
                    isActive
                      ? "text-foreground"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-200 ease-out ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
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
            <div className="mx-auto flex w-full max-w-5xl flex-col px-6 py-2 sm:px-8">
              {navigation.map((link) => {
                const isActive = isHome && activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={isHome ? link.href : `/${link.href}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => {
                      if (isHome) {
                        setActiveHref(link.href);
                      }
                      setIsOpen(false);
                    }}
                    className={`border-b border-border/60 py-3 text-sm transition-colors duration-150 ${
                      isActive
                        ? "text-foreground"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <Link
                href="/notes"
                onClick={() => setIsOpen(false)}
                className="border-b border-border/60 py-3 text-sm text-muted transition-colors duration-150 hover:text-foreground"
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
