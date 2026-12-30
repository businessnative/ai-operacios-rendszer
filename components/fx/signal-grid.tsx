"use client";

import * as React from "react";
import { cn } from "../ui/cn";

/**
 * SignalGrid: a quiet lattice of dots with a few signals running along it.
 *
 * Every signal walks the lattice in straight steps and turns at the crossings,
 * the way a task is passed from one agent to the next. The visitor can wake it:
 *  - pointer: dots near the cursor grow and take the accent colour;
 *  - click / tap: four signals leave the nearest crossing;
 *  - `ops:hero-attract` (window event with client x/y, sent by the main button
 *    on hover): signals run to that point.
 *
 * Colours come from the theme tokens and are read again when data-theme flips.
 * The loop stops off-screen and in hidden tabs. With reduced motion the grid is
 * drawn once and stays still.
 */

const CELL = 46; // px between two dots
const SPEED = 150; // px per second
const TRAIL = 5; // crossings kept in the tail
const LIGHT = 130; // px, reach of the pointer
const MAX_SIGNALS = 14;

type Cell = { c: number; r: number };
interface Signal {
  path: Cell[];
  dir: Cell;
  progress: number;
  stepsLeft: number;
  goal: Cell | null;
  /** Arrived: only the tail is still running in. */
  done: boolean;
}

const DIRS: Cell[] = [{ c: 1, r: 0 }, { c: -1, r: 0 }, { c: 0, r: 1 }, { c: 0, r: -1 }];

export interface SignalGridProps {
  className?: string;
  /** Average time between two signals, in ms. */
  signalEvery?: number;
}

