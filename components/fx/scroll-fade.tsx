"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedSafe } from "./use-reduced";

/**
 * ScrollFade — hero content eases away as the page scrolls past it: it drifts
 * up a little slower than the scroll and dissolves, so the next section seems
 * to rise over it. Scroll-linked (no timers), off under reduced motion.
 */
export function ScrollFade({
  children,
  className,
  distance = 70,
  range = 520,
}: {
  children: React.ReactNode;
  className?: string;
  /** px the content travels over the range. */
  distance?: number;
  /** Scroll px over which the effect completes. */
  range?: number;
}) {
  const reduce = useReducedSafe();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, range], [0, distance]);
  const opacity = useTransform(scrollY, [0, range * 0.85], [1, 0]);

  // Same element either way (no remount when the reduced-motion flag settles).
  return (
    <motion.div className={className} style={reduce ? undefined : { y, opacity }}>
      {children}
    </motion.div>
  );
}
