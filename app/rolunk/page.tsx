import type { Metadata } from "next";
import { copy } from "../../lib/copy";
import { Hero } from "../../components/sections/hero";
import { CtaSection } from "../../components/sections/cta-section";
import { SectionHeader } from "../../components/ui/section-header";
import { StatBlock } from "../../components/ui/stat-block";
import { Eyebrow } from "../../components/ui/eyebrow";
import { SectionBackground } from "../../components/ui/section-background";
import { fxWords } from "../../components/fx/words";
import { ThreadList } from "../../components/pages/thread-list";

export const metadata: Metadata = {
  title: "Rólunk",
  description:
    "Miért építjük az Orma Studio AI Operations rendszert szolgáltató vállalkozóknak — és mit vállalunk, mit nem.",
  alternates: { canonical: "/rolunk" },
};

// Nem-törő szóköz (U+00A0): a többszavas StatBlock-érték (pl. "30 nap") a szűk
// sm-rácsban (3 oszlop, px-4) ne törjön két sorba, így a hármas rács baseline-ja
// minden értéknél egységes marad.
const NBSP = " ";

export default function RolunkPage() {
  const r = copy.rolam;
  return (
    <>
      <Hero
        variant="page-hero"
        signalGrid
        eyebrow={r.hero.eyebrow}
        title={r.hero.title}
        titleEmphasis={r.hero.titleEmphasis}
        titleTail={r.hero.titleTail}
        subtitle={r.hero.subtitle}
      />

      {/* Nyitó állítás — szerif idézet, árnyék nélküli keretes panel. */}
      <section className="relative py-24 md:py-32 border-t border-border bg-surface">
        <SectionBackground variant="default" />
        <div className="mx-auto max-w-4xl px-6">
          <div className="fx-spot relative rounded-md border border-border-strong p-8 sm:p-10 md:p-16">
            <div className="relative z-[1] flex gap-6 md:gap-10">
              {/* The rule draws downwards, then the sentence arrives word by word. */}
              <div
                data-fx="line"
                aria-hidden="true"
                className="pg-rule-y w-px shrink-0 self-stretch bg-accent-tone"
              />
              <div>
                <Eyebrow className="mb-7">Meggyőződésünk</Eyebrow>
                <blockquote
                  data-fx="words"
                  data-fx-delay="200"
                  className="font-display font-normal text-[clamp(1.75rem,3.4vw,2.6rem)] tracking-[-0.012em] leading-[1.15] text-fg"
                >
                  {fxWords(
                    "A napodnak a szakmádról kellene szólnia — nem arról, hogy kit nem hívtál vissza, és melyik üzenetre nem válaszoltál még.",
                  )}
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Az irányunk — történet, balra zárt. */}
      <section className="relative py-24 md:py-32 border-t border-border">
        <SectionBackground variant="alt" />
        <div className="mx-auto max-w-3xl px-6">
          <div className="mb-12">
            <SectionHeader
              eyebrow={r.story.eyebrow}
              title={
                <>
                  {r.story.title}{" "}
                  <span className="text-fg-dim">{r.story.titleMuted}</span>
                </>
              }
              align="left"
            />
          </div>
          {/* A rule runs down beside the story and fills as you read; each
              paragraph's node lights when the rule reaches it. */}
          <ThreadList className="flex flex-col gap-9">
            {r.story.paragraphs.map((p: string, i: number) => (
              <div key={i} data-thread-row className="relative pl-9 md:pl-12">
                <span
                  data-thread-node
                  aria-hidden="true"
                  className="pg-thread-node top-[0.7em]"
                />
                <p data-fx="up" className="type-body text-fg-muted max-w-2xl">
                  {p}
                </p>
              </div>
            ))}
          </ThreadList>
        </div>
      </section>

      {/* Hogyan dolgozunk együtt — cellás rács, árnyék nélkül. */}
      <section className="relative py-24 md:py-32 border-t border-border bg-surface">
        <SectionBackground variant="minimal" />
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-12">
            <SectionHeader
              eyebrow={r.process.eyebrow}
              title={
                <>
                  {r.process.title}{" "}
                  <span className="text-fg-dim">{r.process.titleMuted}</span>
                </>
              }
              description={r.process.description}
              align="left"
            />
          </div>

          <div className="overflow-hidden rounded-md border border-border-cell">
            <div className="-mb-px -mr-px grid grid-cols-1 sm:grid-cols-2">
              {r.process.steps.map((step, i) => (
                <div
                  key={step.num}
                  className="group fx-spot card-veil relative border-r border-b border-border-cell p-8 md:p-10 h-full flex flex-col transition-colors duration-300 hover:bg-surface-hover"
                >
                  <div data-fx="up" className="relative z-10 flex flex-col h-full">
                    {/* The number sits on a rule that draws towards the next
                        step, so the four cells read as one sequence. */}
                    <div className="mb-5 flex items-center gap-4">
                      <span className="font-mono text-[12px] font-bold tracking-[0.18em] uppercase text-accent-tone">
                        {step.num}
                      </span>
                      <span
                        data-fx="line"
                        data-fx-delay={300 + i * 160}
                        aria-hidden="true"
                        className="h-px flex-1 bg-[var(--fx-accent-line)]"
                      />
                      <span
                        aria-hidden="true"
                        className="font-mono text-[10px] tracking-[0.18em] uppercase text-fg-faint"
                      >
                        {i < r.process.steps.length - 1
                          ? r.process.steps[i + 1].num
                          : "Hónapról hónapra"}
                      </span>
                    </div>
                    <h3 className="type-h3 text-fg mb-3">{step.title}</h3>
                    <p className="type-body text-fg-muted">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Elveink — cellás rács. */}
      <section className="relative py-24 md:py-32 border-t border-border">
        <SectionBackground variant="default" />
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-12">
            <SectionHeader
              eyebrow={r.valuesEyebrow}
              title={
                <>
                  {r.valuesTitle}{" "}
                  <span className="text-fg-dim">{r.valuesTitleMuted}</span>
                </>
              }
              align="left"
            />
          </div>
          <div className="overflow-hidden rounded-md border border-border-cell">
            <div className="-mb-px -mr-px grid grid-cols-1 md:grid-cols-3">
              {r.values.map((v: { value: string; label: string }) => (
                <div
                  key={v.value}
                  className="group fx-spot card-veil relative border-r border-b border-border-cell p-8 md:p-10 h-full flex flex-col gap-3 transition-colors duration-300 hover:bg-surface-hover"
                >
                  <div data-fx="up" className="relative z-10 flex flex-col gap-3">
                    <span
                      data-fx="line"
                      data-fx-delay="250"
                      aria-hidden="true"
                      className="mb-2 block h-px w-10 bg-accent-tone"
                    />
                    <h3 className="type-h3 text-fg">{v.value}</h3>
                    <p className="type-body text-fg-muted">{v.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Számok — cellás rács, belső elválasztóval, árnyék nélkül. */}
      <section className="relative py-24 md:py-32 border-t border-border bg-surface">
        <SectionBackground variant="alt" />
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-12">
            <SectionHeader
              eyebrow={r.stats.eyebrow}
              title={
                <>
                  {r.stats.title}{" "}
                  <span className="text-fg-dim">{r.stats.titleMuted}</span>
                </>
              }
              align="left"
            />
          </div>
          <div data-fx="up" className="overflow-hidden rounded-md border border-border-cell">
            <div className="-mb-px -mr-px grid grid-cols-1 sm:grid-cols-3">
              {r.stats.items.map((item: { value: string; label: string }) => (
                <StatBlock
                  key={item.label}
                  className="border-r border-b border-border-cell"
                  value={item.value.replace(/ /g, NBSP)}
                  label={item.label}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow={r.cta.eyebrow}
        title={r.cta.title}
        titleMuted={r.cta.titleMuted}
        description={r.cta.description}
        ctaPrimary={r.cta.ctaPrimary}
        ctaSecondary={r.cta.ctaSecondary}
      />
    </>
  );
}
