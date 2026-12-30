"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedSafe as useReducedMotion } from "../fx/use-reduced";
import { cn } from "../ui/cn";
import { Button } from "../ui/button";

/**
 * Flow pieces shared by the conversion forms: progress rail, direction-aware
 * step stage, submit button with in-button progress, the drawn success mark
 * and the answer summary. Styles: styles/fx-forms.css.
 *
 * Nothing here knows about submission — every component is driven by state
 * the page already owns.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

/* ── Rolling number ──────────────────────────────────────────────────────── */

export function Ticker({ value, className }: { value: number; className?: string }) {
  const reduce = useReducedMotion();
  const prev = React.useRef(value);
  const dir = value < prev.current ? -1 : 1;
  React.useEffect(() => {
    prev.current = value;
  }, [value]);

  // Same markup with and without reduced motion (hydration-safe); under
  // reduced motion the number simply swaps.
  return (
    <span className={cn("fp-tick", className)}>
      <AnimatePresence mode="popLayout" initial={false} custom={dir}>
        <motion.span
          key={value}
          custom={dir}
          variants={{
            enter: (d: number) => (reduce ? { opacity: 0 } : { y: `${d * 100}%`, opacity: 0 }),
            center: { y: "0%", opacity: 1 },
            exit: (d: number) => (reduce ? { opacity: 0 } : { y: `${d * -100}%`, opacity: 0 }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: reduce ? 0 : 0.42, ease: EASE }}
          className="inline-block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* ── Segmented progress rail ─────────────────────────────────────────────── */

export function ProgressRail({
  steps,
  current,
  fill = 0,
  className,
}: {
  steps: readonly string[];
  /** 1-based index of the step on screen. */
  current: number;
  /** 0..1 — how much of the current step is answered. */
  fill?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const f = Math.max(0, Math.min(1, fill));
  const percent = Math.round(((current - 1 + f) / steps.length) * 100);
  const label = steps[current - 1];

  return (
    <div className={className}>
      <div className="mb-3 flex items-center justify-between gap-4">
        <span className="flex min-w-0 items-baseline font-mono text-[12px] font-bold uppercase tracking-[0.18em] text-fg-dim">
          <span className="text-fg">
            <Ticker value={current} />
          </span>
          <span>/{steps.length}</span>
          <span className="mx-2" aria-hidden="true">
            ·
          </span>
          <span className="fp-tick min-w-0">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={label}
                initial={reduce ? false : { opacity: 0, y: "60%" }}
                animate={{ opacity: 1, y: "0%" }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: "-60%" }}
                transition={{ duration: 0.4, ease: EASE }}
                className="inline-block whitespace-nowrap"
              >
                {label}
              </motion.span>
            </AnimatePresence>
          </span>
        </span>
        <span className="font-mono text-[12px] font-bold tracking-[0.18em] text-fg-faint">
          <Ticker value={percent} />%
        </span>
      </div>
      <ol className="fp-rail" aria-label="Lépések">
        {steps.map((name, i) => {
          const n = i + 1;
          const state = n < current ? "done" : n === current ? "current" : "todo";
          return (
            <li
              key={name}
              className="fp-seg"
              data-state={state}
              aria-current={state === "current" ? "step" : undefined}
              style={{ "--f": state === "done" ? 1 : state === "current" ? Math.max(0.08, f) : 0 } as React.CSSProperties}
            >
              <span className="sr-only">
                {n}. {name}
                {state === "done" ? ", kész" : state === "current" ? ", folyamatban" : ""}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ── Step stage ──────────────────────────────────────────────────────────── */

/**
 * Swaps step content in the direction of travel (forward: in from the right,
 * back: in from the left), eases the container to the new height, then moves
 * focus to the new step's heading (`data-step-heading`, tabIndex -1) so
 * keyboard and screen-reader users land where the content changed.
 */
export function StepStage({
  stepKey,
  direction,
  children,
  className,
}: {
  stepKey: string | number;
  direction: 1 | -1;
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const outer = React.useRef<HTMLDivElement>(null);
  const inner = React.useRef<HTMLDivElement>(null);
  const lastHeight = React.useRef<number | null>(null);
  const moving = React.useRef(false);
  const shownKey = React.useRef(stepKey);

  // Remember the settled height of the step on screen (not while swapping).
  React.useEffect(() => {
    const el = inner.current;
    if (!el) return;
    lastHeight.current = el.offsetHeight;
    const ro = new ResizeObserver(() => {
      if (!moving.current) lastHeight.current = el.offsetHeight;
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // On a step change: ease the container from the old height to the new one
  // (the leaving step is already out of the flow), clip while the content
  // slides, then hand focus to the new heading.
  React.useLayoutEffect(() => {
    if (shownKey.current === stepKey) return;
    shownKey.current = stepKey;
    const host = outer.current;
    const content = inner.current;
    if (!host || !content) return;

    const from = lastHeight.current ?? host.offsetHeight;
    const to = content.offsetHeight;
    moving.current = true;
    host.style.overflow = "hidden";
    if (!reduce && from !== to) {
      host.style.height = `${from}px`;
      void host.offsetHeight;
      host.style.transition = "height 0.5s cubic-bezier(0.22, 1, 0.36, 1)";
      host.style.height = `${to}px`;
    }
    const settle = () => {
      host.style.height = "";
      host.style.transition = "";
      host.style.overflow = "";
      moving.current = false;
      lastHeight.current = content.offsetHeight;
    };
    const done = window.setTimeout(settle, reduce ? 0 : 560);

    const focus = window.requestAnimationFrame(() => {
      // The leaving step is still in the DOM while it fades — take the heading
      // of the step that has just arrived.
      const headings = host.querySelectorAll<HTMLElement>(
        `[data-step="${String(stepKey)}"] [data-step-heading]`,
      );
      headings[headings.length - 1]?.focus({ preventScroll: true });
      const top = host.getBoundingClientRect().top;
      if (top < 110 || top > window.innerHeight * 0.55) {
        window.scrollTo({
          top: window.scrollY + top - 170,
          behavior: reduce ? "instant" : "smooth",
        });
      }
    });
    return () => {
      window.clearTimeout(done);
      window.cancelAnimationFrame(focus);
      settle();
    };
  }, [stepKey, reduce]);

  return (
    <div ref={outer} className={cn("relative", className)}>
      <div ref={inner} className="relative">
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.div
            key={stepKey}
            data-step={stepKey}
            custom={direction}
            variants={{
              enter: (d: number) =>
                reduce ? { opacity: 0 } : { opacity: 0, x: d * 44, filter: "blur(6px)" },
              // `filter: none` at rest — a lingering blur(0) would keep the whole
              // step on its own raster layer and soften the text.
              center: { opacity: 1, x: 0, filter: "none" },
              exit: (d: number) =>
                reduce ? { opacity: 0 } : { opacity: 0, x: d * -44, filter: "blur(6px)" },
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: reduce ? 0.15 : 0.5, ease: EASE }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/** Heading of a step — receives focus when the step arrives. */
export function StepHeading({
  as: Tag = "h2",
  className,
  children,
}: {
  as?: "h1" | "h2";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Tag data-step-heading tabIndex={-1} className={cn("outline-none", className)}>
      {children}
    </Tag>
  );
}

/* ── Drawn check (shared glyph) ──────────────────────────────────────────── */

function DrawnCheck({ size = 18, delay = 0 }: { size?: number; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <motion.path
        d="M3.6 9.6l3.6 3.5 7.3-8.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.45, ease: EASE, delay }}
      />
    </svg>
  );
}

/* ── Submit button ───────────────────────────────────────────────────────── */

export type SubmitState = "idle" | "busy" | "done";

/**
 * The primary submit. Progress lives inside the button: while the request is
 * out, a line sweeps along its lower edge and the label swaps; on success the
 * label gives way to a drawn check. State is never carried by motion alone —
 * `aria-busy`, the text label and a visually hidden "Elküldve" cover it.
 */
export function SubmitButton({
  state,
  label,
  labelKey,
  busyLabel,
  doneLabel = "Elküldve",
  disabled,
  size = "md",
  className,
}: {
  state: SubmitState;
  size?: "md" | "lg";
  label: React.ReactNode;
  /** Changes when the idle label changes (so the swap animates). */
  labelKey?: string;
  busyLabel: React.ReactNode;
  doneLabel?: string;
  disabled?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const key = state === "idle" ? `idle-${labelKey ?? ""}` : state;
  return (
    <Button
      type="submit"
      variant="primary"
      size={size}
      className={cn("group fs-submit", className)}
      data-state={state}
      disabled={disabled || state !== "idle"}
      aria-busy={state === "busy"}
    >
      <span className="fs-label">
        {/* Sizer: the idle label, invisible, so the button never changes width
            while its content swaps. */}
        <span className="invisible inline-flex items-center gap-2" aria-hidden="true">
          {label}
        </span>
        {/* popLayout: the new label starts arriving while the old one leaves,
            so the check is on screen for the whole success hold. */}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={key}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.26, ease: EASE }}
            className="inline-flex items-center gap-2 whitespace-nowrap"
          >
            {state === "done" ? (
              <>
                <DrawnCheck />
                <span className="sr-only">{doneLabel}</span>
              </>
            ) : state === "busy" ? (
              busyLabel
            ) : (
              label
            )}
          </motion.span>
        </AnimatePresence>
      </span>
      {state === "busy" ? <span className="fs-bar" aria-hidden="true" /> : null}
    </Button>
  );
}

/** The "→" of a button label: decorative, nudges when the button is hovered. */
export function Arrow() {
  return (
    <span className="fx-arrow-x inline-block" aria-hidden="true">
      →
    </span>
  );
}

/* ── Success mark ────────────────────────────────────────────────────────── */

/**
 * The closing gesture: a ring draws, a check draws inside it, then two
 * hairlines resolve outward to the edges of the card. No confetti.
 */
export function SuccessMark({ className, lines = true }: { className?: string; lines?: boolean }) {
  const reduce = useReducedMotion();
  const line = (origin: 0 | 1) => (
    <motion.span
      className="fr-line flex-1"
      style={{ originX: origin }}
      initial={reduce ? false : { scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.85 }}
    />
  );
  return (
    <div className={cn("flex items-center gap-4", className)} aria-hidden="true">
      {lines ? line(1) : null}
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" className="shrink-0 text-accent-tone">
        <motion.circle
          cx="28"
          cy="28"
          r="26.5"
          stroke="currentColor"
          strokeWidth="1"
          style={{ rotate: -90, transformOrigin: "28px 28px" }}
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE }}
        />
        <motion.path
          d="M18.5 28.6l6.6 6.5 12.9-14.4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.55, ease: EASE, delay: 0.6 }}
        />
      </svg>
      {lines ? line(0) : null}
    </div>
  );
}

/** Children rise in one after another (used under the success mark). */
export function Rise({
  delay = 0,
  className,
  children,
}: {
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "none" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Presentational hold between "the request succeeded" and "show the next
 * view", so the submit button can finish its check. Returns true once the
 * hold is over. It delays nothing but the view swap — the submission itself
 * has already completed when `done` turns true.
 */
export function useAfterSuccess(done: boolean, holdMs = 950) {
  const reduce = useReducedMotion();
  const [shown, setShown] = React.useState(false);
  React.useEffect(() => {
    if (!done) {
      setShown(false);
      return;
    }
    const t = window.setTimeout(() => setShown(true), reduce ? 0 : holdMs);
    return () => window.clearTimeout(t);
  }, [done, holdMs, reduce]);
  return shown;
}

/* ── Answer summary ──────────────────────────────────────────────────────── */

export interface SummaryGroup {
  step: number;
  title: string;
  rows: Array<{ label: string; value: string }>;
}

/**
 * A summary that assembles itself: every question starts as a hairline and
 * resolves into the visitor's own answer (with a small drawn check) as soon as
 * it exists. Finished groups can be reopened.
 */
export function AnswerSummary({
  eyebrow,
  title,
  note,
  groups,
  current,
  onEdit,
  className,
}: {
  eyebrow: string;
  title: string;
  note?: string;
  groups: SummaryGroup[];
  current: number;
  onEdit?: (step: number) => void;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const total = groups.reduce((n, g) => n + g.rows.length, 0);
  const answered = groups.reduce((n, g) => n + g.rows.filter((r) => r.value.trim() !== "").length, 0);

  return (
    <aside
      aria-label={title}
      className={cn("fx-spot rounded-md border border-border p-6 md:p-7 [--fx-r:320px]", className)}
    >
      <div className="relative z-[3]">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <div>
            <div className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-fg-dim">
              {eyebrow}
            </div>
            <h2 className="type-h3 text-fg">{title}</h2>
          </div>
          <div className="shrink-0 font-mono text-[11px] font-bold tracking-[0.14em] text-fg-dim">
            <span className="text-accent-tone">
              <Ticker value={answered} />
            </span>
            /{total}
          </div>
        </div>

        <div className="flex flex-col">
          {groups.map((g) => {
            const isCurrent = g.step === current;
            const canEdit = Boolean(onEdit) && g.step < current;
            return (
              <section key={g.step} className="border-t border-border-cell py-4 first:border-t-0 first:pt-0">
                <div className="mb-2 flex min-h-6 items-center justify-between gap-3">
                  <h3 className="font-sans flex items-center gap-2 leading-none">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-1 w-1 rounded-full transition-colors duration-300",
                        isCurrent ? "bg-accent-tone" : "bg-border-hover",
                      )}
                    />
                    <span
                      className={cn(
                        "font-mono text-[11px] font-bold uppercase tracking-[0.16em] transition-colors duration-300",
                        isCurrent ? "text-fg" : "text-fg-dim",
                      )}
                    >
                      {String(g.step).padStart(2, "0")} · {g.title}
                    </span>
                  </h3>
                  {canEdit ? (
                    <button
                      type="button"
                      onClick={() => onEdit?.(g.step)}
                      className="fx-link -my-2 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim hover:text-fg focus-visible:outline-none focus-visible:text-fg"
                    >
                      Módosítom
                      <span className="sr-only"> ({g.title})</span>
                    </button>
                  ) : null}
                </div>
                <dl className="flex flex-col gap-2.5">
                  {g.rows.map((r) => {
                    const ready = r.value.trim() !== "";
                    return (
                      <div key={r.label} data-ready={ready} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                        <div className="min-w-0">
                          <dt className="text-[12px] leading-snug text-fg-dim">{r.label}</dt>
                          <dd className="relative mt-0.5 min-h-[1.45rem]">
                            <AnimatePresence mode="wait" initial={false}>
                              {ready ? (
                                <motion.span
                                  key="value"
                                  initial={reduce ? false : { opacity: 0, y: 6, filter: "blur(4px)" }}
                                  animate={{ opacity: 1, y: 0, filter: "none" }}
                                  exit={{ opacity: 0 }}
                                  transition={{ duration: 0.4, ease: EASE }}
                                  className="block text-[14px] leading-snug text-fg line-clamp-2 break-words"
                                >
                                  {r.value}
                                </motion.span>
                              ) : (
                                <motion.span
                                  key="line"
                                  aria-hidden="true"
                                  initial={reduce ? false : { scaleX: 0 }}
                                  animate={{ scaleX: 1 }}
                                  exit={{ scaleX: 0, opacity: 0 }}
                                  transition={{ duration: 0.3, ease: EASE }}
                                  className="fr-line absolute left-0 top-[0.7rem] block w-3/5"
                                />
                              )}
                            </AnimatePresence>
                            {ready ? null : <span className="sr-only">Még nincs megadva</span>}
                          </dd>
                        </div>
                        <svg className="fr-check mt-[1.15rem]" width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                          <path
                            d="M2.4 6.4l2.4 2.3 4.8-5.4"
                            pathLength={1}
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    );
                  })}
                </dl>
              </section>
            );
          })}
        </div>

        {note ? <p className="mt-4 border-t border-border-cell pt-4 text-[12.5px] leading-relaxed text-fg-dim">{note}</p> : null}
      </div>
    </aside>
  );
}
