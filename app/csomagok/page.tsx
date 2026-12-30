import type { Metadata } from "next";
import { BRAND } from "../../lib/brand";
import { copy } from "../../lib/copy";
import { Hero } from "../../components/sections/hero";
import { Packages3Cards } from "../../components/sections/packages-3-cards";
import { Faq } from "../../components/sections/faq";
import { CtaSection } from "../../components/sections/cta-section";
import { SectionHeader } from "../../components/ui/section-header";
import { SectionDivider } from "../../components/ui/section-divider";
import { PackageCompare } from "../../components/pages/package-compare";

export const metadata: Metadata = {
  title: "Csomagok",
  description:
    "Két csomag, havidíjas együttműködés. Kezdd ott, ahol most tartasz — a Növekedéssel a teljes rendszer rád dolgozik.",
  alternates: { canonical: "/csomagok" },
};

/* Comparison rows are driven by the two live packages (BRAND.packages).
   Each row carries one value per package, in package order. A boolean means
   "benne van / nincs benne"; a string is a concrete figure. This keeps the
   table honest: it always reflects exactly what the cards promise. */
const comparisonRows: ReadonlyArray<{
  label: string;
  values: readonly [boolean | string, boolean | string];
}> = [
  { label: "Érdeklődők fogadása, szűrése és utánkövetése", values: [true, true] },
  { label: "Havi kimutatás az érdeklődőkről", values: [true, true] },
  { label: "Új ügyfelek automatikus beköszöntetése", values: [false, true] },
  { label: "Egy postafiók: Gmail, Instagram, Messenger", values: [false, true] },
  { label: "Tartalomkészítés a megjelenésig", values: [false, true] },
  { label: "Számlázás és bevétel-követés a háttérben", values: [false, true] },
  { label: "Negyedéves közös tervezőnap", values: [false, true] },
  { label: "Havi közös átnézés", values: ["30 perc", "60 perc"] },
];

export default function CsomagokPage() {
  const c = copy.csomagok;
  return (
    <>
      <Hero
        variant="page-hero"
        signalGrid
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        titleEmphasis={c.hero.titleEmphasis}
        titleTail={c.hero.titleTail}
        subtitle={c.hero.subtitle}
      />

      {/* Packages — the two tiers sit directly under the hero, no empty strip,
          no floating demo box. This is the page's primary content. */}
      <Packages3Cards
        eyebrow={c.cardsEyebrow}
        title={c.cardsTitle}
        titleMuted={c.cardsTitleMuted}
        intro={c.intro}
        ctaViewAll={copy.home.packages.ctaViewAll}
        decisionMode
        compareHref="#osszehasonlitas"
        hideViewAll
      />

      {/* Side-by-side comparison — a single cellular grid, internal borders,
          no shadow. Mit tartalmaz a két csomag, sorról sorra. */}
      <section
        id="osszehasonlitas"
        className="relative scroll-mt-24 md:scroll-mt-28 py-24 md:py-32 border-t border-border bg-section-glow"
      >
        <SectionDivider />
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-14">
            <SectionHeader
              eyebrow={c.comparisonEyebrow}
              title={
                <>
                  {c.comparisonTitle}{" "}
                  <span className="text-fg-dim">{c.comparisonTitleMuted}</span>
                </>
              }
              align="center"
            />
          </div>
          {/* The table is answerable: tick what matters and the read-out
              below shows which tier covers it (same rows, same package data). */}
          <div data-fx="up">
            <PackageCompare
              rows={comparisonRows}
              packages={BRAND.packages.map((p) => ({
                id: p.id,
                name: p.name,
                highlight: p.highlight,
                monthlyPrice: p.monthlyPrice,
                cta: { label: p.cta.label, href: p.cta.href },
              }))}
            />
          </div>
          <div data-fx="up" className="mt-6">
            <p className="text-sm text-fg-dim leading-relaxed text-center max-w-2xl mx-auto">
              Az árak nettó havidíjak, az egyszeri beüzemelési díjon felül.
              Csomagot hónap elejével bármikor válthatsz — nincs hűségidő, a
              felmondási idő 30 nap.
            </p>
          </div>
        </div>
      </section>

      <Faq
        eyebrow={c.faq.eyebrow}
        title={c.faq.title}
        titleMuted={c.faq.titleMuted}
        items={c.faq.items}
      />
      <CtaSection
        eyebrow={c.cta.eyebrow}
        title={c.cta.title}
        titleMuted={c.cta.titleMuted}
        description={c.cta.description}
        ctaPrimary={c.cta.ctaPrimary}
        ctaSecondary={c.cta.ctaSecondary}
        className="bg-section-glow"
      />
    </>
  );
}
