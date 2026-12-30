"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedSafe as useReducedMotion } from "../fx/use-reduced";
import { cn } from "../ui/cn";
import { SectionHeader } from "../ui/section-header";
import { SectionDivider } from "../ui/section-divider";
import { RevealUp } from "../motion/reveal-up";
import { SectionBackground } from "../ui/section-background";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqProps {
  eyebrow: string;
  title: string;
  titleMuted?: string;
  items: readonly FaqItem[];
  className?: string;
}

export function Faq({
  eyebrow,
  title,
  titleMuted,
  items,
  className,
}: FaqProps) {
  const [open, setOpen] = React.useState<number | null>(0);
  const reduce = useReducedMotion();
  return (
    <section
      className={cn(
        "relative py-24 md:py-32 border-t border-border",
        className,
      )}
    >
      <SectionDivider />
      <SectionBackground variant="minimal" />
      <div className="mx-auto max-w-4xl px-6">
        <RevealUp className="mb-16">
          <SectionHeader
            eyebrow={eyebrow}
            title={
              <>
                {title}
                {titleMuted ? (
                  <>
                    {" "}
                    <span className="text-fg-dim">{titleMuted}</span>
                  </>
                ) : null}
              </>
            }
            align="left"
          />
        </RevealUp>
        <div className="border-t border-border">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                data-fx="up"
                data-open={isOpen || undefined}
                className="faq-row group/row relative border-b border-border"
              >
                {/* Accent rule draws down the open answer's left edge. */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-4 top-0 h-full w-px origin-top bg-accent-tone transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:-left-6",
                    isOpen ? "scale-y-100" : "scale-y-0",
                  )}
                />
                <button
                  type="button"
                  id={`faq-btn-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  className="group w-full flex items-center gap-5 md:gap-7 py-6 md:py-8 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg-dim focus-visible:ring-offset-2 focus-visible:ring-offset-page-bg"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "w-6 shrink-0 font-mono text-[11px] tracking-[0.18em] transition-colors duration-300",
                      isOpen ? "text-accent-tone" : "text-fg-dim group-hover:text-fg-muted",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "flex-1 font-display font-normal text-xl md:text-2xl tracking-[-0.01em] leading-snug transition-colors duration-300",
                      isOpen ? "text-fg" : "text-fg-muted group-hover:text-fg",
                    )}
                  >
                    {item.question}
                  </span>
                  {/* Plus that folds into a minus. */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "relative h-9 w-9 shrink-0 rounded-full border transition-colors duration-300",
                      isOpen
                        ? "border-accent-tone text-accent-tone"
                        : "border-border-strong text-fg-muted group-hover:border-border-hover group-hover:text-fg",
                    )}
                  >
                    <span className="absolute left-1/2 top-1/2 h-px w-3 -translate-x-1/2 -translate-y-1/2 bg-current" />
                    <span
                      className={cn(
                        "absolute left-1/2 top-1/2 h-3 w-px -translate-x-1/2 -translate-y-1/2 bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        isOpen ? "rotate-90 scale-y-0" : "rotate-0 scale-y-100",
                      )}
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      key="panel"
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-btn-${i}`}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-7 md:pb-9 pl-11 md:pl-[3.25rem] pr-2 md:pr-16">
                        <p className="text-sm md:text-base text-fg-muted leading-relaxed max-w-2xl">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
