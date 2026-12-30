"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../ui/cn";
import { fxWords } from "../fx/words";
import { Scramble } from "../fx/scramble";
import { useDashboard, type AgentState } from "./store";

/* Shared building blocks for the dashboard pages. Tokens only, one accent. */

export const EASE = [0.22, 1, 0.36, 1] as const;
export const SPRING = { type: "spring", stiffness: 480, damping: 38, mass: 0.9 } as const;

const BTN_BASE =
  "btn-premium inline-flex items-center justify-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] rounded-btn disabled:opacity-40 disabled:cursor-not-allowed";
export const BTN_PRIMARY = `${BTN_BASE} btn-premium-primary h-11 px-5 bg-accent text-accent-fg border border-accent`;
export const BTN_SECONDARY = `${BTN_BASE} btn-premium-secondary h-11 px-5 border border-border-strong bg-surface text-fg-muted`;
/** Compact variants: 44 px tall on touch screens, 40 px from md up. */
export const BTN_PRIMARY_SM = `${BTN_BASE} btn-premium-primary h-11 md:h-10 px-4 bg-accent text-accent-fg border border-accent`;
export const BTN_SECONDARY_SM = `${BTN_BASE} btn-premium-secondary h-11 md:h-10 px-4 border border-border-strong text-fg-muted`;
export const LINK_MONO =
  "inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-fg-muted transition-colors hover:text-fg";
export const LABEL_MONO = "font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-fg-faint";

/* ---- Page header ---- */

export function PageHeader({
  crumb,
  title,
  lead,
  action,
  badge,
}: {
  crumb: string;
  title: string;
  lead: React.ReactNode;
  action?: React.ReactNode;
  badge?: React.ReactNode;
}) {
  return (
    <header className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
      <div>
        <div className={cn(LABEL_MONO, "mb-4")}>
          <Scramble text={crumb} />
        </div>
        <div className="mb-3 flex items-center gap-3">
          <h1 className="type-h1 text-fg" data-fx="words">
            {fxWords(title)}
          </h1>
          {badge}
        </div>
        <p className="type-body max-w-lg text-fg-muted" data-fx="up" data-fx-delay="120">
          {lead}
        </p>
      </div>
      {action ? (
        <div className="shrink-0" data-fx="fade" data-fx-delay="220">
          {action}
        </div>
      ) : null}
    </header>
  );
}

export function SectionHead({
  title,
  meta,
  href,
  tag,
  id,
}: {
  title: string;
  meta?: React.ReactNode;
  href?: string;
  tag?: React.ReactNode;
  id?: string;
}) {
  return (
    <div className="mb-5 flex items-baseline justify-between gap-4">
      <div className="flex items-center gap-3">
        <h2 id={id} className="type-h3 text-fg">
          {title}
        </h2>
        {tag}
      </div>
      {href ? (
        <Link
          href={href}
          className="group font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-fg-faint transition-colors hover:text-fg-muted"
        >
          {meta} <span className="fx-arrow-x inline-block">&rarr;</span>
        </Link>
      ) : meta ? (
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-fg-faint">{meta}</span>
      ) : null}
    </div>
  );
}

/** Quiet label for anything that is sample data in the demo. */
export function SampleTag({ children = "Mintaadat" }: { children?: React.ReactNode }) {
  return (
    <span className="inline-flex h-5 shrink-0 items-center whitespace-nowrap rounded-sm border border-border-strong px-1.5 font-mono text-[9px] uppercase leading-none tracking-[0.18em] text-fg-dim">
      {children}
    </span>
  );
}

/* ---- Small visuals ---- */

