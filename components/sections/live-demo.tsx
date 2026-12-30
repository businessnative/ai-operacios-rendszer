"use client";

import * as React from "react";
import { MousePointerClick } from "lucide-react";
import { cn } from "../ui/cn";
import { DEMO_COOKIE } from "../../lib/demo";

/**
 * LiveDemo — the homepage frame is not a mock-up but the real dashboard (the
 * very app a client sees after signing in), embedded with its demo data. One
 * click on a menu item or a button and the visitor is using the product, on
 * every screen size.
 *
 * - The embed loads only when the section approaches the viewport.
 * - Until it is clicked the frame does not capture the pointer, so scrolling
 *   the page over it never gets trapped inside the dashboard. The first click
 *   is passed straight to the element under the pointer (a menu item, a
 *   button), so the dashboard simply works when clicked; moving the pointer
 *   out, clicking elsewhere or scrolling the frame away hands scrolling back
 *   to the page.
 * - Inside the frame the dashboard always runs with the demo persona and
 *   sample data (see `useWorkspaceUser` — embedded = demo), also for a
 *   signed-in visitor, whose own session and dashboard stay untouched.
 * - Links that lead out of the dashboard open in the page, not in the frame.
 * - `fallback` (the working miniature) only appears if the embed cannot load.
 */
const demoCookie = `${DEMO_COOKIE}=1; path=/; max-age=86400; samesite=lax`;

