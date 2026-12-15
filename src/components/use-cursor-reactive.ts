"use client";

import { useEffect, useRef, type RefObject } from "react";

export const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

interface CursorReactiveHandlers {
  /** Offsets are relative to the element's top-left corner. */
  onMove: (element: HTMLElement, x: number, y: number, rect: DOMRect) => void;
  onLeave?: (element: HTMLElement) => void;
}

/**
 * Tracks pointer position over an element without any React re-renders.
 *
 * `pointermove` coordinates are coalesced through `requestAnimationFrame`
 * (at most one DOM write per frame) and handed to `onMove`, which writes
 * CSS custom properties / transforms directly on the element. The effect
 * stays completely inert unless the device has a fine pointer with hover
 * and the user has not asked for reduced motion; media changes flip the
 * gate live and reset the element via `onLeave`. All listeners and any
 * pending animation frame are cleaned up on unmount.
 */
export function useCursorReactive<T extends HTMLElement>(
  ref: RefObject<T | null>,
  handlers: CursorReactiveHandlers,
) {
  const handlersRef = useRef(handlers);

  useEffect(() => {
    handlersRef.current = handlers;
  });

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const finePointerQuery = window.matchMedia(FINE_POINTER_QUERY);
    const reducedMotionQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    let isEnabled = finePointerQuery.matches && !reducedMotionQuery.matches;
    let rafId: number | null = null;
    let pendingClientX = 0;
    let pendingClientY = 0;

    const flushPointerPosition = () => {
      rafId = null;
      if (!isEnabled) {
        return;
      }
      const rect = element.getBoundingClientRect();
      handlersRef.current.onMove(
        element,
        pendingClientX - rect.left,
        pendingClientY - rect.top,
        rect,
      );
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!isEnabled) {
        return;
      }
      pendingClientX = event.clientX;
      pendingClientY = event.clientY;
      if (rafId === null) {
        rafId = requestAnimationFrame(flushPointerPosition);
      }
    };

    const handlePointerLeave = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (isEnabled) {
        handlersRef.current.onLeave?.(element);
      }
    };

    const handleMediaChange = () => {
      const nextEnabled =
        finePointerQuery.matches && !reducedMotionQuery.matches;
      if (isEnabled && !nextEnabled) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        handlersRef.current.onLeave?.(element);
      }
      isEnabled = nextEnabled;
    };

    element.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    element.addEventListener("pointerleave", handlePointerLeave, {
      passive: true,
    });
    element.addEventListener("pointercancel", handlePointerLeave, {
      passive: true,
    });
    finePointerQuery.addEventListener("change", handleMediaChange);
    reducedMotionQuery.addEventListener("change", handleMediaChange);

    return () => {
      element.removeEventListener("pointermove", handlePointerMove);
      element.removeEventListener("pointerleave", handlePointerLeave);
      element.removeEventListener("pointercancel", handlePointerLeave);
      finePointerQuery.removeEventListener("change", handleMediaChange);
      reducedMotionQuery.removeEventListener("change", handleMediaChange);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [ref]);
}
