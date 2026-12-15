import { focus } from "@/data/portfolio";
import { Reveal } from "./reveal";
import { SpotlightCard } from "./spotlight-card";

export function FocusSection() {
  return (
    <section
      id="focus"
      aria-labelledby="focus-heading"
      className="scroll-mt-20 border-t border-border/60 py-16 sm:py-24"
    >
      <h2
        id="focus-heading"
        className="text-2xl font-semibold tracking-tight text-foreground"
      >
        {focus.heading}
      </h2>

      <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-5">
          <Reveal>
            <p className="max-w-md text-base leading-relaxed text-muted">
              {focus.philosophy}
            </p>
          </Reveal>
        </div>

        <div className="flex flex-col gap-4 md:col-span-7">
          {focus.areas.map((area, index) => (
            <Reveal key={area.title} delay={index * 70}>
              <SpotlightCard
                borderHighlight
                className="rounded-lg border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40"
              >
                <h3 className="text-base font-semibold tracking-tight text-foreground">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {area.description}
                </p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