export function SignalGrid({ className, signalEvery = 1100 }: SignalGridProps) {
  const ref = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const host = canvas.parentElement ?? canvas;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let offX = 0;
    let offY = 0;
    let dotColor = "";
    let accent = "";
    let signals: Signal[] = [];
    let untilNext = 300;
    let pointer: { x: number; y: number } | null = null;

    const px = (cell: Cell) => ({ x: offX + cell.c * CELL, y: offY + cell.r * CELL });
    const inside = (cell: Cell) => cell.c >= 0 && cell.r >= 0 && cell.c < cols && cell.r < rows;
    const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

    function readColors() {
      const style = getComputedStyle(document.documentElement);
      dotColor = style.getPropertyValue("--color-fg").trim();
      accent = style.getPropertyValue("--color-accent-tone").trim();
    }

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas!.clientWidth;
      height = canvas!.clientHeight;
      canvas!.width = Math.round(width * ratio);
      canvas!.height = Math.round(height * ratio);
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
      cols = Math.floor(width / CELL) + 1;
      rows = Math.floor(height / CELL) + 1;
      offX = (width - (cols - 1) * CELL) / 2;
      offY = (height - (rows - 1) * CELL) / 2;
      signals = [];
      draw();
    }

    function nearest(x: number, y: number): Cell {
      return {
        c: Math.max(0, Math.min(cols - 1, Math.round((x - offX) / CELL))),
        r: Math.max(0, Math.min(rows - 1, Math.round((y - offY) / CELL))),
      };
    }

    function send(from: Cell, dir: Cell, stepsLeft: number, goal: Cell | null = null) {
      if (signals.length < MAX_SIGNALS) signals.push({ path: [from], dir, progress: 0, stepsLeft, goal, done: false });
    }

    /** Direction of the next step: towards the goal, or mostly straight on. */
    function turn(s: Signal): Cell | null {
      const at = s.path[s.path.length - 1];
      if (s.goal) {
        const dc = s.goal.c - at.c;
        const dr = s.goal.r - at.r;
        if (!dc && !dr) return null;
        return Math.abs(dc) > Math.abs(dr) ? { c: Math.sign(dc), r: 0 } : { c: 0, r: Math.sign(dr) };
      }
      if (s.stepsLeft <= 0) return null;
      const open = DIRS.filter((d) => !(d.c === -s.dir.c && d.r === -s.dir.r) && inside({ c: at.c + d.c, r: at.r + d.r }));
      const ahead = open.find((d) => d.c === s.dir.c && d.r === s.dir.r);
      return ahead && Math.random() < 0.65 ? ahead : (pick(open) ?? null);
    }

    function update(ms: number) {
      untilNext -= ms;
      if (untilNext <= 0) {
        untilNext = signalEvery * (0.6 + Math.random() * 0.8);
        send({ c: Math.floor(Math.random() * cols), r: Math.floor(Math.random() * rows) }, pick(DIRS), 7 + Math.floor(Math.random() * 7));
      }
      signals = signals.filter((s) => {
        s.progress += (ms / 1000) * (SPEED / CELL);
        while (s.progress >= 1) {
          s.progress -= 1;
          const at = s.path[s.path.length - 1];
          const next = s.done ? null : turn(s);
          // Without a next step the tail runs in and the signal ends.
          if (!next) {
            s.done = true;
            s.path.shift();
          } else {
            s.dir = next;
            s.stepsLeft -= 1;
            s.path.push({ c: at.c + next.c, r: at.r + next.r });
            if (s.path.length > TRAIL) s.path.shift();
          }
          if (!s.path.length) return false;
        }
        return true;
      });
    }

    function draw() {
      ctx!.clearRect(0, 0, width, height);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const p = px({ c, r });
          const near = pointer ? Math.max(0, 1 - Math.hypot(p.x - pointer.x, p.y - pointer.y) / LIGHT) : 0;
          ctx!.globalAlpha = 0.16 + near * 0.7;
          ctx!.fillStyle = near > 0 ? accent : dotColor;
          const size = 1.6 + near * 2.4;
          ctx!.fillRect(p.x - size / 2, p.y - size / 2, size, size);
        }
      }
      ctx!.strokeStyle = accent;
      ctx!.fillStyle = accent;
      ctx!.lineWidth = 1.4;
      for (const s of signals) {
        for (let i = 1; i < s.path.length; i++) {
          const a = px(s.path[i - 1]);
          const b = px(s.path[i]);
          const share = !s.done && i === s.path.length - 1 ? s.progress : 1;
          ctx!.globalAlpha = (i / s.path.length) * 0.7;
          ctx!.beginPath();
          ctx!.moveTo(a.x, a.y);
          ctx!.lineTo(a.x + (b.x - a.x) * share, a.y + (b.y - a.y) * share);
          ctx!.stroke();
        }
        if (s.done) continue;
        const last = px(s.path[s.path.length - 1]);
        const before = s.path.length > 1 ? px(s.path[s.path.length - 2]) : last;
        ctx!.globalAlpha = 0.95;
        ctx!.fillRect(before.x + (last.x - before.x) * s.progress - 2.5, before.y + (last.y - before.y) * s.progress - 2.5, 5, 5);
      }
      ctx!.globalAlpha = 1;
    }

    let frameId = 0;
    let before = 0;
    let visible = true;
    function frame(now: number) {
      update(Math.min(now - before, 50));
      before = now;
      draw();
      frameId = requestAnimationFrame(frame);
    }
    function sync() {
      cancelAnimationFrame(frameId);
      if (still || !visible || document.hidden) return;
      before = performance.now();
      frameId = requestAnimationFrame(frame);
    }

    const local = (x: number, y: number) => {
      const box = canvas.getBoundingClientRect();
      return { x: x - box.left, y: y - box.top };
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "touch") pointer = local(e.clientX, e.clientY);
    };
    const onLeave = () => {
      pointer = null;
    };
    const onDown = (e: PointerEvent) => {
      const p = local(e.clientX, e.clientY);
      const from = nearest(p.x, p.y);
      DIRS.filter((d) => inside({ c: from.c + d.c, r: from.r + d.r })).forEach((d) => send(from, d, 6));
    };
    const onAttract = (e: Event) => {
      const at = (e as CustomEvent<{ x: number; y: number }>).detail;
      if (!at || !visible) return;
      const p = local(at.x, at.y);
      const goal = nearest(p.x, p.y);
      for (let i = 0; i < 4; i++) {
        const from = nearest(p.x + (Math.random() - 0.5) * 700, p.y + (Math.random() - 0.5) * 500);
        send(from, pick(DIRS), 0, goal);
      }
    };

    readColors();
    resize();
    const theme = new MutationObserver(() => {
      readColors();
      draw();
    });
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const size = new ResizeObserver(resize);
    size.observe(canvas);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    view.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    if (!still) {
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerleave", onLeave);
      host.addEventListener("pointerdown", onDown);
      window.addEventListener("ops:hero-attract", onAttract);
    }

    return () => {
      cancelAnimationFrame(frameId);
      theme.disconnect();
      size.disconnect();
      view.disconnect();
      document.removeEventListener("visibilitychange", sync);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onDown);
      window.removeEventListener("ops:hero-attract", onAttract);
    };
  }, [signalEvery]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 block h-full w-full", className)}
    />
  );
}
