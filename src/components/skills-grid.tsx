import { skillCategories } from "@/data/portfolio";

export function SkillsGrid() {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {skillCategories.map((category) => (
        <div key={category.title}>
          <h3 className="text-sm font-semibold tracking-tight text-foreground">
            {category.title}
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {category.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-xs text-muted"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
