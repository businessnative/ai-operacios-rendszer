"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useReducedSafe as useReducedMotion } from "../fx/use-reduced";
import { cn } from "../ui/cn";
import { PricingCard } from "../ui/pricing-card";
import type { BRAND } from "../../lib/brand";

type Packages = typeof BRAND.packages;

const VIEWS = [
  { id: "short", label: "Röviden" },
  { id: "full", label: "Minden tétel" },
] as const;
type View = (typeof VIEWS)[number]["id"];

/**
 * PackageDeck — the tiers in one shared frame. In decision mode a small
 * segmented switch swaps every card between the three decision points and
 * the full, itemised list; the indicator slides, the rows re-enter one by one
 * and the cards ease to their new height together.
 */
export function PackageDeck({
  packages,
  decisionMode = false,
  showAllFeatures = false,
  compareHref,
}: {
  packages: Packages;
  decisionMode?: boolean;
  showAllFeatures?: boolean;
  compareHref?: string;
}) {
  const reduce = useReducedMotion();
  const [view, setView] = React.useState<View>("short");
  const layoutId = React.useId();

  // Grid adapts to the number of tiers: two tiers read as a balanced pair,
  // three as a row. Either way the cards stay centered with a sensible cap.
  const cols =
    packages.length === 2
      ? "md:grid-cols-2 md:max-w-3xl md:mx-auto"
      : "md:grid-cols-3";

  return (
    <>
      {decisionMode ? (
        <div className="mb-8 flex justify-center" data-fx="fade">
          <div
            role="group"
            aria-label="A csomagkártyák részletessége"
            className="inline-flex rounded-md border border-border-strong p-1"
          >
            {VIEWS.map((v) => {
              const on = view === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setView(v.id)}
                  className={cn(
                    "pg-seg-btn min-h-[40px] rounded-sm px-4 font-mono text-[10px] tracking-[0.18em] uppercase",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tone",
                    on ? "text-accent-fg" : "text-fg-muted hover:text-fg",
                  )}
                >
                  {on ? (
                    <motion.span
                      layoutId={layoutId}
                      className="pg-seg-ind"
                      aria-hidden="true"
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 36 }
                      }
                    />
                  ) : null}
                  <span className="relative">{v.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Cellular grid: the tiers sit inside one shared frame, divided only by
          an internal 1px border — no gaps, no shadow, no open cell. On mobile
          the divider runs horizontally; from md it runs vertically. */}
      <div
        data-fx="up"
        className={cn(
          "grid grid-cols-1 border border-border rounded-md overflow-hidden divide-y divide-border-cell md:divide-y-0 md:divide-x",
          cols,
        )}
      >
        {packages.map((pkg) => {
          // Decision mode: the card sells the choice (who it's for + the few
          // points that actually move the decision); the switch above opens
          // the full itemised list in place.
          const features = decisionMode
            ? view === "short"
              ? [...pkg.decisionPoints]
              : [...pkg.features]
            : showAllFeatures
              ? [...pkg.features]
              : pkg.features.slice(0, 6);
          return (
            <div
              key={pkg.id}
              className="h-full first:rounded-t-[inherit] last:rounded-b-[inherit] md:first:rounded-tr-none md:first:rounded-l-[inherit] md:last:rounded-bl-none md:last:rounded-r-[inherit]"
            >
              <PricingCard
                id={pkg.id}
                title={pkg.name}
                label={pkg.label}
                price={pkg.priceDisplay}
                period="/ hó + ÁFA"
                setupNote={pkg.setupDisplay}
                forWho={pkg.forWho}
                features={features}
                listKey={decisionMode ? view : "list"}
                compareHint={
                  decisionMode ? "Mi mit tartalmaz — sorról sorra" : undefined
                }
                compareHref={decisionMode ? compareHref : undefined}
                cta={{ label: pkg.cta.label, href: pkg.cta.href }}
                highlighted={pkg.highlight}
              />
            </div>
          );
        })}
      </div>
    </>
  );
}
