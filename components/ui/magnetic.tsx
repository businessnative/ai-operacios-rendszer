"use client";

import * as React from "react";
import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useReducedSafe } from "../fx/use-reduced";

/**
 * Magnetic wrapper — the child pulls subtly toward the cursor (strength ≤ 0.35)
 * and springs back on leave. Uses motion values outside the React render cycle
 * (no setState per pointer move) so it stays 60fps on every device.
 *
 * Optional `onActivate`/`onRelease` fire on enter/leave so a parent can react
 * (e.g. the hero grid "noticing" a hovered CTA).
 */

export interface MagneticProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
  onActivate?: (rect: DOMRect) => void;
  onRelease?: () => void;
}

export function Magnetic({
  children,
  strength = 0.3,
  className,
  onActivate,
  onRelease,
}: MagneticProps) {
  const reduce = useReducedSafe();
  const ref = React.useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  }

  function handleEnter() {
    if (ref.current) onActivate?.(ref.current.getBoundingClientRect());
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
    onRelease?.();
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={reduce ? undefined : { x: sx, y: sy }}
      onPointerMove={handleMove}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
    >
      {children}
    </motion.div>
  );
}
