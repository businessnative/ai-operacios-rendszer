"use client";

import * as React from "react";
import {motion } from "framer-motion";
import { useReducedSafe } from "../fx/use-reduced";
import { cn } from "./cn";

/**
 * Word-level kinetic headline for the hero.
 *
 * Each word arrives as "living matter": opacity + rise + blur-clear cascade,
 * staggered. One emphasis word lands with an accent display flourish
 * (Newsreader, weight 400 — upright, NEVER italic) and a
 * touch more travel, so the eye settles on it last.
 *
 * Reduced motion: words render statically (the emphasis styling stays — it is
 * meaning, not motion).
 */

export interface KineticHeadlineProps {
  /** Plain segment before the emphasis word. */
  lead: string;
  /** The single word/phrase that gets the accent (upright) flourish. */
  emphasis: string;
  /** Plain segment after the emphasis word. */
  tail?: string;
  className?: string;
  /** Seconds before the cascade begins (lets the canvas awaken first). */
  startDelay?: number;
  /** "hero" = homepage scale; "page" = calmer subpage scale. */
  size?: "hero" | "page";
}

const EASE = [0.22, 1, 0.36, 1] as const;

function splitWords(text: string): string[] {
  return text.split(/\s+/).filter(Boolean);
}

const SIZES = {
  // Hero — the largest, most confident register. Big serif display, tight
  // leading + tracking, with text-balance (set on the <h1>) so long Hungarian
  // titles wrap cleanly instead of leaving ragged orphan words.
  hero: "text-[clamp(3.2rem,7vw,5.6rem)] leading-[1.02] tracking-[-0.022em] max-w-[18ch]",
  // Page (subpage) hero — calmer but still markedly larger than a section title.
  page: "text-[clamp(2.6rem,5.6vw,4.2rem)] leading-[1.05] tracking-[-0.02em] max-w-[20ch]",
} as const;

export function KineticHeadline({
  lead,
  emphasis,
  tail,
  className,
  startDelay = 0.15,
  size = "hero",
}: KineticHeadlineProps) {
  const reduce = useReducedSafe();

  const leadWords = splitWords(lead);
  const tailWords = tail ? splitWords(tail) : [];

  // Build an ordered list so the stagger index is continuous across segments.
  type Token = { text: string; em?: boolean };
  const tokens: Token[] = [
    ...leadWords.map((t) => ({ text: t })),
    { text: emphasis, em: true },
    ...tailWords.map((t) => ({ text: t })),
  ];

  const step = 0.072;

  return (
    <h1
      className={cn(
        "font-display font-normal text-fg",
        SIZES[size],
        "text-balance",
        className,
      )}
    >
      {tokens.map((tok, i) => {
        // Emphasis word: Newsreader (font-display) at weight 400, single
        // accent colour — intentionally upright, NEVER italic. Do not add an italic class here.
        // Inline-block words carry their own word gap as right padding; the
        // emphasis word only drops it when it ends the headline.
        const isLast = i === tokens.length - 1;
        const wordClass = tok.em
          ? cn("font-display font-normal text-accent-tone", isLast ? "pr-[0.06em]" : "pr-[0.26em]")
          : "pr-[0.26em]";
        if (reduce) {
          return (
            <span key={i} className={cn("inline-block", wordClass)}>
              {tok.text}
            </span>
          );
        }
        return (
          <motion.span
            key={i}
            className={cn("inline-block will-change-transform", wordClass)}
            initial={{
              opacity: 0,
              y: tok.em ? "0.55em" : "0.4em",
              filter: "blur(8px)",
              scale: tok.em ? 0.96 : 1,
            }}
            animate={{ opacity: 1, y: "0em", filter: "blur(0px)", scale: 1 }}
            transition={{
              duration: tok.em ? 0.85 : 0.7,
              delay: startDelay + i * step,
              ease: EASE,
            }}
          >
            {tok.text}
          </motion.span>
        );
      })}
    </h1>
  );
}