/** A check mark whose stroke draws once when it mounts. */
export function DrawnCheck({
  size = 14,
  ring = false,
  className,
}: {
  size?: number;
  ring?: boolean;
  className?: string;
}) {
  return (
    <svg
      className={cn("dash-check shrink-0", className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={ring ? 1.25 : 2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ring ? <circle cx="12" cy="12" r="11" pathLength={1} /> : null}
      <path d={ring ? "M7.5 12.4l3.1 3.1 6-6.6" : "M5 12.5l4.4 4.4L19 6.8"} pathLength={1} />
    </svg>
  );
}

/** Status dot: filled accent + breathing ring only while something runs. */
export function StatusDot({ state }: { state: AgentState | "draft" }) {
  if (state === "run") {
    return <span className="fx-live block h-2 w-2 shrink-0 rounded-full bg-accent-tone text-accent-tone" aria-hidden="true" />;
  }
  if (state === "wait") {
    return <span className="block h-2 w-2 shrink-0 rounded-full border-2 dash-b-accent" aria-hidden="true" />;
  }
  if (state === "paused") {
    return <span className="block h-2 w-2 shrink-0 rounded-full border-2 dash-b-dim" aria-hidden="true" />;
  }
  return <span className="block h-2 w-2 shrink-0 rounded-full bg-fg-faint" aria-hidden="true" />;
}

/** A number that rolls to its new value instead of snapping. */
export function Ticker({ value, className }: { value: number | string; className?: string }) {
  return (
    <span className={cn("relative inline-flex tabular-nums", className)}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={String(value)}
          initial={{ y: "55%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-55%", opacity: 0 }}
          transition={{ duration: 0.32, ease: EASE }}
          className="inline-block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* ---- Controls ---- */

export function Switch({
  checked,
  onChange,
  label,
  disabled,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border px-[3px] transition-colors duration-300",
        "before:absolute before:-inset-x-1 before:-inset-y-2.5 before:content-['']",
        checked
          ? "dash-b-accent bg-[color-mix(in_oklch,var(--color-accent-tone)_22%,transparent)]"
          : "dash-b-strong bg-surface-hover",
      )}
    >
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ x: checked ? 20 : 0 }}
        transition={{ type: "spring", stiffness: 560, damping: 30 }}
        className={cn("block h-4 w-4 rounded-full transition-colors duration-300", checked ? "bg-accent-tone" : "bg-fg-dim")}
      />
    </button>
  );
}

export interface SegOption<T extends string> {
  value: T;
  label: string;
  count?: number;
}

