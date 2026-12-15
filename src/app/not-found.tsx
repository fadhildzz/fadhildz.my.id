import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Not Found",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-24 sm:px-8">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] tabular-nums text-accent">
        404
      </p>
      <h1 className="mt-6 text-4xl font-semibold tracking-tight text-foreground">
        Page not found
      </h1>
      <p className="mt-4 max-w-md leading-relaxed text-muted">
        The page you are looking for does not exist.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-opacity duration-150 hover:opacity-90"
      >
        Back to home
      </Link>
    </main>
  );
}
