"use client";

import { useState } from "react";
import type { ConfoundrDiagnosticSample } from "@/data/portfolio";

interface ConfoundrPreviewProps {
  diagnostics: ConfoundrDiagnosticSample[];
}

export function ConfoundrPreview({ diagnostics }: ConfoundrPreviewProps) {
  const [selectedId, setSelectedId] =
    useState<ConfoundrDiagnosticSample["id"]>("TargetLeakage");

  const active =
    diagnostics.find((item) => item.id === selectedId) ?? diagnostics[0];

  return (
    <div className="mt-4 border border-[var(--rule)] bg-[var(--paper)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-2.5">
        <span className="eyebrow text-[var(--muted)]">
          Static CLI Audit Preview
        </span>

        <div
          role="tablist"
          aria-label="Confoundr diagnostic checks"
          className="flex flex-wrap gap-1"
        >
          {diagnostics.map((item) => {
            const isSelected = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(item.id)}
                className={`border px-2 py-1 font-mono text-[11px] transition-colors ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--callout)] font-medium text-[var(--accent)]"
                    : "border-[var(--rule)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-3 border border-[var(--rule)] bg-[var(--ink)] p-3 font-mono text-[11px] leading-relaxed text-[var(--surface)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-2">
          <span className="truncate text-[var(--accent-bright)]">
            $ {active.command}
          </span>
          <span className="shrink-0 text-[10px] uppercase tracking-[0.06em] text-white/80">
            {active.status}
          </span>
        </div>

        <ul className="mt-2 space-y-1 text-white/90">
          {active.findings.map((finding) => (
            <li key={finding} className="break-words">
              &gt; {finding}
            </li>
          ))}
        </ul>

        <p className="mt-2 border-t border-white/15 pt-2 text-[10.5px] text-[var(--accent-bright)]">
          fix: {active.recommendation}
        </p>
      </div>
    </div>
  );
}
