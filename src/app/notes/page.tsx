import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { engineeringNotes } from "@/data/notes";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Engineering Notes",
  description:
    "Short, high-signal technical write-ups on leakage-free ML evaluation and serverless ML deployment.",
  openGraph: {
    title: `Engineering Notes | ${profile.name}`,
    description:
      "Short, high-signal technical write-ups on leakage-free ML evaluation and serverless ML deployment.",
    url: `${profile.domain}/notes`,
    siteName: profile.name,
    type: "website",
  },
};

export default function NotesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl px-6 sm:px-8">
        <div className="py-12 sm:py-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            Engineering Notes
          </p>
          <h1 className="mt-3 text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
            Notes
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">
            Short write-ups from production systems — evaluation mistakes, deployment
            trade-offs, and the fixes that held up.
          </p>

          <ul className="mt-12 divide-y divide-border/80 border-y border-border/80">
            {engineeringNotes.map((note, index) => (
              <li key={note.slug}>
                <Link
                  href={`/notes/${note.slug}`}
                  className="group flex items-start justify-between gap-4 py-6"
                >
                  <span>
                    <span className="font-mono text-xs tabular-nums text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-2 block text-xl font-semibold tracking-tight text-foreground transition-colors duration-150 group-hover:text-accent">
                      {note.title}
                    </span>
                    <span className="mt-2 block max-w-2xl text-sm leading-relaxed text-muted">
                      {note.summary}
                    </span>
                    <span className="mt-3 block font-mono text-xs tabular-nums text-muted">
                      {note.readingTime} · {note.tags.join(" · ")}
                    </span>
                  </span>
                  <ArrowRight
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="mt-1.5 shrink-0 text-muted transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
}
