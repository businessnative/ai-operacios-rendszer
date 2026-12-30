"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "./button";
import { Magnetic } from "./magnetic";

export interface HeroCtaRowProps {
  ctaPrimary?: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
}

/**
 * Hero CTA row. The primary CTA leans gently toward the pointer (Magnetic,
 * strength 0.18) and the hero canvas "notices you": hovering dispatches
 * `ops:hero-attract` (with the button centre) so signals in the grid
 * converge on the button, and `ops:hero-release` on leave.
 */
export function HeroCtaRow({ ctaPrimary, ctaSecondary }: HeroCtaRowProps) {
  if (!ctaPrimary && !ctaSecondary) return null;

  function attract(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    window.dispatchEvent(
      new CustomEvent("ops:hero-attract", {
        detail: {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        },
      }),
    );
  }
  function release() {
    window.dispatchEvent(new CustomEvent("ops:hero-release"));
  }

  return (
    <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-center">
      {ctaPrimary ? (
        <Magnetic strength={0.18} className="w-full sm:w-auto">
          <Button
            asChild
            variant="primary"
            size="lg"
            className="group w-full sm:w-auto min-w-[190px]"
            onMouseEnter={attract}
            onMouseLeave={release}
          >
            <a href={ctaPrimary.href}>
              {ctaPrimary.label}
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </Button>
        </Magnetic>
      ) : null}
      {ctaSecondary ? (
        <Button
          asChild
          variant="secondary"
          size="lg"
          className="w-full sm:w-auto min-w-[190px]"
        >
          <a href={ctaSecondary.href}>{ctaSecondary.label}</a>
        </Button>
      ) : null}
    </div>
  );
}
