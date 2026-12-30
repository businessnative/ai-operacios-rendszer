import * as React from "react";
import { cn } from "../ui/cn";
import { SectionHeader } from "../ui/section-header";
import { SectionDivider } from "../ui/section-divider";
import { PackageDeck } from "../pages/package-deck";
import { BRAND } from "../../lib/brand";

export interface Packages3CardsProps {
  eyebrow: string;
  title: string;
  titleMuted: string;
  intro: string;
  ctaViewAll: string;
  packages?: typeof BRAND.packages;
  showAllFeatures?: boolean;
  /** Hide the "view all" link (e.g. when already on the /csomagok page). */
  hideViewAll?: boolean;
  /** Decision mode (/csomagok): cards carry the short decision points and point
      to the comparison table for the full breakdown — no feature duplication. */
  decisionMode?: boolean;
  /** Anchor the decision-mode compare hint to the comparison table. */
  compareHref?: string;
  className?: string;
}

export function Packages3Cards({
  eyebrow,
  title,
  titleMuted,
  intro,
  ctaViewAll,
  packages = BRAND.packages,
  showAllFeatures = false,
  hideViewAll = false,
  decisionMode = false,
  compareHref,
  className,
}: Packages3CardsProps) {
  return (
    <section
      className={cn(
        "relative py-24 md:py-32 border-t border-border",
        className,
      )}
    >
      <SectionDivider />
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16">
          <SectionHeader
            eyebrow={eyebrow}
            title={
              <>
                {title}{" "}
                <span className="text-fg-dim">{titleMuted}</span>
              </>
            }
            description={intro}
            align="center"
          />
        </div>
        {/* The tiers in one shared frame — plus, in decision mode, the switch
            between the short decision points and the full itemised list. */}
        <PackageDeck
          packages={packages}
          decisionMode={decisionMode}
          showAllFeatures={showAllFeatures}
          compareHref={compareHref}
        />
        {!hideViewAll ? (
          <div data-fx="up" className="mt-10 text-center">
            <a
              href="/csomagok"
              className="group inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.3em] uppercase text-fg-muted hover:text-fg transition-colors border-b border-border hover:border-border-hover pb-1"
            >
              {ctaViewAll}
              <span aria-hidden="true" className="fx-arrow-x">
                →
              </span>
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
