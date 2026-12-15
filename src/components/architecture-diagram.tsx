interface BoxProps {
  x: number;
  y: number;
  width: number;
  height: number;
  title: string;
  lines?: string[];
}

function Box({ x, y, width, height, title, lines = [] }: BoxProps) {
  const centerX = x + width / 2;
  const titleY = y + height / 2 - (lines.length > 0 ? 6 : -5);

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={8}
        style={{ fill: "var(--surface)", stroke: "var(--border)" }}
        strokeWidth={1.25}
      />
      <text
        x={centerX}
        y={titleY}
        textAnchor="middle"
        fontSize={14}
        fontWeight={600}
        style={{ fill: "var(--foreground)", fontFamily: "var(--font-geist-sans), sans-serif", fontVariantNumeric: "tabular-nums" }}
      >
        {title}
      </text>
      {lines.map((line, index) => (
        <text
          key={line}
          x={centerX}
          y={titleY + 20 + index * 17}
          textAnchor="middle"
          fontSize={11}
          style={{ fill: "var(--muted)", fontFamily: "var(--font-geist-mono), monospace", fontVariantNumeric: "tabular-nums" }}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

function Arrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = 8;
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        strokeWidth={1.25}
        style={{ stroke: "var(--muted)", opacity: 0.35 }}
      />
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        strokeWidth={1.25}
        strokeLinecap="round"
        className="diagram-flow-line"
        style={{ stroke: "var(--accent)", opacity: 0.65 }}
      />
      <polygon
        style={{ fill: "var(--accent)", opacity: 0.75 }}
        points={[
          `${x2},${y2}`,
          `${x2 - head * Math.cos(angle - 0.42)},${y2 - head * Math.sin(angle - 0.42)}`,
          `${x2 - head * Math.cos(angle + 0.42)},${y2 - head * Math.sin(angle + 0.42)}`,
        ].join(" ")}
      />
    </g>
  );
}

function AuditBar({ y, children }: { y: number; children: string }) {
  return (
    <g>
      <rect
        x={8}
        y={y}
        width={764}
        height={44}
        rx={8}
        strokeDasharray="5 4"
        strokeWidth={1.25}
        className="diagram-audit-flow"
        style={{ fill: "none", stroke: "var(--muted)" }}
      />
      <text
        x={390}
        y={y + 27}
        textAnchor="middle"
        fontSize={12}
        style={{ fill: "var(--muted)", fontFamily: "var(--font-geist-mono), monospace", fontVariantNumeric: "tabular-nums" }}
      >
        {children}
      </text>
    </g>
  );
}

function SleepAiDiagram() {
  return (
    <svg
      viewBox="0 0 780 290"
      role="img"
      aria-label="SleepAI architecture: Next.js 16.5 form sends 12 inputs to a FastAPI Vercel Serverless endpoint, NumPy builds 24 features, a soft voting ensemble predicts, evaluated offline with StratifiedGroupKFold grouped by profile."
      className="h-auto w-full"
    >
      <title>SleepAI system architecture</title>
      <Box x={8} y={64} width={132} height={84} title="Next.js 16.5" lines={["12 raw inputs", "TypeScript form"]} />
      <Box x={164} y={64} width={132} height={84} title="FastAPI" lines={["Vercel Serverless", "inference API"]} />
      <Box x={320} y={64} width={132} height={84} title="NumPy features" lines={["12 → 24 features", "zero pandas"]} />
      <Box x={476} y={64} width={168} height={84} title="Soft Voting" lines={["RF + HistGB", "+ CalibratedSVC"]} />
      <Box x={668} y={64} width={104} height={84} title="Prediction" lines={["class + prob."]} />
      <Arrow x1={142} y1={106} x2={160} y2={106} />
      <Arrow x1={298} y1={106} x2={316} y2={106} />
      <Arrow x1={454} y1={106} x2={472} y2={106} />
      <Arrow x1={646} y1={106} x2={664} y2={106} />
      <AuditBar y={196}>
        Offline: StratifiedGroupKFold · groups = profile (109 unique) · 242 duplicates excluded from folds
      </AuditBar>
      <text
        x={390}
        y={40}
        textAnchor="middle"
        fontSize={11}
        style={{ fill: "var(--muted)", fontFamily: "var(--font-geist-mono), monospace", fontVariantNumeric: "tabular-nums" }}
      >
        REQUEST PATH — TYPESCRIPT FRONTEND → PYTHON SERVERLESS INFERENCE
      </text>
    </svg>
  );
}

function IeeeDiagram() {
  return (
    <svg
      viewBox="0 0 780 344"
      role="img"
      aria-label="IEEE 2026 BTS-I2C architecture: resume text branches into TF-IDF plus XGBoost and fine-tuned SBERT plus Ridge, calibrated late fusion blends them, and ranked job recommendations are produced under a 40-model fairness and leakage audit."
      className="h-auto w-full"
    >
      <title>IEEE 2026 BTS-I2C system architecture</title>
      <Box x={8} y={118} width={140} height={84} title="Resume text" lines={["CV document"]} />
      <Box x={212} y={28} width={172} height={80} title="TF-IDF + XGBoost" lines={["lexical signal", "weight 0.1"]} />
      <Box x={212} y={212} width={172} height={80} title="SBERT + Ridge" lines={["fine-tuned embeddings", "weight 0.9"]} />
      <Box x={452} y={118} width={160} height={84} title="Late fusion" lines={["calibrated blend", "0.1 · 0.9"]} />
      <Box x={640} y={118} width={132} height={84} title="Ranked jobs" lines={["top-k", "95.57% Hit@3"]} />
      <Arrow x1={150} y1={150} x2={206} y2={82} />
      <Arrow x1={150} y1={190} x2={206} y2={238} />
      <Arrow x1={386} y1={84} x2={446} y2={146} />
      <Arrow x1={386} y1={236} x2={446} y2={176} />
      <Arrow x1={614} y1={160} x2={636} y2={160} />
      <AuditBar y={292}>
        40-model CV benchmark · fairness &amp; leakage audit · 136.2 ms/CV warm median
      </AuditBar>
    </svg>
  );
}

function TkMedinaDiagram() {
  return (
    <svg
      viewBox="0 0 780 330"
      role="img"
      aria-label="TK Medina architecture: visitors and admins use a Next.js 16.5 portal backed by Prisma and Neon PostgreSQL, admin uploads go through sharp and WebP plus Cloudinary to the gallery, with HMAC-signed HTTP-only cookie auth protected by Cloudflare Turnstile."
      className="h-auto w-full"
    >
      <title>TK Medina system architecture</title>
      <Box x={8} y={24} width={140} height={80} title="Visitor" lines={["portal · PPDB form"]} />
      <Box x={172} y={24} width={180} height={80} title="Next.js 16.5" lines={["Cache Components", "Partial Prefetching"]} />
      <Box x={376} y={24} width={170} height={80} title="Prisma + Neon" lines={["PostgreSQL", "PPDB · CMS data"]} />
      <Box x={570} y={24} width={202} height={80} title="Admin CMS" lines={["ADMIN / TEACHER", "CSV export"]} />
      <Box x={172} y={152} width={180} height={80} title="Admin upload" lines={["gallery"]} />
      <Box x={376} y={152} width={196} height={80} title="sharp + WebP" lines={["Cloudinary pipeline", "~72% smaller"]} />
      <Box x={596} y={152} width={176} height={80} title="Gallery" lines={["207 photos · 31 albums"]} />
      <Arrow x1={150} y1={64} x2={168} y2={64} />
      <Arrow x1={354} y1={64} x2={372} y2={64} />
      <Arrow x1={548} y1={64} x2={566} y2={64} />
      <Arrow x1={262} y1={108} x2={262} y2={148} />
      <Arrow x1={354} y1={192} x2={372} y2={192} />
      <Arrow x1={574} y1={192} x2={592} y2={192} />
      <AuditBar y={262}>
        HMAC-signed HTTP-only cookies · ADMIN/TEACHER · Cloudflare Turnstile · tag revalidation
      </AuditBar>
    </svg>
  );
}

const captions: Record<string, string> = {
  sleepai: "Figure 1 — SleepAI request path and leakage-free grouped evaluation.",
  "nlp-resume-classification":
    "Figure 1 — Two-signal late fusion: lexical TF-IDF and semantic SBERT, blended after calibration.",
  "tk-medina":
    "Figure 1 — TK Medina portal, CMS, and image pipeline on Next.js 16.5 + Neon PostgreSQL.",
};

export function ArchitectureDiagram({ slug }: { slug: string }) {
  const Diagram =
    slug === "sleepai"
      ? SleepAiDiagram
      : slug === "nlp-resume-classification"
        ? IeeeDiagram
        : slug === "tk-medina"
          ? TkMedinaDiagram
          : null;

  if (!Diagram) {
    return null;
  }

  return (
    <figure className="mt-6 rounded-lg border border-border bg-surface/50 p-4 sm:p-6">
      <Diagram />
      <figcaption className="mt-4 text-center font-mono text-[11px] leading-relaxed text-muted">
        {captions[slug]}
      </figcaption>
    </figure>
  );
}
