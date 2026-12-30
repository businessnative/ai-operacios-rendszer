import type { Metadata } from "next";
import { copy } from "../../lib/copy";
import { BRAND } from "../../lib/brand";
import { Hero } from "../../components/sections/hero";
import { CtaSection } from "../../components/sections/cta-section";
import { SectionHeader } from "../../components/ui/section-header";
import { fxWords } from "../../components/fx/words";
import { CornerFrame } from "../../components/ui/corner-frame";
import { SectionBackground } from "../../components/ui/section-background";
import { AnimatedDemo } from "../../components/ui/animated-demo";
import { DrawCheck } from "../../components/pages/draw-check";
import {
  GuaranteeTimeline,
  type GuaranteeStage,
} from "../../components/pages/guarantee-timeline";

export const metadata: Metadata = {
  title: "Garancia",
  description:
    "Amit vállalunk és amit nem — SLA, 30 napos pénzvisszafizetés, és őszinte határok.",
  alternates: { canonical: "/garancia" },
};

/* The first 30 days on a time axis. Nothing new is promised here — each line
   restates a sentence the site already makes:
   - day 1:  Alap csomag, features ("Beüzemelés, testreszabás és finomhangolás
             az első 30 napban")
   - week 1: /csomagok GYIK ("Az első héten a Porta ügynök és az értesítések
             élesednek. Az alap-funkciók 30 napon belül futnak.")
   - day 30: ugyanott. */
const guaranteeStages: readonly GuaranteeStage[] = [
  {
    day: 1,
    title: "Elindul a beüzemelés",
    text: "Beüzemelés, testreszabás és finomhangolás az első 30 napban.",
  },
  {
    day: 7,
    label: "Az első héten",
    title: "Élesedik a Porta ügynök",
    text: "Az első héten a Porta ügynök és az értesítések élesednek.",
  },
  {
    day: 30,
    label: "30 napon belül",
    title: "Futnak az alap-funkciók",
    text: "Az alap-funkciók 30 napon belül futnak.",
  },
];

export default function GaranciaPage() {
  const g = copy.garancia;
  // The money-back condition as the SLA list states it (last SLA item).
  const moneyBackCondition = g.sla.items[g.sla.items.length - 1].detail;
  return (
    <>
      <Hero
        variant="page-hero"
        signalGrid
        eyebrow={g.hero.eyebrow}
        title={g.hero.title}
        titleEmphasis={g.hero.titleEmphasis}
        titleTail={g.hero.titleTail}
        subtitle={g.hero.subtitle}
      />
      <section className="relative py-24 md:py-32 border-t border-border bg-section-glow">
        <div className="absolute top-0 left-1/4 right-1/4 h-px bg-border-cell" aria-hidden="true" />
        <SectionBackground variant="default" />
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-16">
            <SectionHeader
              eyebrow={g.sla.eyebrow}
              title={
                <>
                  {g.sla.title}{" "}
                  <span className="text-fg-dim">{g.sla.titleMuted}</span>
                </>
              }
              align="center"
            />
          </div>
          <div data-fx="up">
            <AnimatedDemo variant="uptime" className="justify-center mx-auto max-w-lg my-8" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {g.sla.items.map((it, i) => (
              <div key={it.label} data-fx="up" className="h-full">
                <div className="fx-spot card-lift bg-surface border border-border p-6 md:p-8 h-full rounded-md">
                  <div className="relative z-[1]">
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-fg-dim">
                        SLA {String(i + 1).padStart(2, "0")}
                      </div>
                      <DrawCheck mode="reveal" className="text-accent-tone" />
                    </div>
                    <h3 className="type-h3 text-fg mb-3">
                      {it.label}
                    </h3>
                    <p className="text-sm text-fg-muted leading-relaxed">
                      {it.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="relative py-24 md:py-32 border-t border-border">
        <div className="absolute top-0 left-1/4 right-1/4 h-px bg-border-cell" aria-hidden="true" />
        <SectionBackground variant="alt" />
        <div className="mx-auto max-w-5xl px-6">
          {/* The guarantee as an object: a drawn stamp, and the 30 days as a
              timeline the visitor can scrub. */}
          <div
            id="penzvisszafizetes"
            className="relative scroll-mt-24 bg-surface border border-border-strong p-6 sm:p-10 md:p-14 rounded-md"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-3">
              <CornerFrame />
            </div>
            <GuaranteeTimeline
              className="relative"
              stages={guaranteeStages}
              condition={moneyBackCondition}
              intro={
                <>
                  <div
                    data-fx="fade"
                    className="font-mono text-[10px] tracking-[0.3em] uppercase text-fg-muted mb-6"
                  >
                    30 napos pénzvisszafizetés
                  </div>
                  <h3 data-fx="words" className="type-h2 text-fg mb-6">
                    {fxWords(
                      <>
                        Első 30 nap,{" "}
                        <span className="text-fg-dim">teljes visszatérítés</span>
                      </>,
                    )}
                  </h3>
                  <p
                    data-fx="up"
                    className="text-sm md:text-base text-fg-muted leading-relaxed max-w-xl mx-auto md:mx-0"
                  >
                    {BRAND.guarantees.moneyBack}
                  </p>
                </>
              }
            />
          </div>
        </div>
      </section>
      <section className="relative py-24 md:py-32 border-t border-border bg-section-glow">
        <div className="absolute top-0 left-1/4 right-1/4 h-px bg-border-cell" aria-hidden="true" />
        <SectionBackground variant="minimal" />
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-16">
            <SectionHeader
              eyebrow={g.notGuaranteed.eyebrow}
              title={
                <>
                  {g.notGuaranteed.title}{" "}
                  <span className="text-fg-dim">
                    {g.notGuaranteed.titleMuted}
                  </span>
                </>
              }
              description={g.notGuaranteed.intro}
              align="center"
            />
          </div>
          <div className="flex flex-col gap-3">
            {g.notGuaranteed.items.map((item, i) => (
              <div key={i} data-fx="left">
                <div className="fx-spot bg-surface border border-border p-6 md:p-8 rounded-md">
                  <div className="relative z-[1] flex items-start gap-4">
                    <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent-tone shrink-0 mt-1">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <p className="text-sm md:text-base text-fg/70 leading-relaxed">
                      {item}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaSection
        eyebrow={g.cta.eyebrow}
        title={g.cta.title}
        titleMuted={g.cta.titleMuted}
        description={g.cta.description}
        ctaPrimary={g.cta.ctaPrimary}
        ctaSecondary={g.cta.ctaSecondary}
      />
    </>
  );
}
