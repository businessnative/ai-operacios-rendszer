"use client";

import * as React from "react";
import { cn } from "../ui/cn";

export interface FlowGroup {
  id: string;
  label: string;
  agents: readonly string[];
}

/**
 * ServiceFlow — one inquiry travelling through the system, agent by agent.
 * It is the page's map: the three areas in order, their agents as nodes on a
 * single line, and a signal that moves along it so the hand-offs (who passes
 * work to whom) are visible. The signal runs only while the diagram is on
 * screen; pointing at an area holds the signal there, and a click, tap or
 * Enter pins it.
 * With reduced motion the whole path is simply lit.
 */
export function ServiceFlow({
  startLabel,
  groups,
  className,
}: {
  /** The input node, e.g. "Érdeklődő". */
  startLabel: string;
  groups: readonly FlowGroup[];
  className?: string;
}) {
  // Flat node list: 0 = the input, then every agent in order.
  const nodes = React.useMemo(() => {
    const list: { label: string; group: number }[] = [{ label: startLabel, group: -1 }];
    groups.forEach((g, gi) => g.agents.forEach((a) => list.push({ label: a, group: gi })));
    return list;
  }, [startLabel, groups]);
  const last = nodes.length - 1;

  // Server render shows the finished path (works without JS).
  const [step, setStep] = React.useState(last);
  // Pointing at an area holds the signal while the pointer is there; a click,
  // tap or Enter pins it until the same area is activated again.
  const [hovered, setHovered] = React.useState<number | null>(null);
  const [pinned, setPinned] = React.useState<number | null>(null);
  const held = hovered ?? pinned;
  const [live, setLive] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting), {
      threshold: 0.35,
    });
    io.observe(root);
    return () => io.disconnect();
  }, []);

  // The signal: one node per beat, a longer rest at the end, then again.
  React.useEffect(() => {
    if (!live || held !== null) return;
    const rest = step >= last;
    const t = window.setTimeout(
      () => setStep((s) => (s >= last ? 0 : s + 1)),
      rest ? 2600 : 720,
    );
    return () => window.clearTimeout(t);
  }, [live, held, step, last]);

  // Holding an area parks the signal on that area's last agent.
  const shownStep =
    held === null
      ? step
      : nodes.reduce((acc, n, i) => (n.group === held ? i : acc), 0);
  const head = nodes[shownStep];
  const activeGroup = head.group;

  let cursor = 0; // running node index while rendering groups

  return (
    <div ref={rootRef} className={className}>
      <div
        className="grid grid-cols-1 md:grid-cols-10 md:gap-y-7"
        onPointerLeave={() => setHovered(null)}
      >
        {/* Input node */}
        <FlowNode
          label={nodes[0].label}
          lit={shownStep >= 0}
          head={shownStep === 0}
          first
          className="md:row-start-2"
          style={{ "--col": 1 } as React.CSSProperties}
        />

        {groups.map((g, gi) => {
          const startIndex = cursor + 1;
          cursor += g.agents.length;
          const isActive = activeGroup === gi;
          return (
            <React.Fragment key={g.id}>
              <button
                type="button"
                aria-pressed={pinned === gi}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setHovered(gi);
                }}
                onClick={() => setPinned((p) => (p === gi ? null : gi))}
                className={cn(
                  "group relative flex min-h-[44px] items-center gap-3 pl-8 text-left md:row-start-1 md:col-span-3 md:justify-center md:pl-0 md:text-center",
                  gi === 0 ? "md:col-start-2" : gi === 1 ? "md:col-start-5" : "md:col-start-8",
                  "focus-visible:outline-none",
                )}
              >
                <span
                  className={cn(
                    "rounded-sm border px-3 py-1.5 font-mono text-[11px] font-bold tracking-[0.18em] uppercase transition-colors duration-300",
                    "group-focus-visible:ring-2 group-focus-visible:ring-accent-tone",
                    isActive
                      ? "border-accent-tone/60 text-fg bg-accent-tone/[0.08]"
                      : "border-border-strong text-fg-dim group-hover:text-fg",
                  )}
                >
                  <span className="mr-2 text-accent-tone tabular-nums">
                    {String(gi + 1).padStart(2, "0")}
                  </span>
                  {g.label}
                </span>
              </button>
              {g.agents.map((a, ai) => {
                const index = startIndex + ai;
                return (
                  <FlowNode
                    key={a}
                    label={a}
                    lit={shownStep >= index}
                    head={shownStep === index}
                    // On mobile the first agent's connector also crosses the
                    // area label row above it.
                    span={ai === 0 ? 2 : 1}
                    className="md:row-start-2"
                    style={{ "--col": index + 1 } as React.CSSProperties}
                  />
                );
              })}
            </React.Fragment>
          );
        })}
      </div>
      <p className="sr-only">
        Az érdeklődő útja sorrendben: {nodes.map((n) => n.label).join(", ")}.
      </p>
    </div>
  );
}

function FlowNode({
  label,
  lit,
  head,
  first = false,
  span = 1,
  className,
  style,
}: {
  label: string;
  lit: boolean;
  head: boolean;
  first?: boolean;
  span?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      data-lit={lit}
      data-head={head}
      style={style}
      className={cn(
        "pg-flow-node relative flex min-h-[44px] items-center gap-4 md:min-h-0 md:flex-col md:items-center md:gap-3",
        className,
      )}
    >
      {!first ? (
        <span
          className="pg-flow-seg"
          aria-hidden="true"
          style={{ "--span": span, "--on": lit ? 1 : 0 } as React.CSSProperties}
        >
          <i />
        </span>
      ) : null}
      <span className="pg-flow-dot" aria-hidden="true" />
      <span
        className={cn(
          "pg-flow-label font-mono text-[11px] leading-snug tracking-[0.08em] uppercase md:px-1 md:text-center md:text-[10px] md:[text-wrap:balance]",
          head ? "text-fg" : lit ? "text-fg-muted" : "text-fg-dim",
        )}
      >
        {label}
      </span>
    </div>
  );
}
