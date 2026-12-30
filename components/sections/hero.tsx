import * as React from "react";
import { cn } from "../ui/cn";
import { Button } from "../ui/button";
import { Eyebrow } from "../ui/eyebrow";
import { RevealUp } from "../motion/reveal-up";
import { SignalGrid } from "../fx/signal-grid";
import { KineticHeadline } from "../ui/kinetic-headline";
import { HeroCtaRow } from "../ui/hero-cta-row";
import { ScrollFade } from "../fx/scroll-fade";

/** Tools named in the site copy that the system connects to. */
const INTEGRATIONS = [
  "Gmail",
  "Google Naptár",
  "Instagram",
  "Messenger",
  "Telegram",
  "YouTube",
  "LinkedIn",
  "Számlázz.hu",
  "Stripe",
] as const;

function IntegrationStrip() {
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center"
    >
      {INTEGRATIONS.map((name) => (
        <li
          key={name}
          className="flex items-center gap-10 pr-10 font-mono text-[11px] uppercase tracking-[0.22em] text-fg-dim"
        >
          <span>{name}</span>
          <span
            aria-hidden="true"
            className="h-1 w-1 rounded-full bg-border-hover"
          />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="relative z-10 border-t border-border bg-page-bg/40 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center gap-8 px-6 py-4">
        <span className="hidden shrink-0 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-fg-muted md:block">
          A meglévő eszközeidre épül
        </span>
        <div className="fx-marquee min-w-0 flex-1">
          <div className="fx-marquee-track">
            {row(false)}
            {row(true)}
          </div>
        </div>
      </div>
    </div>
  );
}

export interface HeroProps {
  eyebrow?: string;
  title: string;
  titleMuted?: string;
  /** Kinetic homepage hero: accent (upright, never italic) emphasis word + trailing segment. */
  titleEmphasis?: string;
  titleTail?: string;
  subtitle?: string;
  ctaPrimary?: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
  microCopy?: React.ReactNode;
  variant?: "hero" | "page-hero";
  scrollLabel?: string;
  /** page-hero only: the signal grid behind the copy (default on). */
  signalGrid?: boolean;
  className?: string;
}

// HeroGlow removed — clean background only (grid + vignette)

function CtaRow({
  ctaPrimary,
  ctaSecondary,
}: {
  ctaPrimary?: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
}) {
  if (!ctaPrimary && !ctaSecondary) return null;
  return (
    <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-center">
      {ctaPrimary ? (
        <Button asChild variant="primary" size="lg" className="min-w-[180px]">
          <a href={ctaPrimary.href}>{ctaPrimary.label}</a>
        </Button>
      ) : null}
      {ctaSecondary ? (
        <Button asChild variant="secondary" size="lg" className="min-w-[180px]">
          <a href={ctaSecondary.href}>{ctaSecondary.label}</a>
        </Button>
      ) : null}
    </div>
  );
}

export function Hero({
  eyebrow,
  title,
  titleMuted,
  titleEmphasis,
  titleTail,
  subtitle,
  ctaPrimary,
  ctaSecondary,
  microCopy,
  variant = "hero",
  scrollLabel = "Görgess",
  signalGrid = true,
  className,
}: HeroProps) {
  const isFull = variant === "hero";

  if (!isFull) {
    // page-hero: the homepage's kinetic language at a calmer register —
    // editorial headline with a single accent (upright) emphasis word,
    // no corner frames so subpages load light and settle fast.
    const hasKineticPage = Boolean(titleEmphasis);
    return (
      <section
        className={cn(
          "relative w-full overflow-hidden border-b border-border flex items-center",
          "min-h-[64vh] -mt-20 pt-44 pb-24 md:-mt-[104px] md:pt-[236px] md:pb-32",
          className,
        )}
      >
        <div
          className="bg-grid absolute inset-0 opacity-40"
          aria-hidden="true"
        />
        <div
          className="bg-grid-fine absolute inset-0 opacity-25"
          aria-hidden="true"
        />
        <div className="fx-aurora" aria-hidden="true" />
        {signalGrid ? (
          <SignalGrid className="opacity-80" signalEvery={1500} />
        ) : null}
        <div
          aria-hidden="true"
          className="hero-vignette absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 70% at 50% 45%, transparent 0%, rgba(0,0,0,0.4) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          data-fx="fade"
          data-fx-delay="500"
          className="absolute inset-0 pointer-events-none"
        >
          <div className="absolute top-24 md:top-[120px] left-6 w-8 h-8 border-t border-l border-border-strong" />
          <div className="absolute top-24 md:top-[120px] right-6 w-8 h-8 border-t border-r border-border-strong" />
          <div className="absolute bottom-6 left-6 w-8 h-8 border-b border-l border-border-strong" />
          <div className="absolute bottom-6 right-6 w-8 h-8 border-b border-r border-border-strong" />
        </div>
        <ScrollFade
          className="relative mx-auto max-w-4xl px-6 w-full text-center flex flex-col items-center"
          range={420}
          distance={50}
        >
          <div
            data-fx="line"
            className="h-px w-16 mb-10 bg-[var(--fx-accent-line)]"
            aria-hidden="true"
          />
          {eyebrow ? (
            <RevealUp delay={120}>
              <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
            </RevealUp>
          ) : null}
          {hasKineticPage ? (
            <KineticHeadline
              lead={title}
              emphasis={titleEmphasis as string}
              tail={titleTail}
              startDelay={0.12}
              size="page"
            />
          ) : (
            <RevealUp delay={180}>
              <h1
                className={cn(
                  "font-display font-normal text-fg text-balance",
                  "text-[clamp(2.6rem,5.6vw,4.2rem)] leading-[1.05] tracking-[-0.02em]",
                )}
              >
                {title}
                {titleMuted ? (
                  <span className="block text-fg-muted text-[clamp(1.6rem,3.2vw,2.5rem)] mt-3">
                    {titleMuted}
                  </span>
                ) : null}
              </h1>
            </RevealUp>
          )}
          {subtitle ? (
            <p className="hero-reveal font-sans text-lg sm:text-xl text-fg-muted leading-relaxed mt-8 max-w-xl [animation-delay:0.55s]">
              {subtitle}
            </p>
          ) : null}
          {ctaPrimary || ctaSecondary ? (
            <div className="hero-reveal mt-10 w-full flex justify-center [animation-delay:0.7s]">
              <CtaRow ctaPrimary={ctaPrimary} ctaSecondary={ctaSecondary} />
            </div>
          ) : null}
          {microCopy ? (
            <div className="hero-reveal mt-5 max-w-xl text-center font-mono text-[10px] tracking-[0.18em] uppercase text-fg-faint [animation-delay:0.85s]">
              {microCopy}
            </div>
          ) : null}
        </ScrollFade>
        {/* A signal runs down the rule — the page continues below. */}
        <div
          aria-hidden="true"
          data-fx="fade"
          data-fx-delay="1100"
          className="scroll-hint-line fx-trace absolute bottom-0 left-1/2 h-12 w-px -translate-x-1/2 bg-border-strong"
        />
      </section>
    );
  }

  // Homepage hero — signal grid + kinetic headline.
  const hasKinetic = Boolean(titleEmphasis);

  return (
    <section
      className={cn(
        // Fills the first screen exactly; the background runs up underneath the
        // sticky navbar (negative margin + equal padding keeps the content put).
        "relative min-h-[100svh] -mt-20 pt-20 md:-mt-[104px] md:pt-[104px] w-full overflow-hidden flex flex-col",
        className,
      )}
    >
      {/* Background layers — grid + signal grid, theme-aware */}
      <div className="bg-grid absolute inset-0 opacity-30" aria-hidden="true" />
      <div
        className="bg-grid-fine absolute inset-0 opacity-20"
        aria-hidden="true"
      />
      {/* Signal grid: a dot lattice with signals running along it. */}
      <div className="fx-aurora" aria-hidden="true" />
      <SignalGrid className="opacity-80" />
      {/* Soft focal vignette — keeps the headline legible over the field */}
      <div
        aria-hidden="true"
        className="hero-vignette absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 42%, transparent 0%, rgba(0,0,0,0.18) 100%)",
        }}
      />

      {/* Corner frames — quiet structure that reveals after the field awakens */}
      <div
        aria-hidden="true"
        data-fx="fade"
        data-fx-delay="700"
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-24 md:top-[120px] left-6 w-8 h-8 border-t border-l border-border-strong" />
        <div className="absolute top-24 md:top-[120px] right-6 w-8 h-8 border-t border-r border-border-strong" />
        <div className="absolute bottom-[4.5rem] left-6 w-8 h-8 border-b border-l border-border-strong" />
        <div className="absolute bottom-[4.5rem] right-6 w-8 h-8 border-b border-r border-border-strong" />
      </div>

      {/* Centered content (flex-1 so scroll hint sits bottom) */}
      <div className="relative flex-1 flex items-center justify-center px-6 pt-20 pb-10">
        <ScrollFade className="max-w-4xl mx-auto text-center flex flex-col items-center">
          {eyebrow ? (
            <RevealUp delay={120}>
              <Eyebrow>{eyebrow}</Eyebrow>
            </RevealUp>
          ) : null}

          {hasKinetic ? (
            <div className="mt-7">
              <KineticHeadline
                lead={title}
                emphasis={titleEmphasis as string}
                tail={titleTail}
                startDelay={0.18}
              />
            </div>
          ) : (
            <RevealUp delay={200}>
              <h1 className="mt-7 font-display font-normal text-fg text-balance leading-[1.02] tracking-[-0.022em] text-[clamp(3.2rem,7vw,5.6rem)] max-w-[18ch]">
                {title}
              </h1>
            </RevealUp>
          )}

          {subtitle ? (
            <p className="hero-reveal font-sans text-lg sm:text-xl text-fg-muted leading-relaxed mt-8 mb-9 max-w-xl [animation-delay:0.7s]">
              {subtitle}
            </p>
          ) : null}
          {ctaPrimary || ctaSecondary ? (
            <div className="hero-reveal [animation-delay:0.85s]">
              <HeroCtaRow ctaPrimary={ctaPrimary} ctaSecondary={ctaSecondary} />
            </div>
          ) : null}
          {microCopy ? (
            <div className="hero-reveal mt-7 max-w-xl text-center font-mono text-[10px] tracking-[0.18em] uppercase text-fg-faint [animation-delay:1s]">
              {microCopy}
            </div>
          ) : null}
        </ScrollFade>
      </div>

      {/* Scroll hint — a signal runs down the rule. pointer-events-none so it
          never blocks the first section. */}
      <div
        data-fx="fade"
        data-fx-delay="1500"
        className="relative z-10 flex flex-col items-center gap-2 pb-7 pointer-events-none"
      >
        <span className="font-mono text-[9px] tracking-[0.35em] uppercase text-fg-faint">
          {scrollLabel}
        </span>
        <div
          aria-hidden="true"
          className="scroll-hint-line fx-trace w-px h-10 bg-border-strong"
        />
      </div>

      <IntegrationStrip />
    </section>
  );
}
