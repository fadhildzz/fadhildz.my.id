"use client";

import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const TOAST_EVENT = "portfolio:toast";
const TOAST_DURATION_MS = 2500;

interface ToastMessage {
  id: number;
  message: string;
}

export function showToast(message: string) {
  window.dispatchEvent(
    new CustomEvent<string>(TOAST_EVENT, { detail: message }),
  );
}

export function Toaster() {
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sequenceRef = useRef(0);

  useEffect(() => {
    function handleToast(event: Event) {
      const message =
        event instanceof CustomEvent ? String(event.detail ?? "") : "";
      if (!message) {
        return;
      }
      sequenceRef.current += 1;
      setToast({ id: sequenceRef.current, message });
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        setToast(null);
        timeoutRef.current = null;
      }, TOAST_DURATION_MS);
    }

    window.addEventListener(TOAST_EVENT, handleToast);
    return () => {
      window.removeEventListener(TOAST_EVENT, handleToast);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  if (!toast) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 right-5 z-[70] sm:bottom-6 sm:right-6"
    >
      <div
        key={toast.id}
        className="fade-up-in flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground"
      >
        <Check
          size={15}
          strokeWidth={1.75}
          aria-hidden="true"
          className="shrink-0 text-accent"
        />
        <span>{toast.message}</span>
      </div>
    </div>
  );
}
