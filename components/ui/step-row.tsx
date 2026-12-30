import * as React from "react";
import { cn } from "./cn";

export interface StepRowProps extends React.HTMLAttributes<HTMLDivElement> {
  number: string;
  title: string;
  description: string;
  /**
   * Progress state when the row sits on a progress rail (see ProcessSteps):
   * the active step's number lights in the accent, finished ones settle,
   * upcoming ones stay dim. Omit it for a plain, rail-less row.
   */
  state?: "upcoming" | "active" | "done";
}

export const StepRow = React.forwardRef<HTMLDivElement, StepRowProps>(
  function StepRow({ className, number, title, description, state, ...props }, ref) {
    return (
      <div
        ref={ref}
        data-state={state}
        className={cn(
          "step-row group relative grid grid-cols-1 md:grid-cols-[80px_1fr] gap-4 md:gap-10 py-8 md:py-10 border-t border-border first:border-t-0",
          className,
        )}
        {...props}
      >
        {state ? <span aria-hidden="true" className="step-node" /> : null}
        <div
          className={cn(
            "step-num font-mono text-3xl md:text-4xl font-bold transition-colors duration-500 leading-none tabular-nums",
            state ? "" : "text-fg/[0.10] group-hover:text-fg/[0.18]",
          )}
        >
          {number}
        </div>
        <div>
          <h3 className="type-h3 text-fg mb-3">{title}</h3>
          <p className="font-sans text-base text-fg-muted leading-relaxed max-w-lg">
            {description}
          </p>
        </div>
      </div>
    );
  },
);
