import { experience } from "@/data/portfolio";

export function ExperienceList() {
  return (
    <ol className="divide-y divide-border border-y border-border">
      {experience.map((item) => (
        <li key={`${item.title}-${item.organization}`}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-6">
            <h3 className="text-base font-medium text-foreground">{item.title}</h3>
            {item.period ? (
              <span className="font-mono text-xs uppercase tracking-wide text-accent">
                {item.period}
              </span>
            ) : null}
          </div>
          <p className="text-sm font-medium text-foreground">{item.organization}</p>
          <p className="mt-2 pb-6 text-sm leading-relaxed text-muted">
            {item.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
