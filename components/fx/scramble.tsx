"use client";

import * as React from "react";

/**
 * Scramble — a mono label "decodes" itself once when it scrolls into view
 * (and again on hover of the nearest .group, if `hover` is set). Meant for the
 * short uppercase eyebrow / label register only. The real text is always in
 * the accessibility tree; the animated glyphs are aria-hidden.
 */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+·";

export interface ScrambleProps {
  text: string;
  className?: string;
  /** ms for the whole decode. */
  duration?: number;
  hover?: boolean;
}

export function Scramble({ text, className, duration = 620, hover = false }: ScrambleProps) {
  const ref = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const play = () => {
      cancelAnimationFrame(raf);
      const t0 = performance.now();
      const frame = (now: number) => {
        const t = Math.min(1, (now - t0) / duration);
        const locked = Math.floor(t * text.length);
        let out = "";
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          if (i < locked || ch === " " || !/[\p{L}\p{N}]/u.test(ch)) out += ch;
          else out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
        }
        el.textContent = out;
        if (t < 1) raf = requestAnimationFrame(frame);
        else el.textContent = text;
      };
      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          play();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);

    const host = hover ? el.closest(".group") : null;
    host?.addEventListener("pointerenter", play);

    return () => {
      io.disconnect();
      host?.removeEventListener("pointerenter", play);
      cancelAnimationFrame(raf);
      el.textContent = text;
    };
  }, [text, duration, hover]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
