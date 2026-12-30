"use client";

import * as React from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useReducedSafe as useReducedMotion } from "../fx/use-reduced";
import { ArrowUp, Check, RotateCcw } from "lucide-react";
import { cn } from "../ui/cn";
import { SectionHeader } from "../ui/section-header";
import { RevealUp } from "../motion/reveal-up";
import { Button } from "../ui/button";
import { LiveDemo } from "./live-demo";
import { DEMO_COOKIE } from "../../lib/demo";

export interface ProductPreviewProps {
  eyebrow: string;
  title: string;
  titleMuted: string;
  intro: string;
  callouts: readonly { title: string; text: string }[];
  cta: { label: string; href: string };
  ctaNote?: string;
  className?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/** Which callout (by index) explains which region of the mock-up. */
type RegionId = 0 | 1 | 2; // 0 = approval card · 1 = live log · 2 = weekly numbers

/**
 * Homepage "what you actually get" section. The framed dashboard is a working
 * miniature, not a picture: the approval card really approves (the item leaves
 * the queue, the log gains a line, the counters tick, the next item arrives),
 * the log receives sample lines while the section is on screen, and each
 * callout below lights the region of the mock-up it talks about (and back).
 * Everything in the frame is sample data and is labelled as such.
 */
export function ProductPreview({ eyebrow, title, titleMuted, intro, callouts, cta, ctaNote, className }: ProductPreviewProps) {
  const reduce = useReducedMotion();
  // Highlight source: a hovered/focused callout dims the rest of the mock-up;
  // hovering a region inside the mock-up only lights its callout (so the
  // mock-up stays comfortable to use).
  const [fromCallout, setFromCallout] = React.useState<RegionId | null>(null);
  const [fromRegion, setFromRegion] = React.useState<RegionId | null>(null);
  const [pinned, setPinned] = React.useState<RegionId | null>(null);
  const regionRefs = React.useRef<Array<HTMLDivElement | null>>([]);

  const focusRegion = fromCallout ?? pinned;
  const hotCallout = fromCallout ?? fromRegion ?? pinned;

  const showRegion = (i: RegionId) => {
    setPinned((p) => (p === i ? null : i));
    const el = regionRefs.current[i];
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top < 88 || r.bottom > window.innerHeight - 24) {
      el.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
    }
  };

  return (
    <section className={cn("relative py-24 md:py-32 border-t border-border overflow-hidden", className)}>
      <div className="mx-auto max-w-6xl px-6">
        <RevealUp className="mb-14 md:mb-16">
          <SectionHeader
            eyebrow={eyebrow}
            title={
              <>
                {title} <span className="text-fg-dim">{titleMuted}</span>
              </>
            }
            description={intro}
            align="left"
          />
        </RevealUp>

        <RevealUp>
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-10 -top-16 h-72 rounded-full"
              style={{
                background: "radial-gradient(ellipse at center, var(--color-accent-tone) 0%, transparent 65%)",
                opacity: 0.08,
              }}
            />
            {/* From lg up this is the real demo dashboard, embedded and usable
                on click; below that (and for signed-in visitors) the working
                miniature stands in. */}
            <LiveDemo
              fallback={
                <Frame
                  focusRegion={focusRegion}
                  // Reaching into the mock-up (hover or tap) releases a pinned
                  // highlight, so nothing stays dimmed while it is being used.
                  onRegionHover={(r) => {
                    setFromRegion(r);
                    if (r !== null) setPinned(null);
                  }}
                  onUse={() => setPinned(null)}
                  regionRefs={regionRefs}
                />
              }
            />
          </div>
        </RevealUp>

        <div className="mt-14 grid gap-px overflow-hidden rounded-md bg-border-cell border border-border-cell md:grid-cols-3">
          {callouts.map((c, i) => {
            const region = (i < 3 ? i : null) as RegionId | null;
            const hot = region !== null && hotCallout === region;
            return (
              <RevealUp key={c.title} delay={i * 80} className="bg-page-bg">
                <div
                  className="pp-callout fx-spot group flex h-full flex-col p-7 md:p-8"
                  data-hot={hot ? "" : undefined}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "touch" && region !== null) setFromCallout(region);
                  }}
                  onPointerLeave={() => setFromCallout(null)}
                  onFocus={() => region !== null && setFromCallout(region)}
                  onBlur={() => setFromCallout(null)}
                >
                  <span aria-hidden="true" className="pp-callout-rule" />
                  <div className="pp-callout-num font-mono text-[12px] font-bold tracking-[0.18em] uppercase mb-4">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="type-h3 text-fg mb-2">{c.title}</h3>
                  <p className="text-base text-fg-muted leading-relaxed">{c.text}</p>
                  {region !== null ? (
                    <button
                      type="button"
                      aria-pressed={pinned === region}
                      onClick={() => showRegion(region)}
                      className="pp-callout-btn mt-auto pt-5 hidden min-h-11 items-center gap-2 self-start rounded-sm font-mono text-[10px] font-bold uppercase tracking-[0.18em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tone focus-visible:ring-offset-4 focus-visible:ring-offset-page-bg"
                    >
                      Mutasd a vezérlőpulton
                      <ArrowUp aria-hidden="true" className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5" />
                    </button>
                  ) : null}
                </div>
              </RevealUp>
            );
          })}
        </div>

        <RevealUp className="mt-12 flex flex-col sm:flex-row sm:items-center gap-4">
          <Button asChild variant="primary" size="lg">
            <a href={cta.href}>{cta.label} &rarr;</a>
          </Button>
          {ctaNote ? <span className="text-sm text-fg-dim">{ctaNote}</span> : null}
        </RevealUp>
      </div>
    </section>
  );
}

