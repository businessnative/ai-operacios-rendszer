"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Hydration-safe reduced-motion flag. `useReducedMotion()` is already `true`
 * on the first client render, while the server always renders the full-motion
 * tree — which makes React throw a hydration mismatch for reduced-motion
 * visitors. This hook reports `false` until the component has mounted, so the
 * first client render matches the server, then flips.
 */
export function useReducedSafe(): boolean {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  return mounted && Boolean(reduce);
}
