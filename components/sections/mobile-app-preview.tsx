import * as React from "react";
import { cn } from "../ui/cn";
import { Eyebrow } from "../ui/eyebrow";
import { AccentLine } from "../ui/accent-line";
import { SectionDivider } from "../ui/section-divider";
import { RevealUp } from "../motion/reveal-up";
import { SectionBackground } from "../ui/section-background";
import { AnimatedDemo } from "../ui/animated-demo";
import { Tilt } from "../fx/tilt";
import { fxWords } from "../fx/words";

export interface MobileAppPreviewProps {
  eyebrow: string;
  title: string;
  titleMuted: string;
  description: string;
  features: readonly string[];
  statusPill: string;
  className?: string;
}

export function MobileAppPreview({
  eyebrow,
  title,
  titleMuted,
  description,
  features,
  statusPill,
  className,
}: MobileAppPreviewProps) {
  return (
    <section
      className={cn(
        "relative py-24 md:py-32 border-t border-border overflow-hidden",
        className,
      )}
    >
      <SectionDivider />
      <SectionBackground variant="minimal" />
      <div className="bg-grid absolute inset-0 opacity-25" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-6 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div>
          <RevealUp>
            <div data-fx="line" className="w-16 mb-6">
              <AccentLine className="w-16 !bg-[var(--fx-accent-line)]" />
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-6">
              <Eyebrow>{eyebrow}</Eyebrow>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-fg-dim">
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-fg/30" />
                {statusPill}
              </span>
            </div>
            <h2 data-fx="words" className="type-h2 text-fg max-w-md">
              {fxWords(
                <>
                  {title}{" "}
                  <span className="text-fg-dim">{titleMuted}</span>
                </>,
              )}
            </h2>
            <p className="mt-6 type-body text-fg-muted max-w-lg">
              {description}
            </p>
          </RevealUp>
          {/* Checklist — each tick draws itself as its row arrives. */}
          <ul className="mt-8 flex flex-col gap-3.5">
            {features.map((f, i) => (
              <li
                key={f}
                data-fx="up"
                data-fx-delay={i * 90}
                className="flex items-start gap-3 font-sans text-base text-fg-muted"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="mt-[3px] h-5 w-5 shrink-0"
                >
                  <circle cx="10" cy="10" r="9" stroke="var(--color-border-strong)" strokeWidth="1" />
                  <path
                    className="fx-draw"
                    pathLength={1}
                    d="M5.8 10.4l2.8 2.8 5.6-6"
                    stroke="var(--color-accent-tone)"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                      transitionDuration: "0.6s",
                      transitionDelay: "calc(var(--fx-d, 0ms) + 350ms)",
                    }}
                  />
                </svg>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
        {/* The phone leans toward the pointer; its notifications arrive one
            by one while it is on screen (AnimatedDemo "phone"). */}
        <RevealUp>
          <Tilt max={5} glare={false} className="mx-auto w-full max-w-[272px]">
            <AnimatedDemo variant="phone" className="justify-center" />
          </Tilt>
        </RevealUp>
      </div>
    </section>
  );
}
