"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import { useReducedSafe as useReducedMotion } from "../fx/use-reduced";
import { cn } from "./cn";
import { CountUp } from "../fx/count-up";

/* ==========================================================================
   Demo snapshots — small product mock-ups used inside sections.

   The snapshots that are on a page show their state
   instead of sitting frozen, each with ONE motion that has a job:
   - code   — the config types itself out when it arrives / when its tab opens;
   - phone  — notifications arrive one by one and the weekly count ticks;
   - report / uptime / metrics — rows arrive in order, numbers count up.
   Nothing loops. Every variant server-renders its final frame, so it reads
   correctly without JS and under prefers-reduced-motion.

   Visual rules:
   - ONE accent only (accent-tone). No green/blue/amber traffic-light dots.
   - Numbers use the serif display face (font-display font-normal), like StatBlock.
   - No cards-inside-cards: each panel is one bordered surface; inner content
     is rows separated by `border-b border-border-cell`, never nested boxes.
   ========================================================================== */

const EASE = [0.22, 1, 0.36, 1] as const;

/* ── Shared chrome ──────────────────────────────────────────────────────── */

function WindowDots() {
  return (
    <div className="flex gap-1.5">
      <span className="w-2.5 h-2.5 rounded-full bg-fg/10" />
      <span className="w-2.5 h-2.5 rounded-full bg-fg/10" />
      <span className="w-2.5 h-2.5 rounded-full bg-fg/10" />
    </div>
  );
}

function PanelLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[9px] tracking-[0.2em] uppercase text-fg-dim mb-4">
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Variant: terminal — full agent run, frozen at completion           */
/* ------------------------------------------------------------------ */

const terminalLines = [
  { text: "> Porta ügynök fut...", highlight: false },
  { text: "> Új érdeklődő: Kiss Anna (fotós)", highlight: false },
  { text: "> Minősítés: magas prioritás", highlight: true },
  { text: "> Utánkövető e-mail elküldve", highlight: false },
  { text: "> Telegram értesítés: új érdeklődő", highlight: false },
];

