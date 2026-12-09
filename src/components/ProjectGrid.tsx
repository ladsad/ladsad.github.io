"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import {
  IDENTITY,
  PROJECT_FILTERS,
  PROJECTS,
  SYNCDOCS_LEAD,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { ConfoundrPreview } from "./ConfoundrPreview";
import { FinFlowBenchmark } from "./FinFlowBenchmark";
import { SyncDocsLeadCard } from "./SyncDocsLeadCard";

interface ProjectGridProps {
  activeFilter: ProjectCategory;
  onFilterChange: (category: ProjectCategory) => void;
}

function ProjectCard({ project }: { project: ProjectItem }) {
  const [expanded, setExpanded] = useState(false);

  const toggleLabel = project.benchmarks
    ? "Show benchmarks & details"
    : "Show details";

  return (
    <article
      aria-labelledby={`project-${project.id}`}
      className="flex min-w-0 flex-col justify-between py-6"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-xs font-medium tabular-nums text-[var(--accent)]">
            {project.index}
          </span>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-[var(--muted)] underline decoration-[var(--rule)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
          >
            <span>Repository</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <h3
          id={`project-${project.id}`}
          className="mt-2 font-serif text-2xl font-normal leading-[1.2] tracking-[-0.01em] text-[var(--ink)]"
        >
          {project.title}
        </h3>

        <p className="mt-1 font-mono text-xs text-[var(--muted)]">
          {project.subtitle}
        </p>

        <p className="mt-3 text-[15px] leading-relaxed text-[var(--copy)]">
          {project.summary}
        </p>

        {project.finflowBenchmark ? (
          <FinFlowBenchmark data={project.finflowBenchmark} />
        ) : null}

        {project.confoundrDiagnostics ? (
          <ConfoundrPreview diagnostics={project.confoundrDiagnostics} />
        ) : null}

        <div className="mt-4">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={`details-${project.id}`}
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink)] underline decoration-[var(--rule)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
          >
            <span>{expanded ? "Hide details" : toggleLabel}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-150 ${
                expanded ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          <AnimatePresence initial={false}>
            {expanded ? (
              <motion.div
                id={`details-${project.id}`}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="overflow-hidden"
              >
                <div className="mt-3 space-y-3 border-l-2 border-[var(--accent)] pl-3.5">
                  <ul className="space-y-2 text-sm leading-relaxed text-[var(--copy)]">
                    {project.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>

                  {project.benchmarks ? (
                    <dl className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
                      {project.benchmarks.map((item) => (
                        <div
                          key={item.label}
                          className="border border-[var(--rule)] bg-[var(--paper)] px-2.5 py-1.5"
                        >
                          <dt className="font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--muted)]">
                            {item.label}
                          </dt>
                          <dd className="mt-0.5 font-mono text-xs font-medium tabular-nums text-[var(--ink)]">
                            {item.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--rule)] pt-3">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="border border-[var(--rule)] bg-[var(--paper)] px-2 py-0.5 font-mono text-[11px] text-[var(--copy)]"
          >
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}

export function ProjectGrid({
  activeFilter,
  onFilterChange,
}: ProjectGridProps) {
  const showLead =
    activeFilter === "All" ||
    SYNCDOCS_LEAD.categories.includes(activeFilter);

  const visibleProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeFilter));

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-[var(--rule)] py-12"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-[var(--muted)]">01 / Selected Work</p>
          <h2
            id="work-heading"
            className="mt-1.5 text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.16] text-[var(--ink)]"
          >
            Engineered Systems &amp; Products
          </h2>
        </div>

        <div
          role="group"
          aria-label="Filter projects by domain"
          className="flex flex-wrap gap-1.5"
        >
          {PROJECT_FILTERS.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => onFilterChange(category)}
                className={`border px-3 py-1 font-mono text-xs transition-colors ${
                  isActive
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--surface)]"
                    : "border-[var(--rule)] bg-[var(--surface)] text-[var(--copy)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {showLead ? (
        <div className="mt-8">
          <SyncDocsLeadCard />
        </div>
      ) : null}

      <div className="mt-6 grid grid-cols-1 border-t border-[var(--rule)] md:grid-cols-2">
        {visibleProjects.map((project, index) => {
          const isRightCol = index % 2 === 1;
          const isSecondRowOrMore = index >= 2;
          return (
            <div
              key={project.id}
              className={`min-w-0 border-b border-[var(--rule)] ${
                isRightCol ? "md:border-l md:pl-7" : "md:pr-7"
              } ${isSecondRowOrMore ? "" : ""}`}
            >
              <ProjectCard project={project} />
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-end">
        <a
          href={IDENTITY.links.allRepos}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4 transition-colors hover:decoration-[var(--accent)]"
        >
          <span>View all repositories on GitHub</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
