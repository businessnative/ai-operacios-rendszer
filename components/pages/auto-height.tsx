"use client";

import * as React from "react";
import { cn } from "../ui/cn";

/**
 * AutoHeight — the wrapper eases to its content's height when the content
 * changes (a list that swaps between a short and a long version), so the card
 * and everything under it glide instead of snapping.
 */
export function AutoHeight({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const inner = React.useRef<HTMLDivElement>(null);
  const [height, setHeight] = React.useState<number | undefined>(undefined);

  React.useEffect(() => {
    const el = inner.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className={cn("pg-autoheight", className)} style={{ height }}>
      <div ref={inner}>{children}</div>
    </div>
  );
}