function TerminalDemo() {
  return (
    <div className="bg-surface border border-border rounded-md p-4 md:p-6 max-w-lg w-full min-h-[200px] overflow-hidden">
      <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-border">
        <span
          aria-hidden="true"
          className="w-1.5 h-1.5 rounded-full bg-accent-tone shrink-0"
        />
        <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-fg-dim">
          agent-terminal
        </span>
      </div>
      <div className="min-h-[140px] flex flex-col gap-2">
        {terminalLines.map((line, i) => (
          <div
            key={i}
            className={cn(
              "font-mono text-[11px] leading-relaxed",
              line.highlight ? "text-accent-tone" : "text-fg-dim",
            )}
          >
            {line.text}
            {line.highlight && (
              <span className="ml-2 text-accent-tone">&#10003;</span>
            )}
          </div>
        ))}
        <span className="font-mono text-[11px] text-fg-dim">&gt; _</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Variant: dashboard — live panel, frozen at a representative state  */
/* ------------------------------------------------------------------ */

function DashboardDemo() {
  const rows: { label: string; value: string }[] = [
    { label: "Aktív ügynökök", value: "4" },
    { label: "Mai érdeklődők", value: "7" },
    { label: "Válaszidő", value: "4 perc" },
  ];

  return (
    <div className="bg-surface border border-border rounded-md p-4 md:p-6 max-w-sm w-full min-h-[180px] overflow-hidden">
      <PanelLabel>Vezérlőpult</PanelLabel>

      <div className="border-t border-border-cell">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center gap-3 py-3 border-b border-border-cell"
          >
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-accent-tone shrink-0"
            />
            <span className="font-mono text-[11px] text-fg-dim">
              {row.label}
            </span>
            <span className="font-display font-normal text-[18px] text-fg ml-auto tabular-nums leading-none">
              {row.value}
            </span>
          </div>
        ))}
      </div>

      <div className="pt-4">
        <div className="flex justify-between mb-2">
          <span className="font-mono text-[11px] text-fg-dim">Feldolgozás</span>
          <span className="font-mono text-[11px] text-fg tabular-nums">
            100%
          </span>
        </div>
        <div className="h-1.5 w-full bg-fg/[0.06] rounded-full overflow-hidden">
          <div className="h-full w-full bg-accent-tone/40 rounded-full" />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Variant: workflow — three steps, completed pipeline (static)       */
/* ------------------------------------------------------------------ */

const workflowNodes = ["Érdeklődő", "AI-minősítés", "Értesítés"];

function WorkflowDemo() {
  return (
    <div className="bg-surface border border-border rounded-md p-4 md:p-6 max-w-lg w-full min-h-[80px] overflow-hidden">
      <PanelLabel>Folyamat</PanelLabel>
      <div className="flex items-center justify-between gap-0">
        {workflowNodes.map((node, i) => (
          <React.Fragment key={node}>
            <div className="relative flex items-center justify-center px-3 py-3 md:px-5 md:py-4 rounded-btn border border-border-strong bg-fg/[0.04] min-w-[64px] sm:min-w-[90px] md:min-w-[120px]">
              <span className="font-mono text-[10px] md:text-[11px] text-fg text-center">
                {node}
              </span>
            </div>
            {i < workflowNodes.length - 1 && (
              <div className="relative flex-1 h-px mx-1">
                <div className="absolute inset-0 bg-border-strong" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      <div className="mt-4 font-mono text-[10px] text-fg-dim text-center">
        Érdeklődő minősítve, értesítés elküldve.
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Variant: code — agent config, fully written out (static)           */
/* ------------------------------------------------------------------ */

export interface CodeLine {
  tokens: { text: string; cls: string }[];
}

const codeLines: CodeLine[] = [
  { tokens: [{ text: "{", cls: "text-fg-dim" }] },
  {
    tokens: [
      { text: '  "agent"', cls: "text-fg/80" },
      { text: ": ", cls: "text-fg-dim" },
      { text: '"Porta"', cls: "text-accent-tone" },
      { text: ",", cls: "text-fg-dim" },
    ],
  },
  {
    tokens: [
      { text: '  "nyelv"', cls: "text-fg/80" },
      { text: ": ", cls: "text-fg-dim" },
      { text: '"magyar"', cls: "text-accent-tone" },
      { text: ",", cls: "text-fg-dim" },
    ],
  },
  {
    tokens: [
      { text: '  "ertesites"', cls: "text-fg/80" },
      { text: ": ", cls: "text-fg-dim" },
      { text: '"telegram"', cls: "text-accent-tone" },
      { text: ",", cls: "text-fg-dim" },
    ],
  },
  {
    tokens: [
      { text: '  "follow_up"', cls: "text-fg/80" },
      { text: ": ", cls: "text-fg-dim" },
      { text: '"48h"', cls: "text-accent-tone" },
    ],
  },
  { tokens: [{ text: "}", cls: "text-fg-dim" }] },
];

const TYPE_CPS = 62; // characters per second

/**
 * The config writes itself: once when the panel scrolls into view, and again
 * whenever `active` flips to true (a tab opening). Untyped characters stay in
 * the layout at opacity 0, so nothing shifts while it types.
 */
function CodeDemo({
  lines = codeLines,
  fileName = "agent-config.json",
  active = true,
}: {
  lines?: readonly CodeLine[];
  fileName?: string;
  active?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const total = React.useMemo(
    () => lines.reduce((n, l) => n + l.tokens.reduce((k, t) => k + t.text.length, 0), 0),
    [lines],
  );
  // Server render / no JS / reduced motion: the whole config is there.
  const [count, setCount] = React.useState(total);
  const [typing, setTyping] = React.useState(false);
  const run = inView && active;

  React.useEffect(() => {
    if (reduce) {
      setCount(total);
      setTyping(false);
      return;
    }
    if (!run) {
      setCount(0);
      setTyping(false);
      return;
    }
    setCount(0);
    setTyping(true);
    let raf = 0;
    let done = 0;
    const t0 = performance.now();
    const frame = (now: number) => {
      const c = Math.min(total, Math.floor(((now - t0) / 1000) * TYPE_CPS));
      setCount(c);
      if (c < total) raf = requestAnimationFrame(frame);
      else done = window.setTimeout(() => setTyping(false), 1800);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(done);
    };
  }, [run, reduce, total]);

  let offset = 0;
  let caretPlaced = false;

  return (
    <div
      ref={ref}
      className="fx-spot bg-surface border border-border rounded-md p-4 md:p-6 w-full min-h-[220px] overflow-hidden"
    >
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border">
        <WindowDots />
        <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-fg-dim ml-2">
          {fileName}
        </span>
      </div>
      <pre className="font-mono text-[11px] leading-[1.8] min-h-[130px] text-fg-dim whitespace-pre">
        {lines.map((line, i) => (
          <div key={i}>
            {line.tokens.map((tok, j) => {
              const start = offset;
              offset += tok.text.length;
              const shown = Math.max(0, Math.min(tok.text.length, count - start));
              const here =
                typing && !caretPlaced && (count < offset || offset === total);
              if (here) caretPlaced = true;
              return (
                <React.Fragment key={j}>
                  <span className={tok.cls}>{tok.text.slice(0, shown)}</span>
                  {here ? <span aria-hidden="true" className="fx-caret" /> : null}
                  {shown < tok.text.length ? (
                    <span className="opacity-0">{tok.text.slice(shown)}</span>
                  ) : null}
                </React.Fragment>
              );
            })}
          </div>
        ))}
      </pre>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Variant: metrics — final result figures (static)                   */
/* ------------------------------------------------------------------ */

// Szerződéses vállalások, NEM mért ügyféleredmények.
// Összhangban a lib/copy.ts home.outcomes.stats blokkjával.
const metricsConfig: { value: string; caption: string; label: string }[] = [
  { value: "5 perc", caption: "Vállalás", label: "értesítés új érdeklődőről" },
  { value: "48 óra", caption: "Vállalás", label: "beköszöntetés" },
  { value: "99%", caption: "Vállalás", label: "rendelkezésre állás" },
  { value: "30 nap", caption: "Garancia", label: "pénzvisszafizetés" },
];

function MetricsDemo() {
  return (
    <div className="bg-surface border border-border rounded-md p-4 md:p-6 w-full max-w-2xl min-h-[100px] overflow-hidden">
      <PanelLabel>Vállalásaink</PanelLabel>
      <div className="overflow-hidden rounded-md border border-border-cell">
        <div className="-mb-px -mr-px grid grid-cols-2 md:grid-cols-4">
          {metricsConfig.map((m) => (
            <div
              key={m.label}
              className="flex flex-col items-center py-5 px-2 border-b border-r border-border-cell"
            >
              <div className="font-mono text-[8px] tracking-[0.18em] uppercase text-fg-dim mb-2">
                {m.caption}
              </div>
              <div className="font-display font-normal text-2xl md:text-3xl text-fg tabular-nums tracking-tight leading-none">
                <CountUp value={m.value} />
              </div>
              <div className="mt-2 font-mono text-[9px] tracking-[0.15em] uppercase text-fg-dim text-center">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Variant: phone — notification list snapshot (static)               */
/* ------------------------------------------------------------------ */

const phoneNotifications = [
  { title: "Új érdeklődő", name: "Kovács Péter", time: "most" },
  { title: "Utánkövetés", name: "Tóth Mari", time: "12 perce" },
  { title: "Számla", name: "Automatikus", time: "1 órája" },
];

/**
 * A phone, not a rectangle: the three sample notifications arrive one by one
 * (oldest first) while the phone is on screen, and the weekly count ticks
 * when the new enquiry lands. Plays once; the server render is the final frame.
 */
function PhoneDemo() {
  const reduce = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const n = phoneNotifications.length;
  const [arrived, setArrived] = React.useState(n);

  React.useEffect(() => {
    if (reduce) {
      setArrived(n);
      return;
    }
    if (!inView) {
      setArrived(0);
      return;
    }
    const timers = Array.from({ length: n }, (_, k) =>
      window.setTimeout(() => setArrived(k + 1), 500 + k * 950),
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [inView, reduce, n]);

  const all = arrived >= n;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="A mobilalkalmazás mintaképe: heti érdeklődők száma és három értesítés"
      className="fx-spot relative mx-auto w-full max-w-[272px] rounded-lg border border-border-strong bg-surface p-2 [--fx-r:260px]"
    >
      <div
        aria-hidden="true"
        className="relative flex min-h-[452px] flex-col overflow-hidden rounded-btn border border-border bg-page-bg px-5 pb-3 pt-3"
      >
        {/* Status bar */}
        <div className="relative flex items-center justify-between pb-4">
          <span className="font-mono text-[9px] text-fg-dim tabular-nums">14:32</span>
          <span className="absolute left-1/2 top-0 h-[18px] w-[72px] -translate-x-1/2 rounded-full bg-surface border border-border" />
          <span className="font-mono text-[9px] text-fg-dim">5G</span>
        </div>

        <div className="flex items-center justify-between pb-3 border-b border-border">
          <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-fg-dim">
            Orma Studio
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent-tone" />
        </div>

        <div className="flex items-center gap-3 py-4 border-b border-border-cell">
          <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-fg-dim">Heti érdeklődők</span>
          <span className="font-display font-normal text-[26px] text-fg ml-auto tabular-nums leading-none">
            <PhoneCount value={all ? 12 : 11} />
          </span>
        </div>

        <div className="flex flex-col">
          {phoneNotifications.map((notif, i) => {
            const here = i >= n - arrived;
            return (
              <motion.div
                key={i}
                initial={false}
                animate={here ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: reduce ? 0 : 0.6, ease: EASE }}
                className="flex items-center gap-3 py-3.5 border-b border-border-cell"
              >
                <span
                  className={cn(
                    "h-1.5 w-1.5 shrink-0 rounded-full",
                    i === 0 ? "bg-accent-tone" : "bg-fg-faint",
                  )}
                />
                <div className="min-w-0">
                  <div className="font-mono text-[8px] tracking-[0.15em] uppercase text-fg-dim mb-0.5">
                    {notif.title}
                  </div>
                  <div className="font-sans text-[12px] text-fg">{notif.name}</div>
                </div>
                <span className="ml-auto font-mono text-[8px] text-fg-dim">
                  {notif.time}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Message row — "irányítás egyetlen üzenettel" */}
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between rounded-full border border-border px-4 py-2.5">
            <span className="font-sans text-[11px] text-fg-dim">Üzenet az ügynököknek</span>
            <span className="font-mono text-[11px] text-accent-tone">&uarr;</span>
          </div>
          <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-fg-faint/60" />
        </div>
      </div>
    </div>
  );
}

/** The weekly count: the old value leaves upward, the new one arrives. */
function PhoneCount({ value }: { value: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      key={value}
      className="inline-block"
      initial={reduce ? false : { opacity: 0, y: "0.35em" }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      {value}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/*  Variant: uptime — SLA summary snapshot (static)                    */
/*                                                                      */
/*  A vállalások egy bordázott felülete: a kártyák alatti SLA-számokat  */
/*  egyetlen, valódi összesítőként mutatja. A számok                    */
/*  a vállalt szintet nevezik meg (99%, 24 óra), NEM mért telemetriát — */
/*  ezért nincs hamis aktivitás-görbe és nincs "működik" státuszlámpa.  */
/*  Összhangban a lib/copy.ts garancia.sla.items értékeivel.            */
/* ------------------------------------------------------------------ */

const uptimeRows: { label: string; value: string; unit: string }[] = [
  { label: "Rendelkezésre állás", value: "99%", unit: "havi vállalás" },
  { label: "Válaszidő", value: "24", unit: "órán belül" },
  { label: "Havi kimutatás", value: "havi", unit: "3. munkanapján" },
];

function UptimeDemo() {
  return (
    <div className="fx-spot bg-surface border border-border rounded-md p-4 md:p-6 max-w-lg w-full overflow-hidden">
      <div className="flex items-center justify-between mb-5 pb-3 border-b border-border">
        <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-fg-dim">
          Vállalt szintek
        </span>
        <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-fg-dim">
          SLA
        </span>
      </div>

      <div className="border-t border-border-cell">
        {uptimeRows.map((row) => (
          <div
            key={row.label}
            data-fx="up"
            className="flex items-baseline gap-3 py-4 border-b border-border-cell"
          >
            <span className="font-mono text-[11px] text-fg-dim shrink-0">
              {row.label}
            </span>
            <span className="ml-auto flex items-baseline gap-2">
              <span className="font-display font-normal text-[22px] text-fg tabular-nums leading-none">
                <CountUp value={row.value} />
              </span>
              <span className="font-mono text-[9px] tracking-[0.12em] uppercase text-fg-dim">
                {row.unit}
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Variant: boot — startup log, fully booted (static)                 */
/* ------------------------------------------------------------------ */

const bootLines = [
  "Rendszer inicializálása...",
  "Modulok betöltése — 7/7",
  "Ügynökök aktiválása...",
  "3 terület csatlakoztatva",
  "Orma Studio — készen áll.",
];

function BootDemo() {
  return (
    <div className="bg-surface border border-border rounded-md p-4 md:p-6 max-w-lg w-full min-h-[200px] overflow-hidden">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border">
        <WindowDots />
        <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-fg-dim ml-2">
          system-boot
        </span>
      </div>
      <div className="flex flex-col gap-2">
        {bootLines.map((line, i) => (
          <div
            key={i}
            className="flex items-center gap-3 font-mono text-[11px] leading-relaxed"
          >
            <span className="text-accent-tone shrink-0">&#10003;</span>
            <span
              className={
                i === bootLines.length - 1 ? "text-fg" : "text-fg-dim"
              }
            >
              {line}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Variant: report — monthly PDF report snapshot (static)             */
/* ------------------------------------------------------------------ */

// A "Havi kimutatás" modulhoz illő pillanatkép: egy havi PDF-riport
// bordázott felülete — a kimutatás SZERKEZETÉT mutatja, nem konkrét
// eredményeket. A sorok az összesítések TÍPUSÁT nevezik meg
// (számláló / havi összesítés), nem fiktív összegeket.
// Egyetlen felület, sorok border-cell elválasztóval, nincs nested box.
const reportRows: { label: string; value: string; accent?: boolean }[] = [
  { label: "Új érdeklődők", value: "számláló" },
  { label: "Beköszöntetett ügyfelek", value: "számláló" },
  { label: "Kiállított számlák", value: "összesítés" },
  { label: "Bevétel", value: "havi összeg" },
  { label: "Rendszer állapota", value: "Stabil", accent: true },
];

function ReportDemo() {
  return (
    <div className="fx-spot bg-surface border border-border rounded-md p-4 md:p-6 max-w-lg w-full min-h-[200px] overflow-hidden">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-border">
        <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-fg-dim">
          havi-kimutatas.pdf
        </span>
        <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-fg-dim">
          Minta
        </span>
      </div>

      <div className="border-t border-border-cell">
        {reportRows.map((row) => (
          <div
            key={row.label}
            data-fx="up"
            className="flex items-center gap-3 py-3 border-b border-border-cell"
          >
            <span className="font-mono text-[11px] text-fg-dim">
              {row.label}
            </span>
            <span
              className={cn(
                "ml-auto leading-none",
                row.accent
                  ? "font-mono text-[12px] text-accent-tone"
                  : "font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim",
              )}
            >
              {row.value}
              {row.accent && (
                <span className="ml-2 text-accent-tone">&#10003;</span>
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main AnimatedDemo component                                        */
/* ------------------------------------------------------------------ */

export type AnimatedDemoVariant =
  | "terminal"
  | "dashboard"
  | "workflow"
  | "code"
  | "metrics"
  | "phone"
  | "uptime"
  | "boot"
  | "report";

export interface AnimatedDemoProps {
  variant: AnimatedDemoVariant;
  className?: string;
  /** `code` variant only: the lines to type (defaults to the Porta sample). */
  code?: readonly CodeLine[];
  /** `code` variant only: file name in the window chrome. */
  fileName?: string;
  /** `code` variant only: typing (re)starts whenever this turns true. */
  active?: boolean;
}

export function AnimatedDemo({ variant, className, code, fileName, active }: AnimatedDemoProps) {
  return (
    <div className={cn("flex", className)}>
      {variant === "terminal" && <TerminalDemo />}
      {variant === "dashboard" && <DashboardDemo />}
      {variant === "workflow" && <WorkflowDemo />}
      {variant === "code" && <CodeDemo lines={code} fileName={fileName} active={active} />}
      {variant === "metrics" && <MetricsDemo />}
      {variant === "phone" && <PhoneDemo />}
      {variant === "uptime" && <UptimeDemo />}
      {variant === "boot" && <BootDemo />}
      {variant === "report" && <ReportDemo />}
    </div>
  );
}
