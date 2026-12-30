import * as React from "react";
import { cn } from "../ui/cn";

/**
 * RollingNumber — an odometer. Each digit sits on its own 0–9 strip that
 * slides to the new value, so a changed total visibly "rolls" to where it is
 * going. Pure CSS transition (styles/fx-pages.css), so it needs no client JS
 * of its own: re-render it with a new `value` and the strips move.
 * The real value is always in the accessibility tree; the strips are hidden.
 */
const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

export function formatHu(n: number): string {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export function RollingNumber({
  value,
  suffix,
  className,
}: {
  value: number;
  /** Static text after the number, e.g. " Ft". */
  suffix?: string;
  className?: string;
}) {
  const text = formatHu(value);
  const chars = text.split("");
  return (
    <span className={cn("pg-roll", className)}>
      <span className="sr-only">
        {text}
        {suffix}
      </span>
      <span aria-hidden="true" className="inline-flex items-end">
        {chars.map((ch, i) => {
          // Key from the right so a digit keeps its strip when the number
          // gains or loses a leading digit.
          const fromRight = chars.length - 1 - i;
          if (!/\d/.test(ch)) {
            return (
              <span key={`s${fromRight}`} className="block h-[1em] w-[0.28em]" />
            );
          }
          return (
            <span key={`d${fromRight}`} className="pg-roll-col">
              <span
                className="pg-roll-strip"
                style={
                  { "--d": Number(ch), "--i": fromRight } as React.CSSProperties
                }
              >
                {DIGITS.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </span>
            </span>
          );
        })}
        {suffix ? <span className="block h-[1em] whitespace-pre">{suffix}</span> : null}
      </span>
    </span>
  );
}
