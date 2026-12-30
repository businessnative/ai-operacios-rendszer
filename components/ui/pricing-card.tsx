import * as React from "react";
import { ArrowDown } from "lucide-react";
import { cn } from "./cn";
import { Button } from "./button";
import { CountUp } from "../fx/count-up";
import { AutoHeight } from "../pages/auto-height";
import { DrawCheck } from "../pages/draw-check";

export interface PricingCardProps {
  /** DOM id used for deep-linking (e.g. `/csomagok#alap`). */
  id?: string;
  title: string;
  /** Short positioning line under the tier name (e.g. "Ügyfélszerzés, élesben"). */
  label?: string;
  price: string;
  period: string;
  /** One-time setup line shown under the monthly price. */
  setupNote?: string;
  /** "Kinek szól" line — keeps the choice honest and concrete. */
  forWho?: string;
  features: string[];
  cta: { label: string; href: string };
  highlighted?: boolean;
  /** Quiet line above the CTA pointing to the detailed comparison (decision mode). */
  compareHint?: string;
  /** When set, the compareHint becomes a quiet anchor link to the table. */
  compareHref?: string;
  /** Changes when the feature list is swapped (short ↔ full) so the rows
      re-enter one by one. */
  listKey?: string;
  className?: string;
}

export function PricingCard({
  id,
  title,
  label,
  price,
  period,
  setupNote,
  forWho,
  features,
  cta,
  highlighted = false,
  compareHint,
  compareHref,
  listKey = "list",
  className,
}: PricingCardProps) {
  const titleId = id ? `${id}-title` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      data-selected={highlighted ? "true" : undefined}
      className={cn(
        "relative flex h-full flex-col rounded-[inherit] bg-surface p-8 transition-colors duration-300 card-veil",
        // Compensate for the sticky navbar when an anchor link scrolls the card into view.
        "scroll-mt-24 md:scroll-mt-28",
        // Cellular grid: the card carries no shadow and no self-motion. The
        // highlighted tier reads through a quiet bg shade and the one travelling
        // edge light on the page (fx-beam); the other tier answers the pointer
        // with the cursor light (fx-spot). Neither ever shifts position.
        highlighted
          ? "bg-surface-hover hover:bg-surface-hover"
          : "fx-spot hover:bg-surface-hover",
        className,
      )}
    >
      {highlighted ? (
        // The beam ring sits 1px outside its host, and the card clips its own
        // overflow (card-veil) — so the host is inset by that same 1px.
        <span aria-hidden="true" className="fx-beam pointer-events-none absolute inset-px rounded-[inherit]" />
      ) : null}
      <div className="relative z-[1] flex h-full flex-col">
        <div className="flex min-h-[22px] items-center justify-between gap-3 mb-4">
          <h3
            id={titleId}
            className={cn(
              "font-mono text-[10px] tracking-[0.18em] uppercase",
              highlighted ? "text-fg" : "text-fg-muted",
            )}
          >
            {title}
          </h3>
          {highlighted ? (
            <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-accent-tone border border-accent-tone/30 rounded-sm px-2 py-0.5">
              Ajánlott
            </span>
          ) : null}
        </div>
        {label ? (
          <p className="font-display text-xl text-fg leading-tight mb-5">
            {label}
          </p>
        ) : null}
        <div className="flex items-baseline gap-2">
          <span className="font-sans font-medium text-2xl md:text-3xl text-fg tracking-tight leading-none">
            <CountUp value={price} duration={1300} />
          </span>
          <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-fg-dim">
            {period}
          </span>
        </div>
        {setupNote ? (
          <p className="text-xs text-fg-dim leading-relaxed mt-2">{setupNote}</p>
        ) : null}
        {forWho ? (
          <p className="text-sm text-fg-muted leading-relaxed mt-6 pt-6 border-t border-border-cell">
            {forWho}
          </p>
        ) : null}
        <div className="mt-6 mb-8 flex-1">
          <AutoHeight>
            <ul key={listKey} className="flex flex-col gap-3">
              {features.map((f) => (
                <li
                  key={f}
                  data-fx="up"
                  className="flex items-start gap-3 text-sm text-fg/70"
                >
                  <DrawCheck
                    mode="reveal"
                    className={cn(
                      "mt-0.5",
                      highlighted ? "text-accent-tone" : "text-fg-muted",
                    )}
                  />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </AutoHeight>
        </div>
        {compareHint ? (
          compareHref ? (
            <a
              href={compareHref}
              className="group mb-4 inline-flex items-center gap-1.5 self-start text-xs text-fg-dim leading-relaxed hover:text-fg-muted transition-colors focus-visible:outline-none focus-visible:text-fg"
            >
              <span className="fx-link">{compareHint}</span>
              <ArrowDown
                aria-hidden="true"
                className="h-3 w-3 transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </a>
          ) : (
            <p className="text-xs text-fg-dim leading-relaxed mb-4">{compareHint}</p>
          )
        ) : null}
        <Button
          asChild
          variant={highlighted ? "primary" : "secondary"}
          size="md"
        >
          <a href={cta.href}>{cta.label}</a>
        </Button>
      </div>
    </section>
  );
}
