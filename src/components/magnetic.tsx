"use client";

import { useRef, type ReactNode } from "react";
import { useCursorReactive } from "./use-cursor-reactive";

interface MagneticProps {
  children: ReactNode;
  className?: string;
  href: string;
  target?: string;
  rel?: string;
}

/** Maximum magnetic offset in pixels — deliberately barely-there. */
const MAX_OFFSET_PX = 3;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Primary CTA anchor with a gentle magnetic pull toward the cursor.
 * The offset (max 3px, easing the cursor's distance from centre) is
 * written directly as a `translate3d(...)` transform from the
 * rAF-throttled pointer handler — no React state, no re-renders. On
 * `pointerleave` the transform springs back to `0` with a soft overshoot
 * easing; the short follow transition while hovering keeps the pull
 * smooth and GPU-composited.
 */
export function Magnetic({
  children,
  className = "",
  href,
  target,
  rel,
}: MagneticProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  useCursorReactive(ref, {
    onMove: (element, x, y, rect) => {
      const halfWidth = rect.width / 2 || 1;
      const halfHeight = rect.height / 2 || 1;
      const offsetX = clamp(
        ((x - halfWidth) / halfWidth) * MAX_OFFSET_PX,
        -MAX_OFFSET_PX,
        MAX_OFFSET_PX,
      );
      const offsetY = clamp(
        ((y - halfHeight) / halfHeight) * MAX_OFFSET_PX,
        -MAX_OFFSET_PX,
        MAX_OFFSET_PX,
      );
      element.style.transition =
        "transform 120ms ease-out, opacity 200ms ease, scale 200ms ease";
      element.style.transform = `translate3d(${offsetX.toFixed(2)}px, ${offsetY.toFixed(2)}px, 0)`;
    },
    onLeave: (element) => {
      element.style.transition =
        "transform 380ms cubic-bezier(0.34, 1.4, 0.64, 1), opacity 200ms ease, scale 200ms ease";
      element.style.transform = "translate3d(0px, 0px, 0)";
    },
  });

  return (
    <a
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      className={["magnetic", className].filter(Boolean).join(" ")}
    >
      {children}
    </a>
  );
}
