"use client";

import { useState } from "react";
import type { FinFlowBenchmarkData } from "@/data/portfolio";

interface FinFlowBenchmarkProps {
  data: FinFlowBenchmarkData;
}

type BenchmarkMode = "baseline" | "outbox";

export function FinFlowBenchmark({ data }: FinFlowBenchmarkProps) {
  const [mode, setMode] = useState<BenchmarkMode>("outbox");

  return (
    <div className="mt-4 border border-[var(--rule)] bg-[var(--paper)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-3">
        <span className="eyebrow text-[var(--muted)]">
          k6 Fault-Tolerance Delta
        </span>

        <div
          role="group"
          aria-label="FinFlow benchmark mode"
          className="inline-flex border border-[var(--rule)] bg-[var(--surface)] p-0.5"
        >
          <button
            type="button"
            aria-pressed={mode === "baseline"}
            onClick={() => setMode("baseline")}
            className={`px-2.5 py-1 font-mono text-[11px] transition-colors ${
              mode === "baseline"
                ? "bg-[var(--ink)] text-[var(--surface)]"
                : "text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            Baseline
          </button>
          <button
            type="button"
            aria-pressed={mode === "outbox"}
            onClick={() => setMode("outbox")}
            className={`px-2.5 py-1 font-mono text-[11px] transition-colors ${
              mode === "outbox"
                ? "bg-[var(--accent)] text-[var(--surface)]"
                : "text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            Outbox + DLT
          </button>
        </div>
      </div>

      <p className="mt-2.5 font-mono text-[11px] text-[var(--copy)]">
        {mode === "baseline" ? data.baselineSummary : data.outboxSummary}
      </p>

      <div className="mt-3 space-y-3">
        {data.metrics.map((metric) => {
          const activeValue =
            mode === "baseline" ? metric.baseline : metric.outboxDlt;
          const activeRatio =
            mode === "baseline" ? metric.baselineRatio : metric.outboxDltRatio;
          const compareValue =
            mode === "baseline" ? metric.outboxDlt : metric.baseline;

          return (
            <div key={metric.label} className="space-y-1">
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="font-medium text-[var(--ink)]">
                  {metric.label}
                </span>
                <span className="font-mono font-medium tabular-nums text-[var(--accent)]">
                  {activeValue}
                </span>
              </div>

              <div className="h-2 w-full bg-[var(--surface)] border border-[var(--rule)] overflow-hidden">
                <div
                  className="h-full transition-all duration-200 ease-out"
                  style={{
                    width: `${Math.round(activeRatio * 100)}%`,
                    backgroundColor:
                      mode === "outbox" ? "var(--accent)" : "var(--ink)",
                  }}
                />
              </div>

              <div className="flex items-center justify-between font-mono text-[10px] text-[var(--muted)]">
                <span>{metric.note}</span>
                <span className="tabular-nums">
                  {mode === "baseline" ? "Outbox+DLT" : "Baseline"}:{" "}
                  {compareValue}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Drain + Coverage Verification Strip */}
      <dl className="mt-3.5 grid grid-cols-2 gap-2 border-t border-[var(--rule)] pt-3 sm:grid-cols-4">
        {data.drainFacts.map((fact) => (
          <div key={fact.label} className="bg-[var(--surface)] px-2.5 py-1.5 border border-[var(--rule)]">
            <dt className="font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--muted)]">
              {fact.label}
            </dt>
            <dd className="mt-0.5 font-mono text-xs font-medium tabular-nums text-[var(--ink)]">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Inline SVG Outbox / Kafka .DLT Flow Diagram */}
      <div className="mt-3.5 border-t border-[var(--rule)] pt-3">
        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)]">
          Transactional Outbox &amp; .DLT Isolation Flow
        </p>
        <svg
          viewBox="0 0 560 92"
          role="img"
          aria-label="Flow diagram: Postgres transaction writes to outbox table, SKIP LOCKED relay publishes to Kafka KRaft, Ledger consumer processes records or isolates poison pills to .DLT"
          className="h-auto w-full"
        >
          <defs>
            <marker
              id="finflow-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#1d4ed8" />
            </marker>
          </defs>

          <rect
            x="2"
            y="14"
            width="124"
            height="48"
            fill="#fafaf8"
            stroke="#111827"
            strokeWidth="1.2"
          />
          <text
            x="64"
            y="34"
            textAnchor="middle"
            fontSize="10"
            fontFamily="var(--font-mono)"
            fill="#111827"
            fontWeight="600"
          >
            PostgreSQL 16
          </text>
          <text
            x="64"
            y="49"
            textAnchor="middle"
            fontSize="9"
            fontFamily="var(--font-mono)"
            fill="#475569"
          >
            tx + outbox row
          </text>

          <line
            x1="126"
            y1="38"
            x2="152"
            y2="38"
            stroke="#1d4ed8"
            strokeWidth="1.4"
            markerEnd="url(#finflow-arrow)"
          />

          <rect
            x="154"
            y="14"
            width="126"
            height="48"
            fill="#eff4ff"
            stroke="#1d4ed8"
            strokeWidth="1.2"
          />
          <text
            x="217"
            y="34"
            textAnchor="middle"
            fontSize="10"
            fontFamily="var(--font-mono)"
            fill="#111827"
            fontWeight="600"
          >
            Outbox Relay
          </text>
          <text
            x="217"
            y="49"
            textAnchor="middle"
            fontSize="8.5"
            fontFamily="var(--font-mono)"
            fill="#1d4ed8"
          >
            SKIP LOCKED poll
          </text>

          <line
            x1="280"
            y1="38"
            x2="306"
            y2="38"
            stroke="#1d4ed8"
            strokeWidth="1.4"
            markerEnd="url(#finflow-arrow)"
          />

          <rect
            x="308"
            y="14"
            width="104"
            height="48"
            fill="#fafaf8"
            stroke="#111827"
            strokeWidth="1.2"
          />
          <text
            x="360"
            y="34"
            textAnchor="middle"
            fontSize="10"
            fontFamily="var(--font-mono)"
            fill="#111827"
            fontWeight="600"
          >
            Kafka KRaft
          </text>
          <text
            x="360"
            y="49"
            textAnchor="middle"
            fontSize="9"
            fontFamily="var(--font-mono)"
            fill="#475569"
          >
            AckMode.RECORD
          </text>

          <line
            x1="412"
            y1="38"
            x2="438"
            y2="38"
            stroke="#1d4ed8"
            strokeWidth="1.4"
            markerEnd="url(#finflow-arrow)"
          />

          <rect
            x="440"
            y="6"
            width="118"
            height="34"
            fill="#fafaf8"
            stroke="#111827"
            strokeWidth="1.2"
          />
          <text
            x="499"
            y="27"
            textAnchor="middle"
            fontSize="9.5"
            fontFamily="var(--font-mono)"
            fill="#111827"
            fontWeight="600"
          >
            Ledger Service
          </text>

          <rect
            x="440"
            y="50"
            width="118"
            height="32"
            fill="#eff4ff"
            stroke="#1d4ed8"
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />
          <text
            x="499"
            y="70"
            textAnchor="middle"
            fontSize="9.5"
            fontFamily="var(--font-mono)"
            fill="#1d4ed8"
            fontWeight="600"
          >
            .DLT Isolation
          </text>
        </svg>
      </div>
    </div>
  );
}
