"use client";

import * as React from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { useReducedSafe as useReducedMotion } from "../fx/use-reduced";
import { cn } from "../ui/cn";
import { SectionHeader } from "../ui/section-header";
import { SectionDivider } from "../ui/section-divider";
import { StepRow } from "../ui/step-row";
import { RevealUp } from "../motion/reveal-up";
import { SectionBackground } from "../ui/section-background";

export interface ProcessStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface ProcessStepsProps {
  eyebrow: string;
  title: string;
  titleMuted: string;
  steps: readonly ProcessStep[];
  className?: string;
}

/**
 * Three steps on a progress rail. The rail fills as the visitor scrolls
 * through the list; the step the fill has just reached lights up in the
 * accent, the ones behind it settle, the ones ahead stay dim.
 */
export function ProcessSteps({
  eyebrow,
  title,
  titleMuted,
  steps,
  className,
}: ProcessStepsProps) {
  const reduce = useReducedMotion();
  const listRef = React.useRef<HTMLDivElement>(null);
  const rowRefs = React.useRef<Array<HTMLDivElement | null>>([]);
  // Where each step's node sits along the rail (0 = first node, 1 = last).
  const marks = React.useRef<number[]>([]);
  // The rail runs from the first node to the last one (px inside the list).
  const [rail, setRail] = React.useState<{ top: number; height: number } | null>(null);
  const span = React.useRef({ from: 0, to: 1 });
  const [active, setActive] = React.useState(-1);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.72", "end 0.55"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.4 });
  // List progress → progress between the first and the last node.
  const fill = useTransform(smooth, (v) => {
    const { from, to } = span.current;
    return Math.min(1, Math.max(0, (v - from) / Math.max(0.001, to - from)));
  });

  const sync = React.useCallback((p: number) => {
    let idx = -1;
    marks.current.forEach((m, i) => {
      if (p >= Math.max(m - 0.005, 0.004)) idx = i;
    });
    setActive(idx);
  }, []);

  // Reduced motion: no scroll-linked fill — the rail is simply complete and
  // every step reads as settled. Applied after mount so the server render and
  // the first client render stay identical.
  const [still, setStill] = React.useState(false);
  React.useEffect(() => setStill(!!reduce), [reduce]);

  React.useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const h = list.offsetHeight || 1;
      const ys = rowRefs.current.map((row) => {
        if (!row) return 0;
        const node = row.querySelector<HTMLElement>(".step-node");
        return row.offsetTop + (node ? node.offsetTop + node.offsetHeight / 2 : 0);
      });
      const first = ys[0] ?? 0;
      const last = ys[ys.length - 1] ?? h;
      const len = Math.max(1, last - first);
      span.current = { from: first / h, to: last / h };
      marks.current = ys.map((y) => (y - first) / len);
      setRail((r) =>
        r && r.top === first && r.height === len ? r : { top: first, height: len },
      );
      sync(fill.get());
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [fill, sync, steps.length]);

  useMotionValueEvent(fill, "change", sync);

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
                {title}{" "}
                <span className="text-fg-dim">{titleMuted}</span>
              </>
            }
            align="left"
          />
        </RevealUp>

        <div ref={listRef} className="ps-list relative pl-9 md:pl-0">
          {steps.map((s, i) => (
            <StepRow
              key={s.number}
              ref={(el) => {
                rowRefs.current[i] = el;
              }}
              data-fx="up"
              number={s.number}
              title={s.title}
              description={s.description}
              state={still ? "done" : i === active ? "active" : i < active ? "done" : "upcoming"}
            />
          ))}
          {/* Rail from the first node to the last; rendered after the rows so
              the first row keeps its `first:` styling. */}
          {rail ? (
            <div aria-hidden="true" className="ps-rail" style={{ top: rail.top, height: rail.height }}>
              <motion.div
                className="ps-rail-fill"
                style={still ? { scaleY: 1 } : { scaleY: fill }}
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
