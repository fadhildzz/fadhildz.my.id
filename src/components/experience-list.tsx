import { experienceGroups } from "@/data/portfolio";
import { Reveal } from "./reveal";

export function ExperienceList() {
  return (
    <div className="flex flex-col gap-12">
      {experienceGroups.map((group) => (
        <div key={group.title}>
          <h3 className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-muted">
            {group.title}
          </h3>
          <ol className="mt-6 divide-y divide-border border-y border-border">
            {group.items.map((item, index) => (
              <li key={`${item.title}-${item.organization}`}>
                <Reveal delay={index * 70} className="py-6">
                  <div className="grid gap-2 md:grid-cols-12 md:gap-6">
                    <div className="md:col-span-4">
                      {item.period ? (
                        <p className="font-mono text-xs uppercase tracking-wide tabular-nums text-accent">
                          {item.period}
                        </p>
                      ) : null}
                      <p
                        className={`text-sm text-muted ${
                          item.period ? "mt-1.5" : ""
                        }`}
                      >
                        {item.organization}
                      </p>
                    </div>
                    <div className="md:col-span-8">
                      <h4 className="text-base font-medium text-foreground">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
