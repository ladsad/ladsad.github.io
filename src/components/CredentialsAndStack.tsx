import { CREDENTIALS, EDUCATION, STACK_GROUPS } from "@/data/portfolio";

export function CredentialsAndStack() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="border-b border-[var(--rule)] py-12"
    >
      <p className="eyebrow text-[var(--muted)]">03 / Credentials &amp; Stack</p>
      <h2
        id="credentials-heading"
        className="mt-1.5 text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.16] text-[var(--ink)]"
      >
        Education, Recognition &amp; Technical Stack
      </h2>

      {/* Cobalt Callout Box */}
      <div className="mt-8 border border-[var(--rule)] border-l-4 border-l-[var(--accent)] bg-[var(--callout)] p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--rule)] pb-4">
          <div>
            <p className="eyebrow text-[var(--accent)]">Education</p>
            <h3 className="mt-1 font-serif text-xl font-normal text-[var(--ink)]">
              {EDUCATION.degree} — {EDUCATION.institution}
            </h3>
          </div>
          <div className="text-left sm:text-right">
            <p className="font-mono text-sm font-medium tabular-nums text-[var(--ink)]">
              {EDUCATION.cgpa}
            </p>
            <p className="font-mono text-xs text-[var(--muted)]">
              {EDUCATION.graduation}
            </p>
          </div>
        </div>

        <div className="mt-4">
          <p className="eyebrow mb-3 text-[var(--muted)]">
            Certifications &amp; Competitive Recognition
          </p>
          <ul className="divide-y divide-[var(--rule)]">
            {CREDENTIALS.map((cred) => (
              <li
                key={`${cred.title}-${cred.year}`}
                className="flex flex-wrap items-baseline justify-between gap-2 py-2.5 text-sm"
              >
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--accent)]">
                    {cred.category}
                  </span>
                  <span className="font-medium text-[var(--ink)]">
                    {cred.title}
                  </span>
                  <span className="text-[var(--copy)]">
                    — {cred.issuerOrEvent}
                  </span>
                </div>
                <span className="font-mono text-xs tabular-nums text-[var(--muted)]">
                  {cred.year}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Grouped Stack Table */}
      <div className="mt-10">
        <p className="eyebrow mb-3 text-[var(--muted)]">
          Technical Inventory
        </p>
        <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
          {STACK_GROUPS.map((row) => (
            <div
              key={row.group}
              className="grid grid-cols-1 gap-2 py-3.5 sm:grid-cols-[12.5rem_minmax(0,1fr)] sm:gap-6"
            >
              <div className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[var(--ink)]">
                {row.group}
              </div>
              <div className="text-sm leading-relaxed text-[var(--copy)]">
                {row.items.join(" · ")}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
