"use client";

import { useEffect } from "react";
import {
  IDENTITY,
  TOC_SECTIONS,
  type TocSectionId,
} from "@/data/portfolio";

interface TableOfContentsProps {
  activeSection: TocSectionId;
  onActiveSectionChange: (id: TocSectionId) => void;
}

export function TableOfContents({
  activeSection,
  onActiveSectionChange,
}: TableOfContentsProps) {
  useEffect(() => {
    const elements = TOC_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const updateActive = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        onActiveSectionChange("contact");
        return;
      }

      const readingOffset = 120;
      let current: TocSectionId = elements[0].id as TocSectionId;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= readingOffset) {
          current = el.id as TocSectionId;
        }
      }
      onActiveSectionChange(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [onActiveSectionChange]);

  return (
    <aside
      aria-label="Table of contents"
      className="hidden min-[832px]:block sticky top-20 self-start"
    >
      <p className="eyebrow mb-3 text-[var(--muted)]">CONTENTS</p>
      <nav aria-label="Primary sections" className="border-l border-[var(--rule)]">
        <ul className="space-y-0.5">
          {TOC_SECTIONS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`-ml-[1px] flex items-center justify-between border-l-2 px-3 py-2 text-[13.5px] transition-colors duration-150 ${
                    isActive
                      ? "border-[var(--accent)] bg-[var(--accent-tint)] font-medium text-[var(--ink)]"
                      : "border-transparent text-[var(--muted)] hover:border-[var(--rule)] hover:text-[var(--ink)]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? "text-[var(--accent)]" : "text-[var(--muted)]"
                    }`}
                  >
                    {item.index}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-8 border-t border-[var(--rule)] pt-4 space-y-2 text-xs">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
          Quick Links
        </p>
        <div className="flex flex-col gap-1.5 font-mono text-xs">
          <a
            href={IDENTITY.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--copy)] hover:text-[var(--accent)]"
          >
            GitHub / ladsad ↗
          </a>
          <a
            href={IDENTITY.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--copy)] hover:text-[var(--accent)]"
          >
            LinkedIn ↗
          </a>
          <a
            href={IDENTITY.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--copy)] hover:text-[var(--accent)]"
          >
            Resume PDF ↗
          </a>
        </div>
      </div>
    </aside>
  );
}
