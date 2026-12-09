"use client";

import { ArrowUpRight, Copy } from "lucide-react";
import { IDENTITY } from "@/data/portfolio";
import { useToast } from "./ToastProvider";

export function ContactFooter() {
  const { showToast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      showToast(`Copied ${IDENTITY.email}`);
    } catch {
      showToast(IDENTITY.email);
    }
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="pt-12 pb-16"
    >
      <p className="eyebrow text-[var(--muted)]">04 / Contact</p>
      <h2
        id="contact-heading"
        className="mt-1.5 text-[clamp(1.65rem,3vw,2.1rem)] leading-[1.18] text-[var(--ink)]"
      >
        Direct Correspondence
      </h2>

      <div className="mt-6 space-y-2.5 text-sm text-[var(--copy)]">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${IDENTITY.email}`}
            className="font-mono text-sm font-medium text-[var(--ink)] underline decoration-[var(--accent)] underline-offset-4 transition-colors hover:text-[var(--accent)]"
          >
            {IDENTITY.email}
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 border border-[var(--rule)] bg-[var(--paper)] px-2 py-0.5 font-mono text-[11px] text-[var(--copy)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
          >
            <Copy className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
            <span>Copy</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs">
          <a
            href={IDENTITY.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[var(--copy)] hover:text-[var(--accent)]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
          <a
            href={IDENTITY.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[var(--copy)] hover:text-[var(--accent)]"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
          <a
            href={IDENTITY.links.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[var(--copy)] hover:text-[var(--accent)]"
          >
            <span>LeetCode</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
          <a
            href={IDENTITY.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[var(--copy)] hover:text-[var(--accent)]"
          >
            <span>Resume PDF</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>

        <p className="pt-2 font-mono text-xs text-[var(--muted)]">
          {IDENTITY.name} · {IDENTITY.location} · Press{" "}
          <kbd className="border border-[var(--rule)] bg-[var(--paper)] px-1.5 py-0.5 text-[10px] text-[var(--ink)]">
            ⌘K
          </kbd>{" "}
          /{" "}
          <kbd className="border border-[var(--rule)] bg-[var(--paper)] px-1.5 py-0.5 text-[10px] text-[var(--ink)]">
            Ctrl+K
          </kbd>{" "}
          to navigate or filter projects.
        </p>
      </div>
    </footer>
  );
}
