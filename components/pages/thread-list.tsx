"use client";

import * as React from "react";
import { cn } from "../ui/cn";

/**
 * ThreadList — a vertical rule that draws itself as the reader scrolls, and
 * lights the node of every block it has reached. It leads the eye from one
 * block to the next and shows how far through the sequence you are.
 *
 * Markup contract (children can be server-rendered):
 *   <ThreadList>
 *     <div data-thread-row className="relative pl-10">
 *       <span data-thread-node className="pg-thread-node top-2" />
 *       …content…
 *     </div>
 *   </ThreadList>
 * Rows get data-on="true|false"; the node inside follows. The reading line
 * sits at `lineRatio` of the viewport height (match it with the index rail).
 */
export function ThreadList({
  children,
  className,
  lineRatio = 0.45,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  lineRatio?: number;
  style?: React.CSSProperties;
}) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const root = ref.current;
    if (!root) return;
    let raf = 0;
    let near = true;

    const update = () => {
      raf = 0;
      const line = window.innerHeight * lineRatio;
      const r = root.getBoundingClientRect();
      const p = r.height > 0 ? Math.min(1, Math.max(0, (line - r.top) / r.height)) : 0;
      root.style.setProperty("--p", p.toFixed(4));
      root.querySelectorAll<HTMLElement>("[data-thread-row]").forEach((row) => {
        const node = row.querySelector<HTMLElement>("[data-thread-node]");
        const top = (node ?? row).getBoundingClientRect().top;
        const on = top - line <= 4 ? "true" : "false";
        if (row.getAttribute("data-on") !== on) row.setAttribute("data-on", on);
        if (node && node.getAttribute("data-on") !== on) node.setAttribute("data-on", on);
      });
    };
    const onScroll = () => {
      if (near && !raf) raf = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (near) onScroll();
      },
      { rootMargin: "40% 0px 40% 0px" },
    );
    io.observe(root);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [lineRatio]);

  return (
    <div ref={ref} className={cn("pg-thread", className)} style={style}>
      <span className="pg-thread-track" aria-hidden="true" />
      <span className="pg-thread-fill" aria-hidden="true" />
      {children}
    </div>
  );
}
