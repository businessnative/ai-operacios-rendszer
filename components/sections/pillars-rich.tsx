import * as React from "react";
import { cn } from "../ui/cn";
import { SectionHeader } from "../ui/section-header";
import { SectionDivider } from "../ui/section-divider";
import { RevealUp } from "../motion/reveal-up";
import { SectionBackground } from "../ui/section-background";

export interface PillarDetail {
  readonly id: string;
  readonly label: string;
  readonly outcome: string;
  readonly agents: readonly string[];
  readonly howBullets: readonly string[];
  readonly includedBullets: readonly string[];
}

export interface PillarsRichProps {
  eyebrow: string;
  title: string;
  titleMuted: string;
  intro: string;
  pillars: readonly PillarDetail[];
  className?: string;
}

export function PillarsRich({
  eyebrow,
  title,
  titleMuted,
  intro,
  pillars,
  className,
}: PillarsRichProps) {
  return (
    <section
      className={cn(
        "relative py-24 md:py-32 border-t border-border",
        className,
      )}
    >
      <SectionDivider />
      <SectionBackground variant="default" />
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
        {/* Cellás "rajzlap"-rács: egymásra rakott, közös border-cell
            elválasztójú panelek — árnyék nélkül, mozdulatlanul. A fény követi
            a mutatót (fx-spot), a blokkok egymás után érkeznek (data-fx), és
            hoverre / fókuszra az ügynökök sorban felgyulladnak: a munka
            egyikről a másikra száll (ugyanaz a nyelv, mint a főoldali
            területeknél). */}
        <div className="overflow-hidden rounded-md border border-border-cell">
          {pillars.map((p, i) => (
            <div
              key={p.id}
              className="pr-panel group fx-spot border-b border-border-cell first:rounded-t-[inherit] last:rounded-b-[inherit] last:border-b-0 p-8 md:p-12 transition-colors duration-300 hover:bg-surface-hover [--fx-r:560px]"
            >
              <div className="relative z-10">
                <div data-fx="up">
                  <div className="pr-index font-mono text-[12px] font-bold tracking-[0.18em] uppercase mb-5">
                    Terület {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="type-h3 text-fg mb-4">{p.label}</h3>
                  <p className="type-body text-fg-muted max-w-2xl mb-7">
                    {p.outcome}
                  </p>
                </div>
                <ul
                  data-fx="up"
                  aria-label="Ügynökök"
                  className="flex flex-wrap items-center gap-y-2 mb-8"
                >
                  {p.agents.map((a, k) => (
                    <li
                      key={a}
                      className="flex items-center"
                      style={{ "--i": k } as React.CSSProperties}
                    >
                      {k > 0 ? <span aria-hidden="true" className="pr-link" /> : null}
                      <span className="pr-chip inline-block rounded-sm font-mono text-[11px] tracking-[0.12em] uppercase border px-3 py-1.5">
                        {a}
                      </span>
                    </li>
                  ))}
                </ul>
                <div data-fx="line" className="h-px bg-border-cell" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 pt-8">
                  <div data-fx="up">
                    <div className="font-mono text-[12px] font-bold tracking-[0.18em] uppercase text-fg-faint mb-5">
                      Hogyan érjük el
                    </div>
                    <ul className="flex flex-col gap-3">
                      {p.howBullets.map((b) => (
                        <li
                          key={b}
                          className="flex gap-3 font-sans text-sm text-fg-muted leading-relaxed"
                        >
                          <span aria-hidden="true" className="text-accent-tone/60 shrink-0">—</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div data-fx="up">
                    <div className="font-mono text-[12px] font-bold tracking-[0.18em] uppercase text-fg-faint mb-5">
                      Mit tartalmaz
                    </div>
                    <ul className="flex flex-col gap-3">
                      {p.includedBullets.map((b) => (
                        <li
                          key={b}
                          className="flex gap-3 font-sans text-sm text-fg-muted leading-relaxed"
                        >
                          <span aria-hidden="true" className="text-accent-tone/60 shrink-0">+</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
