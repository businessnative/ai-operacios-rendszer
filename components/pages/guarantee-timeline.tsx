"use client";

import * as React from "react";
import { cn } from "../ui/cn";
import { DrawCheck } from "./draw-check";

export interface GuaranteeStage {
  /** Day (1–30) at which this stage is reached. */
  day: number;
  /** Mono label for the stage, e.g. "Az első héten". Defaults to "N. nap". */
  label?: string;
  title: string;
  text: string;
}

const DAYS = 30;

/**
 * GuaranteeTimeline — the 30-day money-back window as something you can hold.
 * A stamp (drawn with SVG strokes) carries the promise; its outer arc and the
 * track underneath fill as the days pass. The timeline plays once when it
 * scrolls into view, then the visitor scrubs it (pointer, touch or arrow
 * keys): each stage lights up at its day, and the read-out says how much of
 * the guarantee window is left. Every figure and sentence comes from the
 * site's existing copy — the component only arranges it on a time axis.
 */
export function GuaranteeTimeline({
  stages,
  condition,
  intro,
  className,
}: {
  /** Server-rendered heading block shown next to the seal. */
  intro?: React.ReactNode;
  stages: readonly GuaranteeStage[];
  /** The guarantee condition, shown under the track for the whole window. */
  condition: string;
  className?: string;
}) {
  // Server render (and no-JS) shows the finished state: everything visible.
  const [day, setDay] = React.useState(DAYS);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const touched = React.useRef(false);
  const rafRef = React.useRef(0);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const duration = 3200;
        setDay(1);
        const frame = (now: number) => {
          if (touched.current) return;
          const t = Math.min(1, (now - t0) / duration);
          // ease-in-out so the first and last days are readable
          const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          setDay(Math.max(1, Math.round(1 + eased * (DAYS - 1))));
          if (t < 1) rafRef.current = requestAnimationFrame(frame);
        };
        rafRef.current = requestAnimationFrame(frame);
      },
      { threshold: 0.45 },
    );
    io.observe(root);
    return () => {
      io.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const scrub = (next: number) => {
    touched.current = true;
    cancelAnimationFrame(rafRef.current);
    setDay(Math.min(DAYS, Math.max(1, next)));
  };

  const ratio = (day - 1) / (DAYS - 1);
  const left = DAYS - day;
  const readout =
    left > 0
      ? `A garancia él, még ${left} nap van hátra`
      : "A garanciaidőszak utolsó napja";

  return (
    <div ref={rootRef} className={className}>
      <div className="mb-12 grid grid-cols-1 items-center gap-8 md:mb-14 md:grid-cols-[auto_minmax(0,1fr)] md:gap-14">
        <div data-fx="scale" className="mx-auto w-40 md:mx-0 md:w-52">
          <GuaranteeSeal progress={day / DAYS} />
        </div>
        <div className="text-center md:text-left">{intro}</div>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <p className="flex items-baseline gap-3" aria-live="off">
          <span className="font-display text-4xl md:text-5xl leading-none text-fg tabular-nums">
            {day}.
          </span>
          <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-fg-muted">
            nap
          </span>
        </p>
        <p className="font-mono text-[11px] tracking-[0.08em] text-accent-tone">
          {readout}
        </p>
      </div>

      {/* Track */}
      <div
        className="relative mt-5 h-11"
        style={{ "--v": ratio } as React.CSSProperties}
      >
        <div
          className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-between"
          aria-hidden="true"
        >
          {Array.from({ length: DAYS }, (_, i) => {
            const d = i + 1;
            const isStage = stages.some((s) => s.day === d);
            return (
              <span
                key={d}
                className={cn(
                  "pg-tick w-px",
                  isStage ? "h-5" : d % 5 === 0 ? "h-3" : "h-2",
                  d <= day ? "bg-accent-tone" : "bg-border-hover",
                )}
              />
            );
          })}
        </div>
        <div className="pg-meter absolute inset-x-0 top-1/2 -mt-px" aria-hidden="true">
          <span className="pg-meter-fill !transition-none" />
        </div>
        <input
          type="range"
          min={1}
          max={DAYS}
          step={1}
          value={day}
          onChange={(e) => scrub(Number(e.target.value))}
          onPointerDown={() => {
            touched.current = true;
            cancelAnimationFrame(rafRef.current);
          }}
          aria-label="Nap a 30 napos garanciaidőszakban"
          aria-valuetext={`${day}. nap. ${readout}`}
          className="pg-range"
        />
        <span className="pg-thumb-wrap" aria-hidden="true">
          <span className="pg-thumb" />
        </span>
      </div>
      <div
        className="mt-1 flex justify-between font-mono text-[10px] tracking-[0.1em] text-fg-faint tabular-nums"
        aria-hidden="true"
      >
        <span>1. nap</span>
        <span className="hidden sm:inline">Húzd végig a 30 napot</span>
        <span>30. nap</span>
      </div>

      {/* Stages — each one lights up at its day. Tap one to jump there. */}
      <ol className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-border-cell bg-border-cell md:grid-cols-3">
        {stages.map((s) => {
          const on = day >= s.day;
          return (
            <li key={s.day} className="bg-surface">
              <button
                type="button"
                onClick={() => scrub(s.day)}
                data-on={on}
                aria-label={`${s.day}. nap, ${s.title}. Ugrás erre a napra`}
                className="pg-stage group flex h-full w-full flex-col gap-2 p-5 text-left md:p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-tone"
              >
                <span className="flex items-center justify-between gap-3">
                  <span
                    className={cn(
                      "font-mono text-[10px] tracking-[0.18em] uppercase transition-colors duration-300",
                      on ? "text-accent-tone" : "text-fg-dim",
                    )}
                  >
                    {s.label ?? `${s.day}. nap`}
                  </span>
                  <DrawCheck className="text-accent-tone" />
                </span>
                <span className="font-display text-xl leading-snug text-fg">
                  {s.title}
                </span>
                <span className="text-sm leading-relaxed text-fg-muted">
                  {s.text}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <p className="mt-6 flex items-start gap-3 text-sm leading-relaxed text-fg-muted">
        <span
          aria-hidden="true"
          className="mt-[0.55em] h-px w-8 shrink-0 bg-accent-tone"
        />
        <span>
          <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-fg-dim block mb-1">
            Az egész időszakra érvényes
          </span>
          {condition}
        </span>
      </p>
    </div>
  );
}

/**
 * GuaranteeSeal — a stamp drawn with strokes: two rings and a check that draw
 * in when the block reveals (fx-draw), lettering on the ring, the figure in
 * the middle. Decorative restatement of the heading next to it → aria-hidden.
 */
export function GuaranteeSeal({
  className,
  progress = 1,
}: {
  className?: string;
  /** 0..1 — how much of the 30-day window has passed (fills the outer arc). */
  progress?: number;
}) {
  const id = React.useId();
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={cn("text-accent-tone", className)}
    >
      <defs>
        <path id={`${id}-ring`} d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" />
      </defs>
      <circle
        className="fx-draw"
        pathLength={1}
        cx="100"
        cy="100"
        r="96"
        stroke="var(--color-border-hover)"
        strokeWidth="1"
        transform="rotate(-90 100 100)"
      />
      <circle
        className="pg-seal-arc"
        style={{ "--v": progress } as React.CSSProperties}
        pathLength={1}
        cx="100"
        cy="100"
        r="96"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        transform="rotate(-90 100 100)"
      />
      <circle
        cx="100"
        cy="100"
        r="88"
        stroke="var(--color-border-hover)"
        strokeWidth="1"
        strokeDasharray="1.5 5"
      />
      <circle
        className="fx-draw"
        pathLength={1}
        cx="100"
        cy="100"
        r="58"
        stroke="var(--color-border-hover)"
        strokeWidth="1"
        transform="rotate(90 100 100)"
      />
      <text
        fill="var(--color-fg-muted)"
        fontFamily="var(--font-mono)"
        fontSize="9.5"
        letterSpacing="3.4"
      >
        <textPath href={`#${id}-ring`} startOffset="0">
          PÉNZVISSZAFIZETÉS · ELSŐ 30 NAP · PÉNZVISSZAFIZETÉS · ELSŐ 30 NAP ·
        </textPath>
      </text>
      <text
        x="100"
        y="119"
        textAnchor="middle"
        fill="var(--color-fg)"
        fontFamily="var(--font-display)"
        fontSize="58"
        letterSpacing="-1"
      >
        30
      </text>
      <text
        x="100"
        y="137"
        textAnchor="middle"
        fill="var(--color-fg-muted)"
        fontFamily="var(--font-mono)"
        fontSize="9"
        letterSpacing="3"
      >
        NAP
      </text>
      <path
        className="fx-draw"
        pathLength={1}
        d="M90 57 l7 7 l14 -15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
