"use client";

import * as React from "react";
import { Button } from "../ui/button";
import { Scramble } from "../fx/scramble";
import { BOOKING_URL } from "../../lib/lead";
import { Arrow, Rise, SuccessMark } from "./flow";

/**
 * Closing card after a consultation request — one component for /kapcsolat and
 * /kerdoiv, because the two must close identically (mono eyebrow + Newsreader
 * serif title + text + booking button; booking is recommended, never forced).
 *
 * The celebration stays in character: a ring and a check draw, two hairlines
 * resolve outward, then the lines of text arrive one after another. Focus
 * moves to the title so keyboard and screen-reader users land on the result.
 */
export function ThanksCard() {
  const title = React.useRef<HTMLHeadingElement>(null);

  React.useEffect(() => {
    title.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className="mx-auto max-w-lg px-6">
      <div className="fx-spot border border-border rounded-md p-10 md:p-12 text-center">
        <div className="relative z-[3]">
          <SuccessMark className="mb-8" />
          <Rise delay={0.75}>
            <div className="font-mono text-[12px] font-bold tracking-[0.18em] uppercase text-fg-dim mb-6">
              <Scramble text="Megkaptuk" />
            </div>
          </Rise>
          <Rise delay={0.9}>
            <h1 ref={title} tabIndex={-1} className="type-h3 text-fg mb-4 outline-none">
              Köszönjük — átnézzük a válaszaidat.
            </h1>
          </Rise>
          <Rise delay={1.05}>
            <p className="font-sans text-[15px] text-fg-muted leading-relaxed mb-8">
              Ha úgy látjuk, hogy van értelme együtt dolgoznunk, hamarosan
              jelentkezünk. Ha nem akarsz várni, foglalj most rögtön egy
              30 perces konzultációt.
            </p>
          </Rise>
          <Rise delay={1.2}>
            <Button asChild variant="primary" size="md">
              <a href={BOOKING_URL}>
                Időpontot foglalok <Arrow />
              </a>
            </Button>
          </Rise>
        </div>
      </div>
    </div>
  );
}
