"use client";

import { ArrowUpRight, Command } from "lucide-react";
import { IDENTITY, TOC_SECTIONS, type TocSectionId } from "@/data/portfolio";

interface TopBarProps {
  activeSection: TocSectionId;
  onOpenPalette: () => void;
  paletteButtonRef: React.RefObject<HTMLButtonElement | null>;
}

export function TopBar({
  activeSection,
  onOpenPalette,
  paletteButtonRef,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--rule)] bg-[var(--surface)]/95 backdrop-blur-sm">
      <div className="editorial-container flex h-14 items-center justify-between gap-4">
        <a
          href="#overview"
          className="flex items-center gap-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
        >
          <span className="font-mono text-xs tracking-[0.08em] uppercase text-[var(--accent)]">
            SK
          </span>
          <span className="hidden sm:inline text-[var(--rule)]">/</span>
          <span className="hidden sm:inline font-mono text-xs tracking-[0.06em] uppercase text-[var(--muted)]">
            Technical Monograph
          </span>
        </a>

        <nav
          aria-label="Mobile section navigation"
          className="no-scrollbar flex items-center gap-3 overflow-x-auto min-[832px]:hidden"
        >
          {TOC_SECTIONS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`whitespace-nowrap font-mono text-[11px] tracking-[0.06em] uppercase transition-colors ${
                  isActive
                    ? "text-[var(--accent)] underline decoration-[var(--accent)] underline-offset-4"
                    : "text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={IDENTITY.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 border border-[var(--rule)] bg-[var(--surface)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--muted)]" aria-hidden="true" />
          </a>

          <button
            ref={paletteButtonRef}
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="inline-flex items-center gap-2 border border-[var(--rule)] bg-[var(--paper)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--callout)]"
          >
            <Command className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span className="hidden sm:inline text-[var(--copy)]">Jump</span>
            <kbd className="border border-[var(--rule)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] leading-none text-[var(--muted)]">
              ⌘K
            </kbd>
          </button>
        </div>
      </div>
    </header>
  );
}
