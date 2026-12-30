"use client";

import * as React from "react";
import { useInView } from "framer-motion";
import { useReducedSafe as useReducedMotion } from "../fx/use-reduced";
import { cn } from "../ui/cn";
import { SectionHeader } from "../ui/section-header";
import { SectionDivider } from "../ui/section-divider";
import { RevealUp } from "../motion/reveal-up";
import { SectionBackground } from "../ui/section-background";

export interface AgentGroup {
  readonly id: string;
  readonly label: string;
  readonly description: string;
  readonly sampleAgents: readonly string[];
}

export interface AgentGroupsProps {
  eyebrow: string;
  title: string;
  titleMuted: string;
  intro: string;
  groups: readonly AgentGroup[];
  className?: string;
}

export function AgentGroups({
  eyebrow,
  title,
  titleMuted,
  intro,
  groups,
  className,
}: AgentGroupsProps) {
  return (
    <section
      className={cn(
        "relative py-24 md:py-32 border-t border-border",
        className,
      )}
    >
      <SectionDivider />
      <SectionBackground variant="default" />
      <div className="mx-auto max-w-6xl px-6">
        <RevealUp className="mb-16">
          <SectionHeader
            eyebrow={eyebrow}
            title={
              <>
                {title}{" "}
                <span className="text-fg-dim">{titleMuted}</span>
              </>
            }
            description={intro}
            align="left"
          />
        </RevealUp>

        {/* Cellular "drawing-board" grid — adjacent cells share internal
            border-cell rules; no gaps, no per-card shadow.
            Each cell reveals on its own (data-fx staggers them). */}
        <div className="overflow-hidden rounded-md border border-border-cell">
          <div className="-mb-px -mr-px grid grid-cols-1 md:grid-cols-2">
            {groups.map((g, i) => (
              <div key={g.id} data-fx="up" className="flex">
                <GroupCell group={g} index={i} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── One area = three agents handing work to each other ─────────────────────
   Hover / keyboard focus (or a tap) runs the hand-off: the first agent works,
   a signal travels down the connector, the next one takes over. It also plays
   once when the cell scrolls into view, so touch visitors see it too. */

const STEP = 620; // ms per hand-off
const ROW = 36; // px — fixed row height so the connector geometry is exact

function GroupCell({ group: g, index }: { group: AgentGroup; index: number }) {
  const reduce = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const n = g.sampleAgents.length;
  // -1 = at rest · 0..n-1 = that agent is working · n = the chain has finished
  const [phase, setPhase] = React.useState(-1);
  const timers = React.useRef<number[]>([]);
  const held = React.useRef(false);

  const clear = React.useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }, []);

  const play = React.useCallback(() => {
    clear();
    if (reduce) {
      setPhase(n);
      return;
    }
    setPhase(0);
    for (let k = 1; k <= n; k++) {
      timers.current.push(window.setTimeout(() => setPhase(k), k * STEP));
    }
    // Settle back to rest unless the pointer / focus is still on the cell.
    timers.current.push(
      window.setTimeout(() => {
        if (!held.current) setPhase(-1);
      }, n * STEP + 1600),
    );
  }, [clear, n, reduce]);

  const rest = React.useCallback(() => {
    held.current = false;
    clear();
    setPhase(-1);
  }, [clear]);

  React.useEffect(() => {
    if (!inView || reduce) return;
    const t = window.setTimeout(() => {
      if (!held.current) play();
    }, 650 + (index % 2) * 420);
    return () => window.clearTimeout(t);
  }, [inView, reduce, index, play]);

  React.useEffect(() => clear, [clear]);

  const progress = phase < 0 || n < 2 ? 0 : Math.min(phase, n - 1) / (n - 1);

  return (
    <div
      ref={ref}
      role="group"
      tabIndex={0}
      aria-label={g.label}
      data-live={phase >= 0 ? "" : undefined}
      onPointerEnter={(e) => {
        if (e.pointerType === "touch") return;
        held.current = true;
        play();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "touch") rest();
      }}
      onFocus={(e) => {
        if (e.target !== e.currentTarget) return;
        held.current = true;
        play();
      }}
      onBlur={(e) => {
        if (e.target === e.currentTarget) rest();
      }}
      onClick={() => {
        if (!held.current) play();
      }}
      className={cn(
        "ag-cell fx-spot group w-full bg-surface border-b border-r border-border-cell",
        "p-8 md:p-10 min-h-[260px] flex flex-col",
        "transition-colors duration-300 hover:bg-surface-hover",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-tone",
      )}
    >
      <div className="relative z-10 flex flex-col h-full">
        <div className="ag-num font-mono text-[12px] font-bold tracking-[0.18em] uppercase mb-5">
          {String(index + 1).padStart(2, "0")}
        </div>
        <h3 className="type-h3 text-fg mb-4">{g.label}</h3>
        <p className="font-sans text-base text-fg-muted leading-relaxed mb-6">
          {g.description}
        </p>
        <div className="mt-auto pt-5 border-t border-border-cell">
          <div className="font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-fg-dim mb-3">
            Ügynökök ezen a területen
          </div>
          <div className="relative">
            {/* Connector between the three agents; the accent fill is the signal. */}
            {n > 1 ? (
              <span
                aria-hidden="true"
                className="ag-rail"
                style={
                  {
                    top: ROW / 2,
                    height: (n - 1) * ROW,
                    "--p": progress,
                    "--h": `${(n - 1) * ROW}px`,
                  } as React.CSSProperties
                }
              >
                <span className="ag-rail-fill" />
                <span className="ag-rail-head" />
              </span>
            ) : null}
            <ul className="flex flex-col">
              {g.sampleAgents.map((a, k) => {
                const state = phase < 0 ? "idle" : k < phase ? "done" : k === phase ? "active" : "idle";
                const status =
                  state === "active" ? "dolgozik" : state === "done" ? (k === n - 1 ? "kész" : "átadva") : "készenlét";
                return (
                  <li
                    key={a}
                    data-state={state}
                    className="ag-row flex items-center gap-3 font-mono text-xs"
                    style={{ height: ROW }}
                  >
                    <span aria-hidden="true" className="ag-dot" />
                    <span className="ag-name min-w-0 truncate">{a}</span>
                    <span aria-hidden="true" className="ag-status ml-auto shrink-0 text-[10px] uppercase tracking-[0.16em]">
                      {status}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
