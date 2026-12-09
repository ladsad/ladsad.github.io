"use client";

import { ArrowUpRight, Copy } from "lucide-react";
import { HERO_METRICS, IDENTITY } from "@/data/portfolio";
import { useToast } from "./ToastProvider";

export function HeroOverview() {
  const { showToast } = useToast();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      showToast(`Copied ${IDENTITY.email}`);
    } catch {
      showToast(IDENTITY.email);
    }
  };

  return (
    <section
      id="overview"
      aria-labelledby="overview-heading"
      className="border-b border-[var(--rule)] pb-12 pt-2"
    >
      <p className="eyebrow mb-4 text-[var(--accent)]">
        {IDENTITY.location} · Portfolio Monograph
      </p>

      <h1
        id="overview-heading"
        className="text-[clamp(2.15rem,4.4vw,3.35rem)] leading-[1.12] text-[var(--ink)]"
      >
        {IDENTITY.name}
      </h1>

      <p className="mt-3 max-w-2xl text-[18px] font-medium leading-[1.5] text-[var(--ink)]">
        {IDENTITY.headline}
      </p>

      <p className="mt-3 max-w-2xl text-[16px] leading-[1.6] text-[var(--copy)]">
        {IDENTITY.leadCopy}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5">
        <a
          href={IDENTITY.links.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 bg-[var(--ink)] px-4 py-2 font-mono text-xs font-medium text-[var(--surface)] transition-colors hover:bg-[var(--accent)]"
        >
          <span>Resume PDF</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-1.5 border border-[var(--rule)] bg-[var(--paper)] px-3.5 py-2 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
        >
          <Copy className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          <span>{IDENTITY.email}</span>
        </button>

        <div className="flex items-center gap-4 font-mono text-xs text-[var(--muted)]">
          <a
            href={IDENTITY.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--copy)] underline decoration-[var(--rule)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
          >
            GitHub
          </a>
          <a
            href={IDENTITY.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--copy)] underline decoration-[var(--rule)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
          >
            LinkedIn
          </a>
          <a
            href={IDENTITY.links.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--copy)] underline decoration-[var(--rule)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
          >
            LeetCode
          </a>
        </div>
      </div>

      <dl className="mt-10 grid grid-cols-1 border-t border-[var(--rule)] sm:grid-cols-3">
        {HERO_METRICS.map((metric, idx) => (
          <div
            key={metric.label}
            className={`pt-4 pb-1 sm:py-4 ${
              idx > 0
                ? "border-t border-[var(--rule)] sm:border-t-0 sm:border-l sm:pl-5"
                : ""
            } ${idx < 2 ? "sm:pr-5" : ""}`}
          >
            <dt className="eyebrow text-[var(--muted)]">{metric.label}</dt>
            <dd className="mt-1.5 font-mono text-lg font-medium tabular-nums text-[var(--ink)]">
              {metric.value}
            </dd>
            <dd className="mt-1 text-xs leading-relaxed text-[var(--copy)]">
              {metric.context}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