/* ── Sample data ─────────────────────────────────────────────────────────────
   Mintaadat: the names are the sample names already used across the site's
   mock-ups. Nothing here is a client, a result or a measured number. */

type StatKey = "leads" | "onboarding" | "billing";

interface QueueItem {
  id: string;
  agent: string;
  title: string;
  /** First draft and the rewritten one ("Átíratom"). */
  drafts: readonly [string, string];
  /** Log line when the item is approved. */
  done: string;
  /** Which weekly number moves when the item goes out. */
  stat?: { key: StatKey; delta: number };
}

const QUEUE: readonly QueueItem[] = [
  {
    id: "reka",
    agent: "Utánkövető",
    title: "Válasz Szabó Rékának",
    drafts: [
      "„Köszönöm a megkeresést! A céges portréfotózásra jövő héten kedden és csütörtökön van szabad időpontom…”",
      "„Kedves Réka! Örülök, hogy írtál. A céges portréfotózásra kedden délelőtt vagy csütörtökön délután tudlak fogadni…”",
    ],
    done: "Válasz elküldve Szabó Rékának",
  },
  {
    id: "anna",
    agent: "Beköszöntő ügynök",
    title: "Szerződés Kiss Annának",
    drafts: [
      "A szerződés tervezete és az adatbekérő elkészült. Jóváhagyás után Kiss Anna e-mailben kapja meg, aláírásra készen…",
      "A szerződés tervezete átírva, a fizetési ütemezés külön pontba került. Jóváhagyás után indul Kiss Annának…",
    ],
    done: "Szerződés kiküldve Kiss Annának",
    stat: { key: "onboarding", delta: 1 },
  },
  {
    id: "peter",
    agent: "Számla-előkészítő",
    title: "Számla Kovács Péternek",
    drafts: [
      "A kifizetett munka alapján elkészült a számla tervezete. Jóváhagyás után a Számlázz.hu állítja ki Kovács Péternek…",
      "A számla tervezete átírva, a tétel megnevezése pontosabb lett. Jóváhagyás után a Számlázz.hu állítja ki…",
    ],
    done: "Számla kiállítva Kovács Péternek",
    stat: { key: "billing", delta: -1 },
  },
  {
    id: "mari",
    agent: "Utánkövető",
    title: "Válasz Tóth Marinak",
    drafts: [
      "„Szia Mari! Múlt héten a csomagokról beszéltünk. Küldök két időpontot egy rövid egyeztetésre, ha még aktuális…”",
      "„Szia Mari! Röviden jelentkezem a múlt heti beszélgetésünk után. Ha még aktuális, két időpontot ajánlok…”",
    ],
    done: "Válasz elküldve Tóth Marinak",
  },
];

interface LogLine {
  id: number;
  time: string;
  agent: string;
  text: string;
  /** seed = part of the opening picture · auto = sample feed · user = caused by the visitor */
  kind: "seed" | "auto" | "user";
}

