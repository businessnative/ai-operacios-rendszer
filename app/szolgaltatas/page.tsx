import type { Metadata } from "next";
import { BRAND } from "../../lib/brand";
import { copy } from "../../lib/copy";
import { Hero } from "../../components/sections/hero";
import { PillarsRich } from "../../components/sections/pillars-rich";
import { SectionHeader } from "../../components/ui/section-header";
import { CtaSection } from "../../components/sections/cta-section";
import { SectionBackground } from "../../components/ui/section-background";
import { SectionDivider } from "../../components/ui/section-divider";
import { AnimatedDemo } from "../../components/ui/animated-demo";
import { Eyebrow } from "../../components/ui/eyebrow";
import { ServiceFlow } from "../../components/pages/service-flow";
import { SectionBar, SectionRail } from "../../components/pages/section-index";
import { ThreadList } from "../../components/pages/thread-list";

export const metadata: Metadata = {
  title: "Szolgáltatás",
  description:
    "Három terület, hét modul, egy rendszer — az Orma Studio AI Operations részletes szolgáltatás-leírása.",
  alternates: { canonical: "/szolgaltatas" },
  openGraph: {
    title: "Szolgáltatás",
    description:
      "Három terület, hét modul, egy rendszer — az Orma Studio AI Operations részletes szolgáltatás-leírása.",
    url: "/szolgaltatas",
  },
};

// The reading line shared by the module index and the thread beside the
// modules, so a module's node lights exactly when its index entry does.
const MODULE_LINE = 0.45;

