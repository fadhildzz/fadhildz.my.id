"use client";

import Link from "next/link";
import { useCallback, useRef, type ReactNode } from "react";
import { useCursorReactive } from "./use-cursor-reactive";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  /** Rendered as a Next.js link when `href` is provided. */
  href?: string;
  /** Element rendered when no `href` is provided. Defaults to `div`. */
  as?: "div" | "article";
  /** Also light the 1px border ring under the cursor (standalone cards). */
  borderHighlight?: boolean;
}

/**
 * Card surface with a cursor-following radial highlight. Pointer position
 * is written straight to `--card-x` / `--card-y` custom properties (one
 * rAF-throttled update per frame, never via React state), so moving the
 * mouse costs no re-renders. The highlight fades in/out through the
 * `data-cursor-active` opacity transition defined in `globals.css`.
 */
export function SpotlightCard({
  children,
  className = "",
  href,
  as = "div",
  borderHighlight = false,
}: SpotlightCardProps) {
  const elementRef = useRef<HTMLElement | null>(null);
  const setElementRef = useCallback((node: HTMLElement | null) => {
    elementRef.current = node;
  }, []);

  useCursorReactive(elementRef, {
    onMove: (element, x, y) => {
      element.style.setProperty("--card-x", `${x}px`);
      element.style.setProperty("--card-y", `${y}px`);
      element.dataset.cursorActive = "true";
    },
    onLeave: (element) => {
      element.dataset.cursorActive = "false";
    },
  });

  const classes = [
    "spotlight-card",
    borderHighlight ? "spotlight-card--border" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <Link ref={setElementRef} href={href} className={classes}>
        {children}
      </Link>
    );
  }

  const Tag = as;
  return (
    <Tag ref={setElementRef} className={classes}>
      {children}
    </Tag>
  );
}
