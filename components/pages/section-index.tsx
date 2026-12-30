"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useReducedSafe as useReducedMotion } from "../fx/use-reduced";
import { ChevronUp } from "lucide-react";
import { cn } from "../ui/cn";
import { useActiveSection } from "./use-active-section";

export interface SectionIndexItem {
  id: string;
  label: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/** A jump from the index should land on finished content, not on blocks that
    are still waiting for their scroll reveal — so reveal the target first. */
function revealTarget(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (el.hasAttribute("data-fx")) el.setAttribute("data-in", "");
  el.querySelectorAll("[data-fx]:not([data-in])").forEach((n) =>
    n.setAttribute("data-in", ""),
  );
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/**
 * SectionRail — a sticky index for wide screens. The entry of the section
 * being read is highlighted (the marker slides to it), and the rail itself
 * fills as the reader moves through the whole set. Plain anchor links, so it
 * works without JS and the URL hash stays shareable.
 */
export function SectionRail({
  items,
  label,
  numbered = false,
  lineRatio,
  className,
}: {
  items: readonly SectionIndexItem[];
  /** Mono heading above the list and the nav's accessible name. */
  label: string;
  /** Prefix entries with 01, 02 … */
  numbered?: boolean;
  lineRatio?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const layoutId = React.useId();
  const { active, progressRef } = useActiveSection(
    items.map((i) => i.id),
    lineRatio,
  );
  const activeIndex = Math.max(
    0,
    items.findIndex((i) => i.id === active),
  );

  return (
    <nav aria-label={label} className={className}>
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-fg-dim">
          {label}
        </p>
        <p
          className="font-mono text-[10px] tracking-[0.1em] text-fg-faint tabular-nums"
          aria-hidden="true"
        >
          {pad(activeIndex + 1)} / {pad(items.length)}
        </p>
      </div>
      <div
        ref={progressRef as React.RefObject<HTMLDivElement>}
        className="pg-rail-list"
      >
        <span className="pg-rail-fill" aria-hidden="true" />
        <ol className="flex flex-col">
        {items.map((item, i) => {
          const isActive = item.id === active;
          return (
            <li key={item.id} className="relative">
              {isActive ? (
                <motion.span
                  layoutId={layoutId}
                  className="pg-rail-ind"
                  aria-hidden="true"
                  transition={
                    reduce ? { duration: 0 } : { duration: 0.45, ease: EASE }
                  }
                />
              ) : null}
              <a
                href={`#${item.id}`}
                onClick={() => revealTarget(item.id)}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "pg-rail-link flex gap-2.5 py-1.5 pl-4 font-mono text-[11px] leading-snug tracking-[0.04em]",
                  "focus-visible:outline-none focus-visible:text-fg focus-visible:underline underline-offset-4",
                  isActive ? "text-fg" : "text-fg-dim hover:text-fg-muted",
                )}
              >
                {numbered ? (
                  <span
                    className={cn(
                      "tabular-nums",
                      isActive ? "text-accent-tone" : "text-fg-faint",
                    )}
                  >
                    {pad(i + 1)}
                  </span>
                ) : null}
                <span>{item.label}</span>
              </a>
            </li>
          );
        })}
        </ol>
      </div>
    </nav>
  );
}

/**
 * SectionBar — the same index for narrow screens: a slim dock at the bottom of
 * the viewport that names the section being read and opens (upwards) into the
 * full list on tap. It lives at the bottom so it never competes with the
 * floating navbar, which returns at the top whenever the visitor scrolls up.
 * Place it as the LAST child of the region it indexes: sticky is confined to
 * its parent, so the dock arrives and leaves with the region.
 */
export function SectionBar({
  items,
  label,
  lineRatio,
  className,
}: {
  items: readonly SectionIndexItem[];
  label: string;
  lineRatio?: number;
  className?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const panelId = React.useId();
  const { active } = useActiveSection(
    items.map((i) => i.id),
    lineRatio,
  );
  const activeIndex = Math.max(
    0,
    items.findIndex((i) => i.id === active),
  );
  const current = items[activeIndex];

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!current) return null;

  return (
    <div
      className={cn(
        "sticky bottom-0 z-40 border-t border-border-strong bg-page-bg/92 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]",
        className,
      )}
    >
      <div id={panelId} hidden={!open}>
        <nav
          aria-label={label}
          className="max-h-[55vh] overflow-y-auto border-b border-border px-6 py-3"
        >
          <ol className="flex flex-col">
            {items.map((item, i) => {
              const isActive = item.id === active;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => {
                      revealTarget(item.id);
                      setOpen(false);
                    }}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "flex min-h-[44px] items-center gap-3 font-mono text-[12px] tracking-[0.04em]",
                      isActive ? "text-fg" : "text-fg-muted",
                    )}
                  >
                    <span
                      className={cn(
                        "tabular-nums",
                        isActive ? "text-accent-tone" : "text-fg-faint",
                      )}
                    >
                      {pad(i + 1)}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-[48px] w-full items-center gap-3 px-6 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-tone"
      >
        <span className="font-mono text-[10px] tracking-[0.1em] text-accent-tone tabular-nums shrink-0">
          {pad(activeIndex + 1)} / {pad(items.length)}
        </span>
        <span className="min-w-0 flex-1 truncate font-mono text-[11px] tracking-[0.04em] text-fg">
          <span className="sr-only">{label}, most olvasott rész </span>
          {current.label}
        </span>
        <ChevronUp
          aria-hidden="true"
          className={cn(
            "h-4 w-4 shrink-0 text-fg-dim transition-transform duration-300",
            open ? "rotate-180" : "",
          )}
        />
      </button>
    </div>
  );
}
