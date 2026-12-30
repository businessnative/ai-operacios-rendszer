import * as React from "react";
import { cn } from "./cn";

export interface CornerFrameProps {
  className?: string;
  /** Inset variant pushes corners 6 units in from the parent edges (hero decoration). */
  inset?: boolean;
}

/**
 * Renders 4 absolutely-positioned corner brackets.
 * Place inside a `relative` parent.
 */
export function CornerFrame({ className, inset = false }: CornerFrameProps) {
  const border = cn("absolute w-8 h-8 border-border-strong", className);
  const t = inset ? "top-6" : "top-0";
  const b = inset ? "bottom-6" : "bottom-0";
  const l = inset ? "left-6" : "left-0";
  const r = inset ? "right-6" : "right-0";
  return (
    <>
      <div aria-hidden="true" className={cn(border, t, l, "border-t border-l")} />
      <div aria-hidden="true" className={cn(border, t, r, "border-t border-r")} />
      <div aria-hidden="true" className={cn(border, b, l, "border-b border-l")} />
      <div aria-hidden="true" className={cn(border, b, r, "border-b border-r")} />
    </>
  );
}
