"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SYNCDOCS_LEAD, type SyncDocsTabContent } from "@/data/portfolio";

export function SyncDocsLeadCard() {
  const [activeTabId, setActiveTabId] =
    useState<SyncDocsTabContent["id"]>("overview");

  const activeTab =
    SYNCDOCS_LEAD.tabs.find((t) => t.id === activeTabId) ??
    SYNCDOCS_LEAD.tabs[0];

  return (
    <article
      aria-labelledby="syncdocs-title"
      className="border border-[var(--rule)] bg-[var(--surface)]"
    >
      {/* Inverted Header */}
      <div className="bg-[var(--ink)] px-6 py-5 text-[var(--surface)] sm:px-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="eyebrow text-[var(--accent-bright)]">
            {SYNCDOCS_LEAD.eyebrow}
          </span>
          <a
            href={SYNCDOCS_LEAD.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-[var(--surface)]/90 underline decoration-[var(--accent-bright)]/60 underline-offset-4 transition-colors hover:text-[var(--accent-bright)]"
          >
            <span>github.com/ladsad/SyncDocs</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <h3
          id="syncdocs-title"
          className="mt-2.5 font-serif text-[clamp(1.65rem,3vw,2.15rem)] font-normal leading-[1.16] tracking-[-0.01em] text-[var(--surface)]"
        >
          {SYNCDOCS_LEAD.title}
        </h3>

        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--surface)]/80">
          {SYNCDOCS_LEAD.subtitle}
        </p>
      </div>

      {/* Tab Strip */}
      <div
        role="tablist"
        aria-label="SyncDocs technical breakdown"
        className="no-scrollbar flex items-center gap-6 overflow-x-auto border-b border-[var(--rule)] bg-[var(--paper)] px-6 sm:px-7"
      >
        {SYNCDOCS_LEAD.tabs.map((tab) => {
          const isSelected = tab.id === activeTabId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`syncdocs-panel-${tab.id}`}
              id={`syncdocs-tab-${tab.id}`}
              onClick={() => setActiveTabId(tab.id)}
              className={`relative whitespace-nowrap py-3 font-mono text-xs tracking-[0.04em] transition-colors ${
                isSelected
                  ? "font-medium text-[var(--ink)]"
                  : "text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {tab.label}
              {isSelected ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--accent)]"
                />
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Body + 3-Surface Schematic */}
      <div className="grid grid-cols-1 gap-6 p-6 sm:p-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            role="tabpanel"
            id={`syncdocs-panel-${activeTab.id}`}
            aria-labelledby={`syncdocs-tab-${activeTab.id}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="min-w-0"
          >
            <p className="text-[15px] font-medium leading-relaxed text-[var(--ink)]">
              {activeTab.lead}
            </p>
            <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[var(--copy)]">
              {activeTab.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>

        {/* Clean Split-Pane Schematic of the 3 Editing Surfaces */}
        <div className="min-w-0 border border-[var(--rule)] bg-[var(--paper)] p-4">
          <div className="flex items-center justify-between border-b border-[var(--rule)] pb-2.5">
            <span className="eyebrow text-[var(--muted)]">
              Shared Yjs CRDT Core
            </span>
            <span className="font-mono text-[11px] text-[var(--accent)]">
              AES-256-GCM Broadcast
            </span>
          </div>

          <div className="mt-3 space-y-2">
            {SYNCDOCS_LEAD.surfaces.map((surface, idx) => (
              <div
                key={surface.id}
                className="border border-[var(--rule)] bg-[var(--surface)] px-3 py-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium text-[var(--ink)]">
                    0{idx + 1} · {surface.name}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--muted)]">
                    {surface.engine}
                  </span>
                </div>
                <p className="mt-1 truncate font-mono text-[11px] text-[var(--copy)]">
                  {surface.sampleLine}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--rule)] pt-2.5 font-mono text-[11px] text-[var(--muted)]">
            <span>sync-step-1 / sync-step-2</span>
            <span className="text-[var(--ink)]">5/5 smoke tests</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 border-t border-[var(--rule)] px-6 py-3.5 sm:px-7">
        {SYNCDOCS_LEAD.stack.map((tech) => (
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
