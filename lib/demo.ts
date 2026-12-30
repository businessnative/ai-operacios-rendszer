/**
 * One-click demo mode helpers. The "ops-demo" cookie (set on /bejelentkezes)
 * lets visitors browse the dashboard without a Supabase session — the
 * middleware allows /dashboard through when it is present.
 */

export const DEMO_COOKIE = "ops-demo";

/** Sample user shown wherever the dashboard would use Supabase user data. */
export const DEMO_USER = {
  name: "Minta Márton",
  email: "demo@orma.example",
} as const;

/** Client-side check for demo mode (reads document.cookie). */
export function isDemoClient(): boolean {
  if (typeof document === "undefined") return false;
  return document.cookie
    .split(";")
    .some((c) => c.trim().startsWith(`${DEMO_COOKIE}=1`));
}

/** Client-side removal of the demo cookie (used by sign-out). */
export function clearDemoCookie() {
  if (typeof document === "undefined") return;
  document.cookie = `${DEMO_COOKIE}=; path=/; max-age=0; samesite=lax`;
}
