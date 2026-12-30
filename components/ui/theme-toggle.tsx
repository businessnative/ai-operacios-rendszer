"use client";

import { useState, useEffect, useRef } from "react";
import { flushSync } from "react-dom";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("theme") as "dark" | "light" | null;
    if (saved) {
      setTheme(saved);
      document.documentElement.setAttribute("data-theme", saved);
    }
  }, []);

  const btnRef = useRef<HTMLButtonElement>(null);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    const apply = () => {
      setTheme(next);
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
    };

    // The new theme opens from the toggle like an iris (View Transitions API).
    // Browsers without it — or visitors who prefer reduced motion — switch
    // instantly.
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const btn = btnRef.current;
    if (!doc.startViewTransition || reduce || !btn) {
      apply();
      return;
    }
    const r = btn.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    const transition = doc.startViewTransition(() => flushSync(apply));
    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 700,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {});
  };

  // Avoid hydration mismatch — render nothing until mounted
  if (!mounted) {
    return (
      <div className="w-8 h-8" aria-hidden="true" />
    );
  }

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={toggle}
      className="group flex items-center justify-center w-9 h-9 rounded-full border border-border text-fg-muted hover:border-border-hover hover:text-fg transition-colors duration-300"
      aria-label={theme === "dark" ? "Világos mód" : "Sötét mód"}
    >
      {theme === "dark" ? (
        <Sun
          aria-hidden="true"
          className="w-4 h-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-90"
        />
      ) : (
        <Moon
          aria-hidden="true"
          className="w-4 h-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-12"
        />
      )}
    </button>
  );
}
