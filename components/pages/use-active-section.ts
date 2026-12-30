"use client";

import * as React from "react";

/**
 * useActiveSection — which of the given element ids is "being read".
 * A section becomes active when its top edge (or its [data-section-probe]
 * child, if it has one) crosses a reading line placed at `lineRatio` of the
 * viewport height. The hook also writes `--p` (0..1, how far
 * the reading line has travelled through the whole set) onto `progressRef`, so
 * a rail can fill without re-rendering React on every scroll frame.
 */
export function useActiveSection(ids: readonly string[], lineRatio = 0.32) {
  const [active, setActive] = React.useState<string>(ids[0] ?? "");
  const progressRef = React.useRef<HTMLElement | null>(null);
  const key = ids.join("|");

  React.useEffect(() => {
    const list = key ? key.split("|") : [];
    if (!list.length) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const line = window.innerHeight * lineRatio;
      let current = list[0];
      let top = Infinity;
      let bottom = -Infinity;
      for (const id of list) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        // A section may mark the exact point that should cross the line
        // (e.g. its node on a thread) with [data-section-probe].
        const probe = el.querySelector("[data-section-probe]");
        const probeTop = probe ? probe.getBoundingClientRect().top : r.top;
        if (probeTop - line <= 4) current = id;
        if (r.top < top) top = r.top;
        if (r.bottom > bottom) bottom = r.bottom;
      }
      setActive((prev) => (prev === current ? prev : current));
      const span = bottom - top;
      const p = span > 0 ? Math.min(1, Math.max(0, (line - top) / span)) : 0;
      progressRef.current?.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [key, lineRatio]);

  return { active, progressRef };
}
