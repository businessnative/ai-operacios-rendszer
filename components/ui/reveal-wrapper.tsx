"use client";

import * as React from "react";
import {motion, type HTMLMotionProps } from "framer-motion";
import { useReducedSafe } from "../fx/use-reduced";
import { cn } from "./cn";

export interface RevealUpProps
  extends Omit<
    HTMLMotionProps<"div">,
    "initial" | "animate" | "whileInView" | "viewport" | "transition"
  > {
  delay?: number;
  className?: string;
  children: React.ReactNode;
}

export function RevealUp({
  delay = 0,
  className,
  children,
  ...rest
}: RevealUpProps) {
  const shouldReduceMotion = useReducedSafe();

  // Users with prefers-reduced-motion see content immediately — no y-shift,
  // no blur, no delay cascade. Matches WCAG 2.3.3.
  if (shouldReduceMotion) {
    return (
      <div className={cn(className)} {...(rest as React.HTMLAttributes<HTMLDivElement>)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.55,
        delay: delay / 1000,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ willChange: "transform, opacity" }}
      className={cn(className)}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

// Backward compat alias — existing code imports `RevealWrapper` from this file.
export const RevealWrapper = RevealUp;
