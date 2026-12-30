"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import { useReducedSafe as useReducedMotion } from "../fx/use-reduced";
import { cn } from "../ui/cn";
import { SectionHeader } from "../ui/section-header";
import { SectionDivider } from "../ui/section-divider";
import { RevealUp } from "../motion/reveal-up";
import { SectionBackground } from "../ui/section-background";
import { AnimatedDemo, type CodeLine } from "../ui/animated-demo";

export interface ServiceTabPillar {
  readonly id: string;
  readonly label: string;
  readonly outcome: string;
  readonly agents: readonly string[];
  readonly howBullets: readonly string[];
  readonly includedBullets: readonly string[];
}

export interface ServiceTabsProps {
  eyebrow: string;
  title: string;
  titleMuted: string;
  intro: string;
  pillars: readonly ServiceTabPillar[];
  className?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/** Seconds a tab stays open while the tabs advance on their own. */
const AUTO_SECONDS = 9;

/* Panels are stacked in one grid cell (all three are in the DOM, the inactive
   ones invisible and inert), so the section keeps the height of the tallest
   panel and nothing below it moves when the tab changes. The outgoing panel
   fades first, then the incoming one arrives and its rows stagger in. */
const PANEL = {
  show: {
    opacity: 1,
    visibility: "visible" as const,
    transition: { duration: 0.3, ease: EASE, delay: 0.16, delayChildren: 0.2, staggerChildren: 0.045 },
  },
  hide: {
    opacity: 0,
    transition: { duration: 0.16, ease: EASE },
    transitionEnd: { visibility: "hidden" as const },
  },
};
const ITEM = {
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
  hide: { opacity: 0, y: 10, transition: { duration: 0.16, ease: EASE } },
};

const DIM = "text-fg-dim";
const KEY = "text-fg/80";
const VAL = "text-accent-tone";

/** The pillar written as the config file its agents run on (sample). */
function configFor(p: ServiceTabPillar): CodeLine[] {
  const kv = (k: string, v: string, last = false): CodeLine => ({
    tokens: [
      { text: `  "${k}"`, cls: KEY },
      { text: ": ", cls: DIM },
      { text: `"${v}"`, cls: VAL },
      ...(last ? [] : [{ text: ",", cls: DIM }]),
    ],
  });
  return [
    { tokens: [{ text: "{", cls: DIM }] },
    kv("terulet", p.label),
    {
      tokens: [
        { text: '  "ugynokok"', cls: KEY },
        { text: ": [", cls: DIM },
      ],
    },
    ...p.agents.map((a, i) => ({
      tokens: [
        { text: `    "${a}"`, cls: VAL },
        ...(i < p.agents.length - 1 ? [{ text: ",", cls: DIM }] : []),
      ],
    })),
    { tokens: [{ text: "  ],", cls: DIM }] },
    kv("nyelv", "magyar"),
    kv("jovahagyas", "emberi", true),
    { tokens: [{ text: "}", cls: DIM }] },
  ];
}

export function ServiceTabs({
  eyebrow,
  title,
  titleMuted,
  intro,
  pillars,
  className,
}: ServiceTabsProps) {
  const reduce = useReducedMotion();
  const uid = React.useId();
  const [active, setActive] = React.useState(0);
  // The tabs advance on their own (with a visible progress line) until the
  // visitor touches them; hovering the panel pauses the timer.
  const [auto, setAuto] = React.useState(true);
  const [hovering, setHovering] = React.useState(false);
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const bodyRef = React.useRef<HTMLDivElement>(null);
  const inView = useInView(bodyRef, { amount: 0.3 });
  const configs = React.useMemo(() => pillars.map(configFor), [pillars]);

  // Armed after mount (and never under reduced motion), so the server render
  // and the first client render stay identical.
  const [armed, setArmed] = React.useState(false);
  React.useEffect(() => setArmed(!reduce), [reduce]);
  const autoOn = auto && armed && pillars.length > 1;
  const paused = !inView || hovering;

  // Roving tabindex keyboard model (WAI-ARIA tabs pattern): Arrow keys
  // cycle between tabs, Home/End jump to ends. Only the active tab is in
  // the tab order, so screen-reader users land on the selected one.
  const onTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const last = pillars.length - 1;
    let next = active;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      next = active === last ? 0 : active + 1;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      next = active === 0 ? last : active - 1;
    } else if (e.key === "Home") {
      next = 0;
    } else if (e.key === "End") {
      next = last;
    } else {
      return;
    }
    e.preventDefault();
    setAuto(false);
    setActive(next);
    tabRefs.current[next]?.focus();
  };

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
        <RevealUp className="mb-14">
          <SectionHeader
            eyebrow={eyebrow}
            title={
              <>
                {title} <span className="text-fg-dim">{titleMuted}</span>
              </>
            }
            description={intro}
            align="left"
          />
        </RevealUp>

        {/* Tab buttons — the filled pill slides between them */}
        <RevealUp delay={100}>
          <div
            role="tablist"
            aria-label="Szolgáltatási pillérek"
            className="flex flex-wrap gap-x-2 gap-y-4 mb-12"
          >
            {pillars.map((pillar, i) => {
              const isActive = active === i;
              return (
                <button
                  key={pillar.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`service-tab-${pillar.id}`}
                  aria-selected={isActive}
                  aria-controls={`service-panel-${pillar.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => {
                    setAuto(false);
                    setActive(i);
                  }}
                  onKeyDown={onTabKeyDown}
                  className={cn(
                    "relative min-h-11 font-mono text-[11px] tracking-[0.15em] uppercase px-5 py-2.5 border rounded-btn transition-colors duration-300",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tone focus-visible:ring-offset-2 focus-visible:ring-offset-page-bg",
                    isActive
                      ? "text-accent-fg border-transparent"
                      : "bg-accent/[0.03] text-fg-muted border-border-strong hover:border-border-hover hover:text-fg",
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId={`${uid}-pill`}
                      aria-hidden="true"
                      className="absolute -inset-px rounded-btn bg-accent"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                    />
                  ) : null}
                  <span className="relative z-10">{pillar.label}</span>
                  {isActive && autoOn ? (
                    <span
                      key={`${pillar.id}-progress`}
                      aria-hidden="true"
                      className="st-progress"
                      style={{
                        animationDuration: `${AUTO_SECONDS}s`,
                        animationPlayState: paused ? "paused" : "running",
                      }}
                      onAnimationEnd={() => setActive((a) => (a + 1) % pillars.length)}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </RevealUp>

        {/* Tab panels */}
        <div
          ref={bodyRef}
          className="grid"
          onPointerEnter={(e) => {
            if (e.pointerType !== "touch") setHovering(true);
          }}
          onPointerLeave={() => setHovering(false)}
          onTouchStart={() => setAuto(false)}
          onFocus={() => setAuto(false)}
        >
          {pillars.map((p, i) => {
            const on = i === active;
            return (
              <motion.div
                key={p.id}
                role="tabpanel"
                id={`service-panel-${p.id}`}
                aria-labelledby={`service-tab-${p.id}`}
                aria-hidden={!on}
                inert={!on}
                variants={PANEL}
                initial={false}
                animate={on ? "show" : "hide"}
                className={cn(
                  "col-start-1 row-start-1 grid grid-cols-1 lg:grid-cols-2 gap-8",
                  on ? "" : "pointer-events-none",
                )}
              >
                {/* Left: description */}
                <div className="flex flex-col gap-6">
                  <motion.div
                    variants={ITEM}
                    className="font-mono text-[10px] tracking-[0.2em] uppercase text-fg-muted"
                  >
                    {p.outcome}
                  </motion.div>
                  <div>
                    <motion.div
                      variants={ITEM}
                      className="font-mono text-[10px] tracking-[0.3em] uppercase text-fg-dim mb-4"
                    >
                      Ügynökök
                    </motion.div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {p.agents.map((a) => (
                        <motion.span
                          key={a}
                          variants={ITEM}
                          className="inline-block font-mono text-[10px] tracking-[0.15em] uppercase text-fg/70 border border-border px-3 py-1.5 bg-accent/[0.03] rounded-sm"
                        >
                          {a}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <motion.div
                      variants={ITEM}
                      className="font-mono text-[10px] tracking-[0.3em] uppercase text-fg-dim mb-4"
                    >
                      Hogyan érjük el
                    </motion.div>
                    <ul className="flex flex-col gap-3">
                      {p.howBullets.map((b) => (
                        <motion.li
                          key={b}
                          variants={ITEM}
                          className="flex gap-3 text-sm text-fg/65 leading-relaxed"
                        >
                          <span aria-hidden="true" className="text-accent-tone/70 shrink-0">&mdash;</span>
                          <span>{b}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right: the pillar's config types itself + included bullets */}
                <div className="flex flex-col gap-6">
                  <motion.div variants={ITEM}>
                    <AnimatedDemo
                      variant="code"
                      className="justify-center"
                      code={configs[i]}
                      fileName={`${p.id}.config.json`}
                      active={on}
                    />
                  </motion.div>
                  <div className="fx-spot bg-surface border border-border rounded-md p-6">
                    <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-fg-dim mb-2">
                      {p.label} modul
                    </div>
                    <div className="border-t border-border-cell">
                      {p.includedBullets.map((b, k) => (
                        <motion.div
                          key={b}
                          variants={ITEM}
                          className="py-4 flex items-start gap-3 border-b border-border-cell"
                        >
                          <span
                            aria-hidden="true"
                            className="font-mono text-[10px] text-accent-tone/80 mt-0.5 shrink-0"
                          >
                            {String(k + 1).padStart(2, "0")}
                          </span>
                          <span className="text-sm text-fg/70 leading-relaxed">
                            {b}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                    <div className="pt-4 flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "w-1.5 h-1.5 rounded-full bg-accent-tone text-accent-tone",
                          on && inView ? "fx-live" : "",
                        )}
                      />
                      <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-fg-muted">
                        aktív
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
