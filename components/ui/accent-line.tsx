import * as React from "react";
import { cn } from "./cn";

export interface AccentLineProps {
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export function AccentLine({
  orientation = "horizontal",
  className,
}: AccentLineProps) {
  if (orientation === "vertical") {
    return (
      <div aria-hidden="true" className={cn("h-48 accent-line-vertical", className)} />
    );
  }
  return <div aria-hidden="true" className={cn("w-16 accent-line", className)} />;
}
