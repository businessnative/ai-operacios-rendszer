"use client";

import * as React from "react";

/**
 * CountUp — the first number inside `value` counts up when it scrolls into
 * view; any prefix / suffix text stays put ("48 óra", "99%", "120 000 Ft").
 * Server-renders the final value (no layout shift, works without JS).
 */
export interface CountUpProps {
  value: string | number;
  /** ms */
  duration?: number;
  className?: string;
}

const NUM = /(\d[\d\s .]*\d|\d)(?:,(\d+))?/;

export function CountUp({ value, duration = 1500, className }: CountUpProps) {
  const text = String(value);
  const ref = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const m = text.match(NUM);
    if (!m || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const raw = m[1];
    const grouped = /[\s .]/.test(raw);
    const sep = raw.match(/[\s .]/)?.[0] ?? " ";
    const decimals = m[2]?.length ?? 0;
    const target = Number(raw.replace(/[\s .]/g, "") + (m[2] ? `.${m[2]}` : ""));
    if (!Number.isFinite(target) || target === 0) return;

    const prefix = text.slice(0, m.index);
    const suffix = text.slice((m.index ?? 0) + m[0].length);
    const format = (v: number) => {
      const fixed = v.toFixed(decimals);
      const [int, dec] = fixed.split(".");
      const intOut = grouped ? int.replace(/\B(?=(\d{3})+(?!\d))/g, sep) : int;
      return prefix + intOut + (dec ? `,${dec}` : "") + suffix;
    };

    let raf = 0;
    let started = false;
    const run = () => {
      if (started) return;
      started = true;
      const t0 = performance.now();
      const frame = (now: number) => {
        const t = Math.min(1, (now - t0) / duration);
        const eased = 1 - Math.pow(1 - t, 4);
        el.textContent = format(target * eased);
        if (t < 1) raf = requestAnimationFrame(frame);
        else el.textContent = text;
      };
      raf = requestAnimationFrame(frame);
    };

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.textContent = format(0);
      run();
      return () => cancelAnimationFrame(raf);
    }
    el.textContent = format(0);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = text;
    };
  }, [text, duration]);

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {text}
    </span>
  );
}
