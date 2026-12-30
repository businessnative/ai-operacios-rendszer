"use client";

import * as React from "react";
import { cn } from "../ui/cn";

/** Alert glyph + text in a bordered box (`kind` picks error or success). */
export function AlertIcon({ kind = "error" }: { kind?: "error" | "success" }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.4" stroke="currentColor" strokeWidth="1.3" />
      {kind === "error" ? (
        <>
          <path d="M8 4.8v3.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="8" cy="11" r="0.85" fill="currentColor" />
        </>
      ) : (
        <path d="M5 8.2l2.1 2 3.9-4.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}

/**
 * Selectable options — the shared language for single-choice groups (contact
 * form, questionnaire) and multi-select chips (onboarding).
 * Styles: styles/fx-forms.css (`.fo-*`). The cursor light is the motion layer's
 * `.fx-spot`, the selected wash is the existing `.card-veil`.
 */

const labelClass =
  "block font-mono text-[12px] font-bold tracking-[0.18em] uppercase text-fg-dim mb-4";

export function CheckGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M2.4 6.4l2.4 2.3 4.8-5.4"
        pathLength={1}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Single-choice group as a closed cell grid. Native radios stay in the DOM
 * (visually hidden), so arrow keys, Space and form semantics all work; the
 * visible marker is a ring that fills and draws a check when chosen.
 */
export function OptionGroup({
  label,
  options,
  value,
  onChange,
  required = false,
  error = false,
}: {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  /** The group was required and skipped — the grid frame turns to the error colour. */
  error?: boolean;
}) {
  const labelId = React.useId();
  return (
    <div
      role="radiogroup"
      aria-labelledby={labelId}
      aria-required={required || undefined}
      aria-invalid={error || undefined}
    >
      <div id={labelId} className={cn(labelClass, value !== "" && "text-fg-muted")}>
        {label}
        {required && (
          <span className="ml-1 text-fg-dim" aria-hidden="true">
            *
          </span>
        )}
      </div>
      {/* Closed grid: the container draws the rounded frame and clips the
          cells to it; each cell draws only the rule under it. No shadow,
          nothing moves. */}
      <div className="fo-grid grid grid-cols-1 overflow-hidden rounded-md border" data-error={error ? "" : undefined}>
        {options.map((opt) => {
          const selected = value === opt;
          return (
            <label
              key={opt}
              data-selected={selected || undefined}
              className={cn(
                "fo-cell fx-spot card-veil flex min-h-[3.25rem] items-center gap-3.5 cursor-pointer px-5 py-3.5 border-b last:border-b-0 first:rounded-t-[inherit] last:rounded-b-[inherit] text-[15px] [--fx-r:260px] [--fx-edge-r:200px]",
                selected ? "bg-surface-hover text-fg" : "text-fg-muted hover:text-fg",
              )}
            >
              <input
                type="radio"
                name={labelId}
                value={opt}
                checked={selected}
                onChange={() => onChange(opt)}
                className="sr-only"
              />
              <span className="fo-mark" aria-hidden="true">
                <CheckGlyph />
              </span>
              <span className="relative z-[3]">{opt}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

/** Multi-select tag (toggle button). */
export function Chip({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button type="button" onClick={onClick} aria-pressed={pressed} className="fo-chip">
      <span className="fo-mark" data-shape="square" aria-hidden="true">
        <CheckGlyph />
      </span>
      {children}
    </button>
  );
}