/** Radio group drawn as tabs; the highlight slides to the chosen option. */
export function Segmented<T extends string>({
  id,
  label,
  options,
  value,
  onChange,
  className,
}: {
  /** Unique per group (drives the shared-layout highlight). */
  id: string;
  label: string;
  options: SegOption<T>[];
  value: T;
  onChange: (next: T) => void;
  className?: string;
}) {
  function onKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    const dir =
      e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (index + dir + options.length) % options.length;
    onChange(options[next].value);
    const group = e.currentTarget.parentElement;
    window.requestAnimationFrame(() => {
      group?.querySelectorAll<HTMLButtonElement>('[role="radio"]')[next]?.focus();
    });
  }

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn("inline-flex max-w-full flex-wrap gap-1 rounded-md border border-border bg-surface p-1", className)}
    >
      {options.map((o, i) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(o.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              "relative h-11 rounded-sm px-3.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] transition-colors duration-300 md:h-9",
              on ? "text-fg" : "text-fg-dim hover:text-fg-muted",
            )}
          >
            {on ? (
              <motion.span
                layoutId={`${id}-seg`}
                transition={SPRING}
                className="absolute inset-0 rounded-sm border dash-b-strong bg-surface-hover"
                aria-hidden="true"
              />
            ) : null}
            <span className="relative z-[1] inline-flex items-center gap-1.5">
              {o.label}
              {o.count !== undefined ? <span className={on ? "text-accent-tone" : "text-fg-faint"}>{o.count}</span> : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** Usage meter: the fill arrives from the left when its panel is revealed. */
export function Meter({
  label,
  used,
  total,
  percent,
  index = 0,
  replay = false,
}: {
  label: string;
  used: React.ReactNode;
  total: React.ReactNode;
  percent: number;
  index?: number;
  replay?: boolean;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm text-fg-muted">{label}</span>
        <span className="text-sm tabular-nums text-fg-dim">
          <span className="font-medium text-fg">{used}</span> / {total}
        </span>
      </div>
      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-[color-mix(in_oklch,var(--color-fg)_8%,transparent)]"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percent)}
      >
        <div
          className="dash-meter-fill h-full w-full bg-accent-tone"
          data-replay={replay ? "" : undefined}
          style={{ "--v": Math.min(1, percent / 100), "--i": index } as React.CSSProperties}
        />
      </div>
    </div>
  );
}

/* ---- Inline "saved" confirmation ---- */

/** `const [stamp, flash] = useSavedFlash()` → `<SavedMark stamp={stamp} />`. */
export function useSavedFlash(): [number, () => void] {
  const [stamp, setStamp] = React.useState(0);
  const flash = React.useCallback(() => setStamp((s) => s + 1), []);
  return [stamp, flash];
}

export function SavedMark({
  stamp,
  label = "Mentve",
  className = "inline-flex",
}: {
  stamp: number;
  label?: string;
  /** Display utility (default `inline-flex`); pass e.g. `hidden md:inline-flex` to hide it on small screens. */
  className?: string;
}) {
  const [shown, setShown] = React.useState(0);
  React.useEffect(() => {
    if (!stamp) return;
    setShown(stamp);
    const t = window.setTimeout(() => setShown(0), 1900);
    return () => window.clearTimeout(t);
  }, [stamp]);

  return (
    <span role="status" className={cn("h-5 items-center", className)}>
      <AnimatePresence>
        {shown ? (
          <motion.span
            key={shown}
            initial={{ opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.5, ease: EASE } }}
            transition={{ duration: 0.25, ease: EASE }}
            className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-accent-tone"
          >
            <DrawnCheck size={12} />
            {label}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </span>
  );
}

/* ---- Loading + empty ---- */

export function Skel({ className }: { className?: string }) {
  return <span className={cn("dash-skel block", className)} aria-hidden="true" />;
}

export function SkeletonRows({ rows = 3, className }: { rows?: number; className?: string }) {
  return (
    <div className={cn("divide-y divide-border-cell overflow-hidden rounded-md border border-border bg-surface", className)}>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 px-5 py-5 md:px-6">
          <Skel className="h-8 w-8 rounded-full" />
          <div className="flex-1 space-y-2.5">
            <Skel className="h-3 w-1/3" />
            <Skel className="h-3 w-3/5" />
          </div>
          <Skel className="hidden h-6 w-16 sm:block" />
        </div>
      ))}
    </div>
  );
}

export function SkeletonCells({ cells = 4, className }: { cells?: number; className?: string }) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border-cell",
        cells === 4 ? "lg:grid-cols-4" : "md:grid-cols-3",
        className,
      )}
    >
      {Array.from({ length: cells }).map((_, i) => (
        <div key={i} className="flex min-h-[150px] flex-col gap-4 bg-surface p-5 md:p-6">
          <Skel className="h-3 w-1/2" />
          <Skel className="mt-auto h-7 w-2/3" />
          <Skel className="h-3 w-1/3" />
        </div>
      ))}
    </div>
  );
}

/** Shows `fallback` during the short first-paint load, then the real content. */
export function Ready({ fallback, children }: { fallback: React.ReactNode; children: React.ReactNode }) {
  const { ready } = useDashboard();
  if (ready) return <>{children}</>;
  return (
    <div role="status" aria-label="Betöltés">
      {fallback}
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  text,
  children,
}: {
  icon?: React.ReactNode;
  title: string;
  text: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="dash-b-strong rounded-md border border-dashed bg-[color-mix(in_oklch,var(--color-surface)_60%,transparent)] p-8 text-center md:p-10">
      {icon ? (
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-border-strong text-accent-tone">
          {icon}
        </div>
      ) : null}
      <div className="font-display text-2xl text-fg">{title}</div>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-fg-dim">{text}</p>
      {children ? <div className="mt-6 flex flex-wrap items-center justify-center gap-3">{children}</div> : null}
    </div>
  );
}
