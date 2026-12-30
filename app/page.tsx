import { copy } from "../lib/copy";
import { Hero } from "../components/sections/hero";
import { ProductPreview } from "../components/sections/product-preview";
import { AgentGroups } from "../components/sections/agent-groups";
import { Outcomes } from "../components/sections/outcomes";
import { ProcessSteps } from "../components/sections/process-steps";
import { ServiceTabs } from "../components/sections/service-tabs";
import { MobileAppPreview } from "../components/sections/mobile-app-preview";
import { CtaSection } from "../components/sections/cta-section";
import { Faq } from "../components/sections/faq";

export default function HomePage() {
  const h = copy.home;
  return (
    <>
      <Hero
        eyebrow={h.hero.eyebrow}
        title={h.hero.title}
        titleEmphasis={h.hero.titleEmphasis}
        titleTail={h.hero.titleTail}
        subtitle={h.hero.subtitle}
        ctaPrimary={h.hero.ctaPrimary}
        ctaSecondary={h.hero.ctaSecondary}
        microCopy={h.hero.microCopy}
      />
      <ProductPreview
        eyebrow={h.productPreview.eyebrow}
        title={h.productPreview.title}
        titleMuted={h.productPreview.titleMuted}
        intro={h.productPreview.intro}
        callouts={h.productPreview.callouts}
        cta={h.productPreview.cta}
        ctaNote={h.productPreview.ctaNote}
      />
      <AgentGroups
        eyebrow={h.agentGroups.eyebrow}
        title={h.agentGroups.title}
        titleMuted={h.agentGroups.titleMuted}
        intro={h.agentGroups.intro}
        groups={h.agentGroups.groups}
        className="bg-section-glow"
      />
      <Outcomes
        eyebrow={h.outcomes.eyebrow}
        title={h.outcomes.title}
        titleMuted={h.outcomes.titleMuted}
        intro={h.outcomes.intro}
        items={h.outcomes.items}
        stats={h.outcomes.stats}
        note={h.outcomes.note}
      />
      <section id="folyamat">
        <ProcessSteps
          eyebrow={h.process.eyebrow}
          title={h.process.title}
          titleMuted={h.process.titleMuted}
          steps={h.process.steps}
          className="bg-section-glow"
        />
      </section>
      <ServiceTabs
        eyebrow={h.pillarsDetailed.eyebrow}
        title={h.pillarsDetailed.title}
        titleMuted={h.pillarsDetailed.titleMuted}
        intro={h.pillarsDetailed.intro}
        pillars={h.pillarsDetailed.pillars}
      />
      <MobileAppPreview
        eyebrow={h.mobileApp.eyebrow}
        title={h.mobileApp.title}
        titleMuted={h.mobileApp.titleMuted}
        description={h.mobileApp.description}
        features={h.mobileApp.features}
        statusPill={h.mobileApp.statusPill}
        className="bg-section-glow"
      />
      <CtaSection
        eyebrow={h.finalCta.eyebrow}
        title={h.finalCta.title}
        titleMuted={h.finalCta.titleMuted}
        description={h.finalCta.description}
        ctaPrimary={h.finalCta.ctaPrimary}
        ctaSecondary={h.finalCta.ctaSecondary}
      />
      <section id="gyik">
        <Faq
          eyebrow={h.faq.eyebrow}
          title={h.faq.title}
          titleMuted={h.faq.titleMuted}
          items={h.faq.items}
        />
      </section>
    </>
  );
}
