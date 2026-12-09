import { EXPERIENCES } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[var(--rule)] py-12"
    >
      <p className="eyebrow text-[var(--muted)]">02 / Experience</p>
      <h2
        id="experience-heading"
        className="mt-1.5 text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.16] text-[var(--ink)]"
      >
        Engineering Internships
      </h2>

      <div className="mt-8 divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
        {EXPERIENCES.map((exp) => (
          <article key={`${exp.company}-${exp.period}`} className="py-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="font-serif text-xl font-normal text-[var(--ink)]">
                  {exp.company}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[var(--copy)]">
                  {exp.role}
                </p>
              </div>
              <span className="font-mono text-xs tabular-nums text-[var(--muted)]">
                {exp.period}
              </span>
            </div>

            <ul className="mt-3.5 space-y-2 text-[15px] leading-relaxed text-[var(--copy)]">
              {exp.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1 w-1 shrink-0 bg-[var(--accent)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {exp.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-[var(--rule)] bg-[var(--paper)] px-2 py-0.5 font-mono text-[11px] text-[var(--muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
