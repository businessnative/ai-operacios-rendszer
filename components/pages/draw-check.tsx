import * as React from "react";
import { cn } from "../ui/cn";

/**
 * DrawCheck — a check mark whose stroke draws in.
 *  - mode "state": draws when the nearest ancestor has data-on="true"
 *    (selection boxes, reached milestones);
 *  - mode "reveal": draws once, when the surrounding data-fx element reveals.
 */
export function DrawCheck({
  mode = "state",
  className,
  strokeWidth = 1.6,
}: {
  mode?: "state" | "reveal";
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className={cn(mode === "state" ? "pg-check" : "", "h-4 w-4 shrink-0", className)}
    >
      <path
        className={mode === "reveal" ? "fx-draw" : undefined}
        pathLength={1}
        d="M3.2 8.4 6.6 11.6 12.8 4.8"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
