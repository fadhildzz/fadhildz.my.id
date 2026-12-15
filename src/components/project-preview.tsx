import { ArrowRight } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/data/portfolio";

function previewLabel(project: Project) {
  if (project.liveUrl) {
    try {
      return new URL(project.liveUrl).hostname;
    } catch {
      return project.slug;
    }
  }
  return project.category;
}

/**
 * Compact bespoke visual for a project without a screenshot in
 * `public/images/projects/` (currently the IEEE paper): a miniature of the
 * late-fusion architecture and its verified headline metrics, drawn only
 * from data already on the card / case study. Rendered with `role="img"`
 * so assistive tech gets one description instead of each fragment.
 */
function IeeePreviewVisual({ project }: { project: Project }) {
  return (
    <div
      role="img"
      aria-label="Hybrid late fusion miniature: resume text splits into TF-IDF plus XGBoost weighted 0.1 and fine-tuned SBERT plus Ridge weighted 0.9, calibrated and blended into top-k job recommendations — 83.10% test accuracy, 95.57% Hit@3, 136.2 ms per CV."
      className="flex h-full flex-col justify-between gap-4 bg-surface p-5 tabular-nums transition-transform duration-300 group-hover:scale-[1.02] sm:p-6"
    >
      <p className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
        <span>40-model benchmark</span>
        <span className="text-accent">Late fusion</span>
      </p>

      <div className="flex items-center gap-3">
        <span className="shrink-0 rounded-md border border-border bg-background px-2.5 py-2 text-center font-mono text-[10px] font-medium text-foreground">
          Resume
          <span className="block text-muted">text</span>
        </span>
        <ArrowRight
          size={14}
          strokeWidth={1.75}
          aria-hidden="true"
          className="shrink-0 text-muted"
        />
        <div className="min-w-0 flex-1 space-y-3">
          <div>
            <p className="flex items-center justify-between gap-2 font-mono text-[10px] text-foreground">
              <span className="truncate">TF-IDF + XGBoost</span>
              <span className="text-muted">0.1</span>
            </p>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-border">
              <div className="h-full w-[10%] rounded-full bg-muted/60" />
            </div>
          </div>
          <div>
            <p className="flex items-center justify-between gap-2 font-mono text-[10px] text-foreground">
              <span className="truncate">SBERT + Ridge</span>
              <span className="text-muted">0.9</span>
            </p>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-border">
              <div className="h-full w-[90%] rounded-full bg-accent" />
            </div>
          </div>
        </div>
        <ArrowRight
          size={14}
          strokeWidth={1.75}
          aria-hidden="true"
          className="shrink-0 text-muted"
        />
        <span className="shrink-0 rounded-md border border-border bg-background px-2.5 py-2 text-center font-mono text-[10px] font-medium text-foreground">
          Top-k
          <span className="block text-muted">jobs</span>
        </span>
      </div>

      <ul className="flex flex-wrap gap-x-4 gap-y-1 border-t border-border pt-3 font-mono text-[10px] text-muted">
        {project.metrics.map((metric) => (
          <li key={metric}>{metric}</li>
        ))}
      </ul>
    </div>
  );
}

/** Generic metric visual for any future project without a screenshot. */
function MetricPreviewVisual({ project }: { project: Project }) {
  return (
    <div
      role="img"
      aria-label={`${project.title} — ${project.metrics.join(", ")}`}
      className="flex h-full flex-col justify-between gap-4 bg-surface p-5 tabular-nums transition-transform duration-300 group-hover:scale-[1.02] sm:p-6"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
        {project.category}
      </p>
      <ul className="grid grid-cols-2 gap-3">
        {project.metrics.map((metric) => (
          <li
            key={metric}
            className="rounded-md border border-border bg-background px-3 py-2.5 font-mono text-[11px] text-foreground"
          >
            {metric}
          </li>
        ))}
      </ul>
    </div>
  );
}

interface ProjectPreviewProps {
  project: Project;
  sizes: string;
  /**
   * Home cards only (two screenshot thumbnails total): load eagerly so the
   * frame is never blank before scrolling or in a full-page capture. The
   * screenshot files themselves are valid — a lazy image below the fold
   * simply has not loaded yet and shows the empty `bg-surface` frame.
   */
  eager?: boolean;
}

/**
 * Minimal browser/editorial frame shared by the home cards and the case
 * study showcase. The `aspect-[16/10]` box is the layout anchor (with
 * `fill` images inside it), so the frame holds its exact height before
 * any image bytes arrive — zero layout shift. Projects without a file in
 * `public/images/projects/` get the bespoke visual above instead of a
 * broken or stock image, keeping every card the same height.
 */
export function ProjectPreview({ project, sizes, eager = false }: ProjectPreviewProps) {
  return (
    <figure className="group overflow-hidden rounded-lg border border-border bg-background">
      <div
        aria-hidden="true"
        className="flex items-center gap-1.5 border-b border-border bg-surface px-3 py-2"
      >
        <span className="size-2 rounded-full border border-border bg-background" />
        <span className="size-2 rounded-full border border-border bg-background" />
        <span className="size-2 rounded-full border border-border bg-background" />
        <span className="ml-2 truncate font-mono text-[10px] text-muted">
          {previewLabel(project)}
        </span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt ?? `${project.title} screenshot`}
            fill
            loading={eager ? "eager" : "lazy"}
            sizes={sizes}
            className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : project.slug === "nlp-resume-classification" ? (
          <IeeePreviewVisual project={project} />
        ) : (
          <MetricPreviewVisual project={project} />
        )}
      </div>
    </figure>
  );
}