export default function SzolgaltatasPage() {
  const s = copy.szolgaltatas;
  const pillars = copy.home.pillarsDetailed.pillars;
  const moduleIndex = BRAND.modules.map((m) => ({
    id: `modul-${m.id}`,
    label: m.name,
  }));
  return (
    <>
      <Hero
        variant="page-hero"
        eyebrow={s.hero.eyebrow}
        title={s.hero.title}
        titleEmphasis={s.hero.titleEmphasis}
        titleTail={s.hero.titleTail}
        subtitle={s.hero.subtitle}
      />

      {/* A rendszer térképe: egy érdeklődő útja a három területen át, ügynökről
          ügynökre. A jel a vonalon haladva mutatja, ki kinek adja tovább a
          munkát; egy területre mutatva ott megáll. Csak a meglévő terület- és
          ügynökneveket használja (copy.home.pillarsDetailed). */}
      <section className="relative border-t border-border bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div
            data-fx="up"
            className="mb-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 md:mb-12"
          >
            <Eyebrow>Egy érdeklődő útja a rendszerben</Eyebrow>
            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-fg-faint">
              Válassz egy területet, és ott megáll a jel
            </p>
          </div>
          <div data-fx="up" data-fx-delay="120">
            <ServiceFlow
              startLabel="Érdeklődő"
              groups={pillars.map((p) => ({
                id: p.id,
                label: p.label,
                agents: p.agents,
              }))}
            />
          </div>
        </div>
      </section>

      {/* A három terület — részletes bontás (ügynökök, hogyan, mit tartalmaz). */}
      <PillarsRich
        eyebrow={copy.home.pillarsDetailed.eyebrow}
        title={copy.home.pillarsDetailed.title}
        titleMuted={copy.home.pillarsDetailed.titleMuted}
        intro={s.pillarsDetailed.intro}
        pillars={copy.home.pillarsDetailed.pillars}
        className="bg-section-glow"
      />

      {/* A hét modul — görgetésre vezetett sor. Balra (széles képernyőn)
          ragadós tartalomjegyzék mutatja, melyik modulnál jársz; a modulok
          mellett egy vonal húzódik, amely olvasás közben telik, és minden
          modul csomópontja akkor gyullad ki, amikor odaérsz. Keskeny képernyőn
          a jegyzék egy vékony, lenyitható sáv. Az utolsó modul (Havi
          kimutatás) mellett áll a "report" pillanatkép — a demó pontosan a
          saját modulját mutatja. */}
      <section
        id="modulok"
        className="relative scroll-mt-10 pt-24 md:pt-32 lg:pb-32 border-t border-border"
      >
        <SectionDivider />
        <SectionBackground variant="minimal" />
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-16">
            <SectionHeader
              eyebrow={s.modulesDetailed.eyebrow}
              title={
                <>
                  {s.modulesDetailed.title}{" "}
                  <span className="text-fg-dim">
                    {s.modulesDetailed.titleMuted}
                  </span>
                </>
              }
              description={s.modulesDetailed.intro}
              align="left"
            />
          </div>

          <div className="lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14">
            <aside className="hidden lg:block">
              <div className="sticky top-28">
                <SectionRail
                  items={moduleIndex}
                  label="Modulok"
                  numbered
                  lineRatio={MODULE_LINE}
                />
              </div>
            </aside>

            <div className="min-w-0">
              <ThreadList
                lineRatio={MODULE_LINE}
                className="border-t border-border-cell [--thread-x:0.75rem] md:[--thread-x:1.5rem]"
              >
                {BRAND.modules.map((m, i) => {
                  const isLast = i === BRAND.modules.length - 1;
                  return (
                    <article
                      key={m.id}
                      id={`modul-${m.id}`}
                      data-thread-row
                      aria-labelledby={`modul-${m.id}-cim`}
                      className="group fx-spot relative scroll-mt-28 border-b border-border-cell py-9 pl-9 pr-1 md:py-11 md:pl-16 md:pr-8"
                    >
                      <span
                        data-thread-node
                        data-section-probe
                        aria-hidden="true"
                        className="pg-thread-node top-[2.55rem] md:top-[3.05rem]"
                      />
                      <div data-fx="up" className="relative z-[1]">
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-12">
                          <div>
                            <div className="font-mono text-[12px] font-bold tracking-[0.18em] uppercase text-fg-faint mb-4 transition-colors duration-500 group-data-[on=true]:text-accent-tone">
                              Modul {String(i + 1).padStart(2, "0")}
                            </div>
                            <h3
                              id={`modul-${m.id}-cim`}
                              className="type-h3 text-fg mb-3"
                            >
                              {m.name}
                            </h3>
                            <p className="type-body text-fg-muted">
                              {m.description}
                            </p>
                          </div>
                          <p className="font-sans text-sm text-fg-dim leading-relaxed md:pt-10">
                            {m.details}
                          </p>
                        </div>
                        {isLast ? (
                          /* A Havi kimutatás modul pillanatképe: statikus kép
                             arról, hogyan épül fel a havi PDF. */
                          <div className="mt-9 grid grid-cols-1 items-center gap-6 border-t border-border-cell pt-9 md:grid-cols-2 md:gap-12">
                            <div className="flex flex-col gap-5">
                              <div className="font-mono text-[12px] font-bold tracking-[0.18em] uppercase text-fg-faint">
                                Havi kimutatás — pillanatkép
                              </div>
                              <p className="font-sans text-sm text-fg-dim leading-relaxed">
                                Így épül fel: fent a hónap, alatta soronként
                                egy-egy összegzés. A „Stabil” azt jelenti, hogy
                                a modulok az adott hónapban hiba nélkül futottak.
                                A számok a te adataidból állnak össze — ez itt
                                csak a váz.
                              </p>
                            </div>
                            <AnimatedDemo
                              variant="report"
                              className="w-full [&>div]:max-w-none"
                            />
                          </div>
                        ) : null}
                      </div>
                    </article>
                  );
                })}
              </ThreadList>
              <SectionBar
                items={moduleIndex}
                label="Modulok"
                lineRatio={MODULE_LINE}
                className="-mx-6 mt-8 lg:hidden"
              />
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow={s.cta.eyebrow}
        title={s.cta.title}
        titleMuted={s.cta.titleMuted}
        description={s.cta.description}
        ctaPrimary={s.cta.ctaPrimary}
        ctaSecondary={s.cta.ctaSecondary}
        className="bg-section-glow"
      />
    </>
  );
}