export function LiveDemo({ fallback }: { fallback: React.ReactNode }) {
  const hostRef = React.useRef<HTMLDivElement>(null);
  const frameRef = React.useRef<HTMLIFrameElement>(null);
  const usedRef = React.useRef(false);
  const [mode, setMode] = React.useState<"live" | "mock">("live");
  const [src, setSrc] = React.useState<string | null>(null);
  const [loaded, setLoaded] = React.useState(false);
  const [active, setActive] = React.useState(false);

  // Load lazily, just before the section scrolls into view.
  React.useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        // A visitor with a session of THIS Supabase project gets in on that
        // session (the demo cookie would switch their real dashboard to demo
        // mode). Everyone else gets the demo cookie the dashboard guard needs.
        const ref = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").match(/\/\/([^.]+)\./)?.[1];
        const hasSession =
          Boolean(ref) &&
          document.cookie.split(";").some((c) => c.trim().startsWith(`sb-${ref}-auth-token`));
        if (!hasSession) document.cookie = demoCookie;
        setSrc("/dashboard");
      },
      { rootMargin: "700px 0px" },
    );
    io.observe(host);
    return () => io.disconnect();
  }, []);

  // If the embed has not come up after a while, show the miniature instead.
  React.useEffect(() => {
    if (!src || loaded) return;
    const id = window.setTimeout(() => setMode("mock"), 20000);
    return () => window.clearTimeout(id);
  }, [src, loaded]);

  const framePath = () => {
    try {
      return frameRef.current?.contentWindow?.location.pathname ?? null;
    } catch {
      return null;
    }
  };

  const handleLoad = () => {
    const path = framePath();
    if (path && !path.startsWith("/dashboard")) {
      // The guard bounced the embed to the login page: the visitor's session
      // cookie is stale. Fall back to demo access and load the dashboard again.
      if (!usedRef.current) {
        document.cookie = demoCookie;
        frameRef.current?.contentWindow?.location.replace("/dashboard");
      }
      return;
    }
    setLoaded(true);
  };

  // Once the visitor is using the frame: a link that leaves the dashboard
  // (website, contact, sign-out) takes the whole page there.
  React.useEffect(() => {
    if (!loaded) return;
    const id = window.setInterval(() => {
      if (!usedRef.current) return;
      const path = framePath();
      if (path && !path.startsWith("/dashboard")) {
        window.clearInterval(id);
        const loc = frameRef.current?.contentWindow?.location;
        window.location.assign(path + (loc?.search ?? "") + (loc?.hash ?? ""));
      }
    }, 350);
    return () => window.clearInterval(id);
  }, [loaded]);

  // Hand the pointer back to the page: click outside, or the frame leaves view.
  React.useEffect(() => {
    if (!active) return;
    const host = hostRef.current;
    const onDown = (e: PointerEvent) => {
      if (!host?.contains(e.target as Node)) setActive(false);
    };
    document.addEventListener("pointerdown", onDown);
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setActive(false);
    });
    if (host) io.observe(host);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      io.disconnect();
    };
  }, [active]);

  if (mode === "mock") return <div ref={hostRef}>{fallback}</div>;

  return (
    <div ref={hostRef} className="relative">
      <div
        className={cn(
          "relative overflow-hidden rounded-lg border bg-surface shadow-[0_40px_120px_-40px_oklch(0_0_0/0.6)] transition-colors duration-500",
          active ? "border-accent-tone/70" : "border-border-strong",
        )}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setActive(false);
        }}
      >
        {/* Window chrome */}
        <div className="flex h-10 items-center gap-3 border-b border-border bg-page-bg/60 px-4">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-fg-faint/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-fg-faint/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-fg-faint/30" />
          </div>
          <div
            aria-hidden="true"
            className="mx-auto hidden rounded-sm border border-border px-3 py-0.5 font-mono text-[10px] tracking-[0.12em] text-fg-dim sm:block"
          >
            orma.example/dashboard
          </div>
          <span className="ml-auto inline-flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-fg-dim sm:ml-0">
            <span
              aria-hidden="true"
              className={cn(
                "h-1.5 w-1.5 rounded-full transition-colors duration-500",
                active ? "bg-accent-tone" : "bg-fg-faint",
              )}
            />
            Élő demó · mintaadat
          </span>
        </div>

        <div className="relative h-[720px] max-h-[calc(100svh-9rem)] min-h-[560px] bg-page-bg">
          {src ? (
            <iframe
              ref={frameRef}
              src={src}
              title="Az Orma Studio vezérlőpultja, élő demó mintaadatokkal"
              onLoad={handleLoad}
              tabIndex={active ? 0 : -1}
              className={cn(
                "absolute inset-0 h-full w-full border-0 transition-opacity duration-700",
                loaded ? "opacity-100" : "opacity-0",
                active ? "pointer-events-auto" : "pointer-events-none",
              )}
            />
          ) : null}

          {/* Loading state — a quiet skeleton of the dashboard's layout. */}
          {!loaded ? (
            <div aria-hidden="true" className="absolute inset-0 grid md:grid-cols-[220px_minmax(0,1fr)]">
              <div className="hidden border-r border-border bg-page-bg/40 p-5 md:block">
                <div className="h-5 w-28 rounded-sm bg-surface-hover" />
                <div className="mt-8 space-y-3">
                  {[72, 60, 54, 80, 58].map((w, i) => (
                    <div key={i} className="h-3 rounded-sm bg-surface-hover" style={{ width: `${w}%` }} />
                  ))}
                </div>
              </div>
              <div className="p-6 md:p-10">
                <div className="h-3 w-40 rounded-sm bg-surface-hover" />
                <div className="mt-5 h-10 w-full max-w-80 rounded-sm bg-surface-hover" />
                <div className="mt-10 h-24 rounded-md border border-border bg-surface" />
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div className="h-52 rounded-md border border-border bg-surface" />
                  <div className="hidden h-52 rounded-md border border-border bg-surface md:block" />
                </div>
              </div>
            </div>
          ) : null}

          {/* Click-to-use gate: until clicked, the page keeps the pointer. */}
          {loaded && !active ? (
            <button
              type="button"
              onClick={(e) => {
                usedRef.current = true;
                setActive(true);
                // The first click already counts: hand it to whatever sits
                // under the pointer inside the dashboard, so "click a menu
                // item" works straight away instead of needing a second click.
                const frame = frameRef.current;
                if (!frame) return;
                frame.focus();
                if (e.detail === 0) return; // keyboard activation: just enter the frame
                try {
                  const r = frame.getBoundingClientRect();
                  const hit = frame.contentDocument?.elementFromPoint(
                    e.clientX - r.left,
                    e.clientY - r.top,
                  );
                  const target = hit?.closest<HTMLElement>(
                    'a[href], button, [role="button"], [role="tab"], [role="switch"], input, label, summary',
                  );
                  target?.click();
                  target?.focus?.();
                } catch {
                  /* frame not reachable — the visitor simply clicks again */
                }
              }}
              className="group absolute inset-0 flex cursor-pointer items-end justify-end p-4 focus-visible:outline-none md:p-5"
              aria-label="A demó vezérlőpult használata ebben a keretben"
            >
              <span className="inline-flex items-center gap-2.5 rounded-full border border-border-strong bg-page-bg/85 px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-fg-muted backdrop-blur-md transition-colors duration-300 group-hover:border-accent-tone group-hover:text-fg group-focus-visible:border-accent-tone group-focus-visible:text-fg">
                <MousePointerClick aria-hidden="true" className="h-3.5 w-3.5 text-accent-tone" />
                Élő, kattintható demó
              </span>
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
