"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

/** Routes that render as a full-screen overlay (dashboard, auth). The public
 *  navbar and footer would sit behind them, still reachable by keyboard and
 *  screen readers — so they are not rendered there at all. */
const OVERLAY_ROUTES = [
  "/dashboard",
  "/bejelentkezes",
  "/regisztracio",
  "/elfelejtett-jelszo",
  "/uj-jelszo",
];

export function ChromeGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const overlay = OVERLAY_ROUTES.some((r) => pathname === r || pathname.startsWith(`${r}/`));
  return overlay ? null : <>{children}</>;
}
