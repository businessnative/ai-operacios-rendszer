import * as React from "react";
import { cn } from "../ui/cn";
import { SectionHeader } from "../ui/section-header";
import { SectionDivider } from "../ui/section-divider";
import { StatBlock } from "../ui/stat-block";
import { RevealUp } from "../motion/reveal-up";
import { SectionBackground } from "../ui/section-background";
import { Scramble } from "../fx/scramble";

export interface OutcomeItem {
  readonly title: string;
  readonly how: string;
}

export interface OutcomeStat {
  readonly value: string;
  readonly label: string;
  readonly caption?: string;
}

export interface OutcomesProps {
  eyebrow: string;
  title: string;
  titleMuted: string;
  intro: string;
  items: readonly OutcomeItem[];
  /** Headline stat row above the detailed outcome cells. */
  stats?: readonly OutcomeStat[];
  /** Honesty micro-label under the stat row. */
  note?: string;
  className?: string;
}

export function Outcomes({
  eyebrow,
  title,
  titleMuted,
  intro,
  items,
  stats,
  note,
  className,
}: OutcomesProps) {
  return (
    <section
      className={cn(
        "relative py-24 md:py-32 border-t border-border",
        className,
      )}
    >
      <SectionDivider />
      <SectionBackground variant="alt" />
      <div className="mx-auto max-w-6xl px-6">
        <RevealUp className="mb-16">
          <SectionHeader
            eyebrow={eyebrow}
            title={
              <>
                {title}{" "}
                <span className="text-fg-dim">{titleMuted}</span>
              </>
            }
            description={intro}
            align="left"
          />
        </RevealUp>

        {/* Headline stat row — same cellular language as the detail grid below.
            Each number counts up and its small figure draws as the cell
            arrives (StatBlock); cells stagger in via data-fx. */}
        {stats && stats.length > 0 ? (
          <div className="mb-12">
            <div className="overflow-hidden rounded-md border border-border-cell">
              <div className="-mb-px -mr-px grid grid-cols-2 md:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.label} data-fx="up" className="flex border-b border-r border-border-cell">
                    <StatBlock
                      value={s.value}
                      caption={s.caption}
                      label={s.label}
                      className="w-full"
                    />
                  </div>
                ))}
              </div>
            </div>
            {note ? (
              <p
                data-fx="fade"
                className="mt-6 font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-fg-dim"
              >
                {note}
              </p>
            ) : null}
          </div>
        ) : null}

        {/* Cellular grid — internal border-cell rules, no shadow; the light
            follows the pointer and the index answers on hover. */}
        <div className="overflow-hidden rounded-md border border-border-cell">
          <div className="-mb-px -mr-px grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {items.map((it, i) => (
              <div key={i} data-fx="up" className="flex">
                <div className="oc-cell group fx-spot w-full border-r border-b border-border-cell p-8 md:p-10 flex flex-col transition-colors duration-300 hover:bg-surface-hover">
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="oc-index mb-5 flex items-center gap-3 font-mono text-[12px] font-bold tracking-[0.18em] uppercase">
                      <Scramble text={String(i + 1).padStart(2, "0")} hover />
                      <span aria-hidden="true" className="oc-rule" />
                    </div>
                    <h3 className="type-h3 text-fg mb-3">{it.title}</h3>
                    <p className="font-sans text-base text-fg-muted leading-relaxed">
                      {it.how}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
