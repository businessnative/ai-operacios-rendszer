import * as React from "react";
import { cn } from "./cn";
import { Scramble } from "../fx/scramble";

/**
 * Bare mono eyebrow label.
 *
 * It is a flat IBM Plex Mono label (12px / 700 / +0.18em /
 * UPPERCASE) preceded by a single small accent dot. It is not a bordered chip.
 * Every section header and the hero use this one component so the eyebrow
 * language is consistent across the whole page.
 */
export interface EyebrowProps {
  children: React.ReactNode;
  /** Show the leading accent dot (default true). */
  dot?: boolean;
  className?: string;
}

export function Eyebrow({ children, dot = true, className }: EyebrowProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      {dot ? (
        <span
          aria-hidden="true"
          className="h-1 w-1 rounded-full bg-accent-tone shrink-0"
        />
      ) : null}
      <span className="font-mono text-[12px] font-bold tracking-[0.18em] uppercase text-fg-muted">
        {typeof children === "string" ? <Scramble text={children} /> : children}
      </span>
    </span>
  );
}
