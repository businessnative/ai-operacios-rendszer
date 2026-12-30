import * as React from "react";
import { cn } from "./cn";

/**
 * Thin flat rule anchored to the top of a section, visually linking
 * consecutive sections without the hard border the `border-t` rule creates.
 * Used on top of (not instead of) the section's `border-t border-border`.
 * Flat fill (no gradient) per the design system: NO gradient anywhere.
 */
export function SectionDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute top-0 left-1/4 right-1/4 h-px bg-border-cell",
        className,
      )}
    />
  );
}
