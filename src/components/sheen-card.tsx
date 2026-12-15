"use client";

import { useRef, type ReactNode } from "react";
import { useCursorReactive } from "./use-cursor-reactive";

interface SheenCardProps {
  children: ReactNode;
  className?: string;
}

export function SheenCard({ children, className = "" }: SheenCardProps) {
  const ref = useRef<HTMLElement>(null);

  useCursorReactive(ref, {
    onMove: (element, x, y) => {
      element.style.setProperty("--mx", `${x.toFixed(1)}px`);
      element.style.setProperty("--my", `${y.toFixed(1)}px`);
      element.dataset.sheenActive = "true";
    },
    onLeave: (element) => {
      element.dataset.sheenActive = "false";
    },
  });

  return (
    <article ref={ref} className={`sheen-card ${className}`.trim()}>
      {children}
    </article>
  );
}
