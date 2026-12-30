"use client";

import * as React from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "../ui/cn";
import { useReducedSafe } from "./use-reduced";

/**
 * Tilt — a framed object (product screenshot, phone, document) leans a few
 * degrees toward the pointer and catches a moving highlight. For large,
 * singular showpieces only — never for ordinary cards (cards do not move).
 */
export interface TiltProps {
  children: React.ReactNode;
  className?: string;
  /** Max rotation in degrees (keep ≤ 6). */
  max?: number;
  /** Show the moving highlight. */
  glare?: boolean;
  /** Radius class of the framed child (e.g. "rounded-lg") so the highlight
   *  follows its corners. */
  radiusClassName?: string;
}

export function Tilt({
  children,
  className,
  max = 4,
  glare = true,
  radiusClassName,
}: TiltProps) {
  const reduce = useReducedSafe();
  const ref = React.useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 120, damping: 18, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 120, damping: 18, mass: 0.6 });
  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const glareX = useTransform(sx, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(sy, [0, 1], ["0%", "100%"]);
  const glareBg = useMotionTemplate`radial-gradient(520px circle at ${glareX} ${glareY}, color-mix(in oklch, var(--color-accent-tone) 14%, transparent), transparent 60%)`;
  const [active, setActive] = React.useState(false);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType === "touch" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }
  function onLeave() {
    px.set(0.5);
    py.set(0.5);
    setActive(false);
  }

  return (
    <div
      ref={ref}
      className={cn("[perspective:1400px]", className)}
      onPointerMove={onMove}
      onPointerEnter={(e) => e.pointerType !== "touch" && setActive(true)}
      onPointerLeave={onLeave}
    >
      <motion.div
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={cn("relative", radiusClassName)}
      >
        {children}
        {glare && !reduce ? (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-500"
            style={{ background: glareBg, opacity: active ? 1 : 0 }}
          />
        ) : null}
      </motion.div>
    </div>
  );
}
