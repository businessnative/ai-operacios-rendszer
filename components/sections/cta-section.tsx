import * as React from "react";
import { cn } from "../ui/cn";
import { Eyebrow } from "../ui/eyebrow";
import { AccentLine } from "../ui/accent-line";
import { CornerFrame } from "../ui/corner-frame";
import { SectionBackground } from "../ui/section-background";
import { SectionDivider } from "../ui/section-divider";
import { HeroCtaRow } from "../ui/hero-cta-row";
import { SignalGrid } from "../fx/signal-grid";
import { fxWords } from "../fx/words";

export interface CtaSectionProps {
  eyebrow?: string;
  title: string;
  titleMuted?: string;
  description?: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
  className?: string;
}

export function CtaSection({
  eyebrow,
  title,
  titleMuted,
  description,
  ctaPrimary,
  ctaSecondary,
  className,
}: CtaSectionProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden py-24 md:py-40 border-y border-border",
        className,
      )}
    >
      <SectionDivider />
      <SectionBackground variant="alt" />
      <div className="bg-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div
        className="bg-grid-fine absolute inset-0 opacity-25"
        aria-hidden="true"
      />
      {/* The network returns for the closing argument: signals keep moving
          between the agents while the visitor decides. */}
      <div className="fx-aurora" aria-hidden="true" />
      <SignalGrid className="opacity-70" signalEvery={1300} />
      <div
        aria-hidden="true"
        className="hero-vignette absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 50% 50%, transparent 0%, rgba(0,0,0,0.4) 100%)",
        }}
      />
      <CornerFrame inset />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center gap-8 text-center">
          <div data-fx="line" className="w-16">
            <AccentLine className="w-16 !bg-[var(--fx-accent-line)]" />
          </div>
          {eyebrow ? (
            <div data-fx="fade">
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>
          ) : null}
          {/* Closing CTA — the page's largest editorial register after the
              hero. Newsreader 400 (never bold/italic); the single
              accent lands on the emphasis word, upright. */}
          <h2
            data-fx="words"
            className="font-display font-normal text-[clamp(2.4rem,5.2vw,3.9rem)] tracking-[-0.02em] leading-[1.05] text-fg max-w-4xl text-balance"
          >
            {fxWords(
              <>
                {title}
                {titleMuted ? (
                  <>
                    {" "}
                    <span className="text-accent-tone">{titleMuted}</span>
                  </>
                ) : null}
              </>,
            )}
          </h2>
          {description ? (
            <p data-fx="up" data-fx-delay="200" className="type-body text-fg-muted max-w-2xl">
              {description}
            </p>
          ) : null}
          <div data-fx="up" data-fx-delay="320" className="pt-4">
            <HeroCtaRow ctaPrimary={ctaPrimary} ctaSecondary={ctaSecondary} />
          </div>
        </div>
      </div>
    </section>
  );
}
