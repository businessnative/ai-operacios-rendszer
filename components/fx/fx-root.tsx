"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

/**
 * FxRoot — the single client engine behind the motion layer.
 * Mounted once in the root layout. It owns:
 *   1. scroll reveals   — [data-fx] elements get [data-in] when they enter the
 *                         viewport; elements entering together are staggered;
 *   2. edge light       — .fx-spot / [data-fx-track] elements receive
 *                         --mx / --my / --fx-near / --fx-in (edges only —
 *                         there is deliberately no page-wide cursor glow);
 *   3. scroll progress  — the thin accent line at the top of the page;
 * State is written as attributes / CSS variables (never classes), so a React
 * re-render of the host element cannot wipe it.
 */

const NEAR_RADIUS = 90;

interface SpotState {
  near: number;
  into: number;
  tNear: number;
  tInto: number;
}

export function FxRoot() {
  const pathname = usePathname();
  const progressRef = React.useRef<HTMLDivElement>(null);

  // ── 1. Reveals ──────────────────────────────────────────────────────────
  React.useEffect(() => {
    const root = document.documentElement;
    root.classList.add("fx");
    (window as unknown as { __fxReady?: boolean }).__fxReady = true;

    const seen = new WeakSet<Element>();
    const reveal = (els: HTMLElement[]) => {
      els.sort((a, b) =>
        a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
      );
      els.forEach((el, k) => {
        const own = Number(el.getAttribute("data-fx-delay") || 0);
        const delay = own + Math.min(k, 8) * 70;
        el.style.setProperty("--fx-d", `${delay}ms`);
        el.setAttribute("data-in", "");
        window.setTimeout(() => el.setAttribute("data-done", ""), delay + 1600);
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        const batch: HTMLElement[] = [];
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          io.unobserve(e.target);
          batch.push(e.target as HTMLElement);
        }
        if (batch.length) reveal(batch);
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    );

    let scanRaf = 0;
    const scan = () => {
      scanRaf = 0;
      document.querySelectorAll<HTMLElement>("[data-fx]:not([data-in])").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    };
    scan();
    const mo = new MutationObserver(() => {
      if (!scanRaf) scanRaf = requestAnimationFrame(scan);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(scanRaf);
    };
  }, []);

  // ── 2–3. Edge light, scroll progress ───────────────────────────
  React.useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Scroll progress
    const progress = progressRef.current;
    let progRaf = 0;
    const updateProgress = () => {
      progRaf = 0;
      if (!progress) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 80 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progress.style.setProperty("--fx-p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!progRaf) progRaf = requestAnimationFrame(updateProgress);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateProgress();

    if (!fine) {
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        cancelAnimationFrame(progRaf);
      };
    }

    // Pointer light
    const states = new Map<HTMLElement, SpotState>();
    const pointer = { x: -9999, y: -9999, inside: false };
    let raf = 0;

    const measure = () => {
      const els = document.querySelectorAll<HTMLElement>(".fx-spot, [data-fx-track]");
      const writes: Array<() => void> = [];
      const live = new Set<HTMLElement>();
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -NEAR_RADIUS || r.top > window.innerHeight + NEAR_RADIUS) return;
        const dx = Math.max(r.left - pointer.x, 0, pointer.x - r.right);
        const dy = Math.max(r.top - pointer.y, 0, pointer.y - r.bottom);
        const dist = Math.hypot(dx, dy);
        if (!pointer.inside || dist > NEAR_RADIUS) return;
        live.add(el);
        let st = states.get(el);
        if (!st) {
          st = { near: 0, into: 0, tNear: 0, tInto: 0 };
          states.set(el, st);
        }
        st.tNear = 1 - dist / NEAR_RADIUS;
        st.tInto = dist === 0 ? 1 : 0;
        const mx = pointer.x - r.left;
        const my = pointer.y - r.top;
        writes.push(() => {
          el.style.setProperty("--mx", `${mx.toFixed(1)}px`);
          el.style.setProperty("--my", `${my.toFixed(1)}px`);
        });
      });
      states.forEach((st, el) => {
        if (!live.has(el)) {
          st.tNear = 0;
          st.tInto = 0;
        }
      });
      writes.forEach((w) => w());
    };

    const tick = () => {
      raf = 0;
      let busy = false;
      states.forEach((st, el) => {
        st.near += (st.tNear - st.near) * 0.18;
        st.into += (st.tInto - st.into) * 0.14;
        const settled =
          Math.abs(st.tNear - st.near) < 0.004 && Math.abs(st.tInto - st.into) < 0.004;
        if (settled) {
          st.near = st.tNear;
          st.into = st.tInto;
        } else {
          busy = true;
        }
        el.style.setProperty("--fx-near", st.near.toFixed(3));
        el.style.setProperty("--fx-in", st.into.toFixed(3));
        if (settled && st.tNear === 0 && st.tInto === 0) states.delete(el);
      });
      if (busy) raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    let moveRaf = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.inside = true;
      if (!moveRaf) {
        moveRaf = requestAnimationFrame(() => {
          moveRaf = 0;
          measure();
          kick();
        });
      }
    };
    const onLeave = () => {
      pointer.inside = false;
      measure();
      kick();
    };
    const onScrollSpot = () => {
      if (!pointer.inside || moveRaf) return;
      moveRaf = requestAnimationFrame(() => {
        moveRaf = 0;
        measure();
        kick();
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScrollSpot, { passive: true, capture: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScrollSpot, { capture: true });
      cancelAnimationFrame(progRaf);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(moveRaf);
    };
  }, []);

  // Route change: reset the progress line (the reveal scan runs via the
  // MutationObserver as the new page's nodes mount).
  React.useEffect(() => {
    progressRef.current?.style.setProperty("--fx-p", "0");
  }, [pathname]);

  return (
    <>
      <div ref={progressRef} className="fx-progress" aria-hidden="true" />
      <div className="fx-grain" aria-hidden="true" />
    </>
  );
}

/** Inline head script: enables the hidden pre-reveal states before first paint,
 *  and switches them off again if the client engine never boots. */
export const FX_BOOT_SCRIPT =
  "(function(){var d=document.documentElement;d.classList.add('fx');setTimeout(function(){if(!window.__fxReady)d.classList.remove('fx')},4000)})()";