const SEED_LOG: readonly LogLine[] = [
  { id: -1, time: "08:15", agent: "Utánkövető", text: "Válaszjavaslat előkészítve", kind: "seed" },
  { id: -2, time: "08:14", agent: "Előszűrő", text: "Magas szándék, 3 hétre tervez", kind: "seed" },
  { id: -3, time: "08:14", agent: "Porta", text: "Új érdeklődő a weboldalról", kind: "seed" },
  { id: -4, time: "07:00", agent: "Havi kimutatás", text: "Heti összesítő elküldve", kind: "seed" },
];

/** Sample lines the log receives while the section is on screen (one pass). */
const FEED: readonly { agent: string; text: string; stat?: StatKey }[] = [
  { agent: "Porta", text: "Új érdeklődő a weboldalról", stat: "leads" },
  { agent: "Előszűrő", text: "Rangsorolva, közepes szándék" },
  { agent: "Üzenet-asszisztens", text: "Válaszjavaslat készül" },
  { agent: "Bevétel-követő", text: "Befizetés rögzítve" },
  { agent: "Porta", text: "Új érdeklődő Instagramról", stat: "leads" },
  { agent: "Előszűrő", text: "Magas szándék, értesítés elküldve" },
];

/** The mock-up runs on its own morning clock, starting at 08:20. */
const CLOCK_START = 8 * 60 + 20;
const fmt = (min: number) =>
  `${String(Math.floor(min / 60) % 24).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;

interface DemoState {
  /** Index into QUEUE of the item on the card; QUEUE.length = queue is empty. */
  pos: number;
  /** Which draft of the current item is shown. */
  draft: 0 | 1;
  rewriting: boolean;
  log: readonly LogLine[];
  /** Bumps on every new log line (drives the slide-in). */
  seq: number;
  clock: number;
  stats: Record<StatKey, number>;
  feed: number;
  /** How the card content should leave. */
  exit: "approve" | "swap";
  /** Screen-reader announcement of the last visitor action. */
  said: string;
}

const INITIAL: DemoState = {
  pos: 0,
  draft: 0,
  rewriting: false,
  log: SEED_LOG,
  seq: 0,
  clock: CLOCK_START,
  stats: { leads: 14, onboarding: 2, billing: 3 },
  feed: 0,
  exit: "approve",
  said: "",
};

type DemoAction =
  | { type: "approve" }
  | { type: "rewrite" }
  | { type: "rewritten" }
  | { type: "feed" }
  | { type: "reset" };

function push(s: DemoState, agent: string, text: string, kind: LogLine["kind"]): Pick<DemoState, "log" | "seq" | "clock"> {
  const clock = s.clock + 1;
  const seq = s.seq + 1;
  return {
    clock,
    seq,
    log: [{ id: seq, time: fmt(clock), agent, text, kind }, ...s.log].slice(0, 5),
  };
}

function reducer(s: DemoState, a: DemoAction): DemoState {
  const item = QUEUE[s.pos];
  switch (a.type) {
    case "approve": {
      if (!item || s.rewriting) return s;
      const stats = item.stat
        ? { ...s.stats, [item.stat.key]: Math.max(0, s.stats[item.stat.key] + item.stat.delta) }
        : s.stats;
      return {
        ...s,
        ...push(s, item.agent, item.done, "user"),
        stats,
        pos: s.pos + 1,
        draft: 0,
        exit: "approve",
        said: `Jóváhagyva. ${item.done}.`,
      };
    }
    case "rewrite": {
      if (!item || s.rewriting) return s;
      return {
        ...s,
        ...push(s, item.agent, "Visszaküldve átírásra", "user"),
        rewriting: true,
        exit: "swap",
        said: "Visszaküldve átírásra.",
      };
    }
    case "rewritten": {
      if (!item || !s.rewriting) return s;
      return {
        ...s,
        ...push(s, item.agent, "Új változat előkészítve", "auto"),
        rewriting: false,
        draft: s.draft === 0 ? 1 : 0,
        exit: "swap",
        said: "Az új változat elkészült.",
      };
    }
    case "feed": {
      const f = FEED[s.feed];
      if (!f) return s;
      const stats = f.stat ? { ...s.stats, [f.stat]: s.stats[f.stat] + 1 } : s.stats;
      return { ...s, ...push(s, f.agent, f.text, "auto"), stats, feed: s.feed + 1 };
    }
    case "reset":
      return { ...INITIAL, said: "A minta újraindult." };
  }
}

/* ── Small pieces ─────────────────────────────────────────────────────────── */

/** A value that ticks over: the old one leaves upward, the new one arrives. */
function Tick({ value, className }: { value: string; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className={cn("inline-flex", className)}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={value}
          className="inline-block"
          initial={reduce ? false : { y: "0.35em", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? undefined : { y: "-0.35em", opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Region({
  index,
  focusRegion,
  onHover,
  regionRefs,
  className,
  children,
}: {
  index: RegionId;
  focusRegion: RegionId | null;
  onHover: (r: RegionId | null) => void;
  regionRefs: React.RefObject<Array<HTMLDivElement | null>>;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      ref={(el) => {
        regionRefs.current[index] = el;
      }}
      className={cn("pp-region", className)}
      data-hot={focusRegion === index ? "" : undefined}
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") onHover(index);
      }}
      onPointerLeave={() => onHover(null)}
    >
      <span aria-hidden="true" className="pp-tag font-mono">
        {String(index + 1).padStart(2, "0")}
      </span>
      {children}
    </div>
  );
}

/* ── Framed, working dashboard ────────────────────────────────────────────── */

const LOG_ROW = 52; // px — fixed so a new line can slide in by exactly one row

/** Approved items leave to the right (sent out); a rewrite swaps in place. */
const CARD_VARIANTS = {
  from: { opacity: 0, x: -18, y: 0 },
  in: { opacity: 1, x: 0, y: 0, transition: { duration: 0.45, ease: EASE } },
  out: (kind: DemoState["exit"]) =>
    kind === "approve"
      ? { opacity: 0, x: 44, transition: { duration: 0.26, ease: EASE } }
      : { opacity: 0, y: -8, transition: { duration: 0.2, ease: EASE } },
};

function Frame({
  focusRegion,
  onRegionHover,
  onUse,
  regionRefs,
}: {
  focusRegion: RegionId | null;
  onRegionHover: (r: RegionId | null) => void;
  /** The visitor reaches into the mock-up (pointer down anywhere inside). */
  onUse: () => void;
  regionRefs: React.RefObject<Array<HTMLDivElement | null>>;
}) {
  const reduce = useReducedMotion();
  const [s, dispatch] = React.useReducer(reducer, INITIAL);
  const frameRef = React.useRef<HTMLDivElement>(null);
  const inView = useInView(frameRef, { amount: 0.35 });

  const item = QUEUE[s.pos];
  const remaining = QUEUE.length - s.pos;
  const feeding = inView && !reduce && s.feed < FEED.length;

  // Sample feed: one new line every few seconds while the frame is on screen.
  React.useEffect(() => {
    if (!feeding) return;
    const t = window.setTimeout(() => dispatch({ type: "feed" }), 4800);
    return () => window.clearTimeout(t);
  }, [feeding, s.seq]);

  // "Átíratom": the agent takes a moment, then the new draft arrives.
  React.useEffect(() => {
    if (!s.rewriting) return;
    const t = window.setTimeout(() => dispatch({ type: "rewritten" }), reduce ? 300 : 1500);
    return () => window.clearTimeout(t);
  }, [s.rewriting, reduce]);

  const stats: readonly [string, string][] = [
    ["Új érdeklődő", String(s.stats.leads)],
    ["Első válasz", "3 perc"],
    ["Beköszöntetés", String(s.stats.onboarding)],
    ["Számlázásra kész", `${s.stats.billing} tétel`],
  ];

  const cardKey = !item ? "empty" : s.rewriting ? `${item.id}-rewriting` : `${item.id}-${s.draft}`;
  const cardLabel = !item ? "Jóváhagyási sor" : s.rewriting ? `${item.agent} · átírja` : `${item.agent} · jóváhagyásra vár`;

  return (
    <div
      ref={frameRef}
      role="group"
      aria-label="A vezérlőpult működő mintája mintaadatokkal: jóváhagyásra váró tétel, heti mutatók és az ügynökök naplója"
      className="pp-frame relative rounded-lg border border-border-strong bg-surface overflow-hidden shadow-[0_40px_120px_-40px_oklch(0_0_0/0.6)]"
      data-focus={focusRegion !== null ? "" : undefined}
      onPointerDownCapture={onUse}
    >
      {/* Window chrome */}
      <div className="flex items-center gap-3 h-10 px-4 border-b border-border bg-page-bg/60">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-fg-faint/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-fg-faint/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-fg-faint/30" />
        </div>
        <div
          aria-hidden="true"
          className="mx-auto hidden sm:block rounded-sm border border-border px-3 py-0.5 font-mono text-[10px] tracking-[0.12em] text-fg-dim"
        >
          orma.example/dashboard
        </div>
        <span className="ml-auto sm:ml-0 font-mono text-[9px] font-bold tracking-[0.18em] uppercase text-fg-dim">
          Mintaadat
        </span>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-[200px_minmax(0,1fr)]">
        {/* Sidebar — in the miniature every item opens that page of the real
            demo dashboard (the demo cookie is set on the way). */}
        <nav
          aria-label="A demó vezérlőpult oldalai"
          className="hidden md:flex flex-col gap-1 border-r border-border p-4 bg-page-bg/40"
        >
          <div className="font-display text-lg text-fg mb-5" aria-hidden="true">
            Orma Studio
          </div>
          {(
            [
              ["Áttekintés", "/dashboard"],
              ["Ügynökök", "/dashboard/ugynokok"],
              ["Profilok", "/dashboard/profilok"],
              ["Kapcsolt fiókok", "/dashboard/fiokok"],
              ["Számlázás", "/dashboard/szamlazes"],
            ] as const
          ).map(([l, href], i) => (
            <a
              key={l}
              href={href}
              onClick={() => {
                document.cookie = `${DEMO_COOKIE}=1; path=/; max-age=86400; samesite=lax`;
              }}
              className={cn(
                "flex items-center justify-between rounded-btn px-2.5 py-2 text-[13px] border-l-2 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tone",
                i === 0
                  ? "border-accent-tone text-fg bg-surface"
                  : "border-transparent text-fg-dim hover:text-fg hover:bg-surface hover:border-border-hover",
              )}
            >
              {l}
              {i === 0 && remaining > 0 ? (
                <Tick value={String(remaining)} className="font-mono text-[10px] text-accent-tone" />
              ) : null}
            </a>
          ))}
        </nav>

        {/* Main */}
        <div className="min-w-0 p-5 sm:p-7 md:p-8">
          <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-fg-faint">
            Csütörtök, <Tick value={fmt(s.clock)} />
          </div>
          <div className="mt-2 font-display text-[1.9rem] sm:text-[2.4rem] leading-none text-fg">
            Jó reggelt, <span className="text-accent-tone">Réka</span>
          </div>

          <Region index={2} focusRegion={focusRegion} onHover={onRegionHover} regionRefs={regionRefs} className="mt-6">
            <div className="pp-box grid grid-cols-2 lg:grid-cols-4 gap-px bg-border-cell border border-border rounded-md overflow-hidden">
              {stats.map(([l, v]) => (
                <div key={l} className="bg-surface p-4">
                  <div className="font-mono text-[9px] tracking-[0.16em] uppercase text-fg-dim">{l}</div>
                  <div className="mt-3 font-display text-2xl text-fg leading-none tabular-nums">
                    <Tick value={v} />
                  </div>
                </div>
              ))}
            </div>
          </Region>

          <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            {/* Approval card */}
            <Region index={0} focusRegion={focusRegion} onHover={onRegionHover} regionRefs={regionRefs}>
              <div className="pp-box flex h-full min-h-[268px] flex-col rounded-md border border-border-strong bg-page-bg/50 p-5 overflow-hidden">
                <div className="flex items-start justify-between gap-3">
                  {/* May wrap to two lines on a phone; the card's min-height absorbs it. */}
                  <Tick
                    value={cardLabel}
                    className="min-w-0 flex-1 font-mono text-[10px] leading-[1.6] tracking-[0.18em] uppercase text-accent-tone"
                  />
                  <span className="shrink-0 font-mono text-[10px] leading-[1.6] tracking-[0.16em] uppercase text-fg-dim">
                    Sorban <Tick value={String(remaining)} className="text-fg tabular-nums" />
                  </span>
                </div>

                <div className="relative mt-2 flex flex-1">
                  <AnimatePresence mode="wait" initial={false} custom={s.exit}>
                    <motion.div
                      key={cardKey}
                      custom={s.exit}
                      className="flex flex-1 flex-col"
                      variants={CARD_VARIANTS}
                      initial={reduce ? false : "from"}
                      animate="in"
                      exit={reduce ? undefined : "out"}
                    >
                      {!item ? (
                        <div className="flex flex-1 flex-col items-start justify-center">
                          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--fx-accent-line)] text-accent-tone">
                            <Check aria-hidden="true" className="h-4 w-4" />
                          </span>
                          <div className="mt-4 font-display text-xl text-fg">Nincs jóváhagyásra váró tétel</div>
                          <p className="mt-2 text-[13px] text-fg-muted leading-relaxed">
                            Minden kiment, amit jóváhagytál. A napló megőrzi, mi történt.
                          </p>
                        </div>
                      ) : (
                        <>
                          <div className="font-display text-xl text-fg">{item.title}</div>
                          {s.rewriting ? (
                            <p className="mt-2 text-[13px] text-fg-dim leading-relaxed">
                              <span className="fx-caret">Az ügynök átírja a javaslatot</span>
                            </p>
                          ) : (
                            <p className="mt-2 text-[13px] text-fg-muted leading-relaxed">{item.drafts[s.draft]}</p>
                          )}
                        </>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item ? (
                    <>
                      <button
                        type="button"
                        disabled={s.rewriting}
                        onClick={() => dispatch({ type: "approve" })}
                        className="pp-btn pp-btn-primary inline-flex h-9 pointer-coarse:h-11 items-center gap-2 px-3.5 rounded-btn bg-accent text-accent-fg font-mono text-[9px] font-bold uppercase tracking-[0.16em]"
                      >
                        <Check aria-hidden="true" className="h-3 w-3" />
                        Jóváhagyom
                      </button>
                      <button
                        type="button"
                        disabled={s.rewriting}
                        onClick={() => dispatch({ type: "rewrite" })}
                        className="pp-btn pp-btn-ghost inline-flex h-9 pointer-coarse:h-11 items-center px-3.5 rounded-btn border border-border-strong text-fg-muted font-mono text-[9px] font-bold uppercase tracking-[0.16em]"
                      >
                        Átíratom
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => dispatch({ type: "reset" })}
                      className="pp-btn pp-btn-ghost inline-flex h-9 pointer-coarse:h-11 items-center gap-2 px-3.5 rounded-btn border border-border-strong text-fg-muted font-mono text-[9px] font-bold uppercase tracking-[0.16em]"
                    >
                      <RotateCcw aria-hidden="true" className="h-3 w-3" />
                      Minta újraindítása
                    </button>
                  )}
                </div>
              </div>
            </Region>

            {/* Live log */}
            <Region index={1} focusRegion={focusRegion} onHover={onRegionHover} regionRefs={regionRefs}>
              <div className="pp-box h-full rounded-md border border-border bg-page-bg/30 px-5 pt-3 pb-2">
                <div className="flex h-7 items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-fg-dim">Élő napló</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-1.5 w-1.5 rounded-full bg-accent-tone text-accent-tone",
                      feeding ? "fx-live" : "",
                    )}
                  />
                </div>
                <div className="-mx-2 overflow-hidden px-2" style={{ height: LOG_ROW * 4 - 1 }}>
                  <motion.div
                    key={s.seq}
                    initial={reduce || s.seq === 0 ? false : { y: -LOG_ROW }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.55, ease: EASE }}
                  >
                    {s.log.map((l, i) => (
                      <div
                        key={l.id}
                        className="relative flex items-center gap-3 border-b border-border-cell"
                        style={{ height: LOG_ROW }}
                      >
                        {i === 0 && s.seq > 0 ? <span aria-hidden="true" className="pp-log-flash" /> : null}
                        <span
                          aria-hidden="true"
                          className={cn(
                            "relative h-1.5 w-1.5 shrink-0 rounded-full",
                            i === 0 ? "bg-accent-tone" : "bg-fg-faint",
                          )}
                        />
                        <div className="relative min-w-0">
                          <div className="font-mono text-[9px] tracking-[0.14em] uppercase text-fg-dim truncate">
                            {l.time} · {l.agent}
                          </div>
                          <div className={cn("text-[13px] truncate", l.kind === "user" ? "text-fg" : "text-fg-muted")}>
                            {l.text}
                          </div>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                </div>
              </div>
            </Region>
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {s.said}
          </p>
        </div>
      </div>
    </div>
  );
}
