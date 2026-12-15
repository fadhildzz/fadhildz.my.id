"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-opacity duration-150 hover:opacity-90 print:hidden"
    >
      <Printer size={16} strokeWidth={1.75} aria-hidden="true" />
      Print / Save PDF
    </button>
  );
}
