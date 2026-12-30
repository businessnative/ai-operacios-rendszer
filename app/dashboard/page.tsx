"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowRight, Pause, Pencil, Play, Plus, RotateCcw } from "lucide-react";
import { CountUp } from "../../components/fx/count-up";
import { ACTIVITY_POOL, AGENTS, type Approval } from "../../components/dashboard/data";
import { agentLive, useDashboard } from "../../components/dashboard/store";
import { useToast } from "../../components/dashboard/toast";
import {
  BTN_PRIMARY,
  BTN_PRIMARY_SM,
  BTN_SECONDARY,
  BTN_SECONDARY_SM,
  DrawnCheck,
  EASE,
  EmptyState,
  LABEL_MONO,
  Ready,
  SampleTag,
  SectionHead,
  SkeletonCells,
  SkeletonRows,
  StatusDot,
  Ticker,
} from "../../components/dashboard/ui";

/* ---- Demo data (only rendered in demo mode) ---- */

const KPIS = [
  { id: "leads", label: "Új érdeklődő", value: "14", delta: "ezen a héten", series: [3, 5, 4, 7, 6, 9, 14] },
  { id: "reply", label: "Átlagos első válasz", value: "3 perc", delta: "vállalás: 5 perc", series: [6, 5, 5, 4, 4, 3, 3] },
  { id: "onboard", label: "Beköszöntetés", value: "2", delta: "folyamatban", series: [1, 1, 2, 1, 3, 2, 2] },
  { id: "invoice", label: "Számlázásra kész", value: "184 500 Ft", delta: "3 tétel", series: [2, 4, 3, 5, 4, 6, 7] },
];

const WAITING_LEAD = [
  "Most nincs döntenivalód, minden magától halad.",
  "Egy dolog vár a jóváhagyásodra, minden más magától halad.",
  "Két dolog vár a jóváhagyásodra, minden más magától halad.",
  "Három dolog vár a jóváhagyásodra, minden más magától halad.",
];

const VISIBLE_LOG = 6;

/* ---- Page ---- */

export default function DashboardPage() {
  const store = useDashboard();
  const { user, demo, ready, approvals } = store;
  // Date + greeting resolve on the client only — the page is prerendered, so a
  // render-time Date would freeze the build day and cause a hydration mismatch.
  const [today, setToday] = useState("Munkaterület");
  const [greeting, setGreeting] = useState("Üdv");
  useEffect(() => {
    const now = new Date();
    setToday(new Intl.DateTimeFormat("hu-HU", { month: "long", day: "numeric", weekday: "long" }).format(now));
    const h = now.getHours();
    setGreeting(h < 10 ? "Jó reggelt" : h < 18 ? "Szép napot" : "Jó estét");
  }, []);

  const activeAgents = AGENTS.length - store.paused.length;

  return (
    <div className="space-y-14">
      {/* Header */}
      <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <div className={`${LABEL_MONO} mb-4`}>{today}</div>
          <h1 className="type-h1 mb-4 text-fg" data-fx="blur">
            {greeting}
            {user ? (
              <>
                , <span className="text-accent-tone">{user.firstName}</span>
              </>
            ) : null}
          </h1>
          <p className="type-body max-w-xl text-fg-muted" data-fx="up" data-fx-delay="120">
            {demo
              ? `Az ügynökök az éjjel is dolgoztak. ${WAITING_LEAD[Math.min(approvals.length, 3)]}`
              : "Itt látod majd, mit végeztek az ügynökök, és mi vár a jóváhagyásodra. Kezdd a beállítással."}
          </p>
        </div>
        <div className="flex flex-wrap gap-3" data-fx="fade" data-fx-delay="220">
          <Link href="/dashboard/ugynokok" className={BTN_PRIMARY}>
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Új ügynök
          </Link>
          <Link href="/dashboard/profilok" className={BTN_SECONDARY}>
            Profil
          </Link>
        </div>
      </header>

      {/* KPI row */}
      <section aria-label="Heti mutatók">
        <Ready fallback={<SkeletonCells cells={4} />}>
          <div
            data-fx="up"
            className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border-cell lg:grid-cols-4"
          >
            {KPIS.map((k, i) => {
              const handedOver = k.id === "invoice" && !approvals.some((a) => a.id === "a3");
              return (
                <div key={k.id} className="group fx-spot flex min-h-[150px] flex-col gap-4 bg-surface p-5 md:p-6">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-fg-dim">{k.label}</div>
                  <div className="mt-auto flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <div className="whitespace-nowrap font-display text-[1.6rem] leading-none text-fg tabular-nums md:text-[1.85rem]">
                        {demo ? <CountUp value={k.value} duration={1300 + i * 150} /> : "—"}
                      </div>
                      <div className="mt-2 text-[12px] text-fg-dim">
                        {demo ? (
                          <Ticker value={handedOver ? "átadva a Számlázz.hu-nak" : k.delta} />
                        ) : (
                          "még nincs adat"
                        )}
                      </div>
                    </div>
                    {demo ? <Sparkline values={k.series} /> : null}
                  </div>
                </div>
              );
            })}
          </div>
        </Ready>
      </section>

      <Ready
        fallback={
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
            <SkeletonRows rows={3} />
            <SkeletonRows rows={4} />
          </div>
        }
      >
        {demo ? (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
            <ApprovalQueue />
            <motion.div layout="position" transition={{ duration: 0.4, ease: EASE }}>
              <ActivityFeed />
            </motion.div>
          </div>
        ) : (
          <SetupChecklist />
        )}
      </Ready>

      {/* Agent status */}
      <motion.section layout="position" transition={{ duration: 0.4, ease: EASE }}>
        <SectionHead
          title="Ügynökök"
          meta={
            demo && ready ? (
              <>
                <Ticker value={activeAgents} /> aktív
              </>
            ) : (
              "beüzemelés után"
            )
          }
          href="/dashboard/ugynokok"
        />
        <Ready fallback={<SkeletonRows rows={4} />}>
          {demo ? (
            <div data-fx="up" className="divide-y divide-border-cell overflow-hidden rounded-md border border-border">
              {AGENTS.map((a) => {
                const live = agentLive(a, store);
                return (
                  <Link
                    key={a.id}
                    href="/dashboard/ugynokok"
                    className="group fx-spot dash-row flex items-center gap-4 bg-surface px-5 py-4 md:px-6"
                  >
                    <StatusDot state={live.state} />
                    <div className="min-w-0 flex-1">
                      <div className={`text-[15px] transition-colors duration-300 ${live.state === "paused" ? "text-fg-dim" : "text-fg"}`}>
                        {a.name}
                      </div>
                      <div className="text-[12px] text-fg-dim">{a.area}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
                        <Ticker value={live.label} />
                      </div>
                      <div className="text-[12px] text-fg-dim">{live.last}</div>
                    </div>
                    <ArrowRight className="fx-arrow-x hidden h-3.5 w-3.5 shrink-0 text-fg-faint sm:block" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>
          ) : (
            <EmptyState
              title="Még nincs futó ügynököd"
              text="A beüzemelés során a rendszer a te hangnemedre és folyamataidra hangolt ügynököket kapcsol be. Addig sablonból is kipróbálhatod őket."
            >
              <Link
                href="/dashboard/ugynokok"
                className="group inline-flex h-11 items-center font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-fg transition-colors hover:text-accent-tone"
              >
                Sablonok megnézése <span className="fx-arrow-x ml-1.5 inline-block">&rarr;</span>
              </Link>
            </EmptyState>
          )}
        </Ready>
      </motion.section>
    </div>
  );
}

/* ---- Approval queue ---- */

function ApprovalQueue() {
  const { approvals, approve, reset } = useDashboard();
  const toast = useToast();

  function onApprove(item: Approval) {
    const undo = approve(item.id);
    toast({
      title: "Jóváhagyva",
      description: item.title,
      action: undo ? { label: "Visszavonás", onClick: undo } : undefined,
    });
  }

  return (
    <section aria-labelledby="queue-title">
      <SectionHead
        id="queue-title"
        title="Jóváhagyásra vár"
        meta={
          <>
            <Ticker value={approvals.length} /> tétel
          </>
        }
      />
      <ul className="relative flex flex-col gap-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {approvals.map((item) => (
            <motion.li
              key={item.id}
              layout="position"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 32, transition: { duration: 0.32, ease: EASE } }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <ApprovalCard item={item} onApprove={onApprove} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <AnimatePresence>
        {approvals.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE, delay: 0.25 } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
          >
            <EmptyState
              icon={<DrawnCheck ring size={26} />}
              title="Minden jóváhagyva."
              text="Az ügynökök folytatják. Ha új döntés kell, itt jelzik."
            >
              <button
                type="button"
                onClick={() => {
                  reset();
                  toast({ title: "A mintaadatok visszaálltak", description: "A három tétel újra jóváhagyásra vár." });
                }}
                className="inline-flex h-11 items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-fg-muted transition-colors hover:text-fg"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Minta visszaállítása
              </button>
            </EmptyState>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

function ApprovalCard({ item, onApprove }: { item: Approval; onApprove: (item: Approval) => void }) {
  const { editApproval } = useDashboard();
  const [phase, setPhase] = useState<"idle" | "editing" | "approving">("idle");
  const [draft, setDraft] = useState(item.detail);
  const timer = useRef<number | undefined>(undefined);
  const editBtn = useRef<HTMLButtonElement>(null);
  const editorId = `edit-${item.id}`;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function approve() {
    if (phase === "approving") return;
    setPhase("approving");
    // The check draws first, then the card leaves the queue.
    timer.current = window.setTimeout(() => onApprove(item), 720);
  }

  function closeEditor(save: boolean) {
    const next = draft.trim();
    if (save && next && next !== item.detail) editApproval(item.id, next);
    else setDraft(item.detail);
    setPhase("idle");
    window.requestAnimationFrame(() => editBtn.current?.focus());
  }

  const approving = phase === "approving";

  return (
    <article
      className={`fx-spot relative overflow-hidden rounded-md border bg-surface p-5 transition-colors duration-500 md:p-6 ${
        approving ? "dash-b-accent" : "border-border-strong"
      }`}
    >
      {/* Progress of the approval: a rule fills the top edge before the card leaves */}
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px origin-left bg-accent-tone"
        initial={false}
        animate={{ scaleX: approving ? 1 : 0 }}
        transition={{ duration: approving ? 0.65 : 0.2, ease: EASE }}
      />
      <div className="mb-2 flex items-center gap-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-tone">{item.agent}</span>
        {item.edited ? <SampleTag>Átírtad</SampleTag> : null}
      </div>
      <h3 className="type-h3 mb-2 text-fg">{item.title}</h3>

      {phase === "editing" ? (
        <div>
          <label htmlFor={editorId} className="sr-only">
            A tervezet szövege
          </label>
          <textarea
            id={editorId}
            autoFocus
            rows={4}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault();
                closeEditor(false);
              } else if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                closeEditor(true);
              }
            }}
            className="fx-field block w-full resize-y rounded-btn border border-border-strong bg-page-bg p-3 text-sm leading-relaxed text-fg"
          />
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => closeEditor(true)} className={BTN_PRIMARY_SM}>
              Mentés
            </button>
            <button type="button" onClick={() => closeEditor(false)} className={BTN_SECONDARY_SM}>
              Mégse
            </button>
            <span className="ml-1 hidden font-mono text-[10px] uppercase tracking-[0.14em] text-fg-faint sm:inline">
              Esc elveti
            </span>
          </div>
        </div>
      ) : (
        <>
          <p className="text-sm leading-relaxed text-fg-muted">{item.detail}</p>
          <div className="mt-5 flex min-h-11 flex-wrap items-center gap-2 md:min-h-10">
            {approving ? (
              <span
                role="status"
                className="inline-flex items-center gap-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent-tone"
              >
                <DrawnCheck ring size={22} />
                Jóváhagyva
              </span>
            ) : (
              <>
                <button type="button" onClick={approve} className={BTN_PRIMARY_SM}>
                  <CheckIcon />
                  Jóváhagyom
                </button>
                <button
                  ref={editBtn}
                  type="button"
                  onClick={() => {
                    setDraft(item.detail);
                    setPhase("editing");
                  }}
                  className={BTN_SECONDARY_SM}
                >
                  <Pencil className="h-3 w-3" aria-hidden="true" />
                  Átírom
                </button>
              </>
            )}
          </div>
        </>
      )}
    </article>
  );
}

/* ---- Live activity log ---- */

function ActivityFeed() {
  const { log, paused, pushLog } = useDashboard();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.15 });
  const [live, setLive] = useState(true);
  const cursor = useRef(0);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  // A sample line arrives every few seconds — only while the log is on screen,
  // the tab is visible and the visitor has not paused it. Paused agents stay quiet.
  useEffect(() => {
    if (!live || !inView) return;
    const tick = () => {
      if (document.visibilityState !== "visible") return;
      for (let k = 0; k < ACTIVITY_POOL.length; k++) {
        const next = ACTIVITY_POOL[cursor.current % ACTIVITY_POOL.length];
        cursor.current += 1;
        if (!pausedRef.current.includes(next.agentId)) {
          pushLog(next.agent, next.text);
          return;
        }
      }
    };
    const id = window.setInterval(tick, 6500);
    return () => window.clearInterval(id);
  }, [live, inView, pushLog]);

  const visible = log.slice(0, VISIBLE_LOG);

  return (
    <section ref={ref} aria-labelledby="log-title">
      <div className="mb-5 flex items-baseline justify-between gap-4">
        <h2 id="log-title" className="type-h3 text-fg">
          Ma történt
        </h2>
        <button
          type="button"
          onClick={() => setLive((v) => !v)}
          aria-pressed={!live}
          aria-label={live ? "Élő napló szüneteltetése" : "Élő napló folytatása"}
          className="-my-3 inline-flex h-11 items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-fg-faint transition-colors hover:text-fg-muted"
        >
          <span
            className={
              live
                ? "fx-live block h-1.5 w-1.5 rounded-full bg-accent-tone text-accent-tone"
                : "block h-1.5 w-1.5 rounded-full border dash-b-dim"
            }
            aria-hidden="true"
          />
          {live ? "élő napló" : "szünetel"}
          {live ? <Pause className="h-3 w-3" aria-hidden="true" /> : <Play className="h-3 w-3" aria-hidden="true" />}
        </button>
      </div>
      <ol className="relative overflow-hidden rounded-md border border-border bg-surface px-5 py-2 md:px-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((a, i) => (
            <motion.li
              key={a.id}
              layout="position"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.18 } }}
              transition={{ duration: 0.45, ease: EASE }}
              className={`relative flex gap-4 py-4 ${i === visible.length - 1 ? "" : "border-b border-border-cell"}`}
            >
              <div className="flex flex-col items-center pt-1.5" aria-hidden="true">
                <span
                  className={`block h-1.5 w-1.5 rounded-full transition-colors duration-500 ${
                    i === 0 ? "bg-accent-tone" : "bg-fg-faint"
                  }`}
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] tabular-nums tracking-[0.1em] text-fg-faint">{a.time}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">{a.agent}</span>
                </div>
                <p className={`mt-1 text-sm leading-snug transition-colors duration-500 ${i === 0 ? "text-fg" : "text-fg-muted"}`}>
                  {a.text}
                </p>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>
      <p className="mt-3 text-[12px] text-fg-faint">Mintaadat. A sorok előre megírt példák, nem valós események.</p>
    </section>
  );
}

/* ---- First-run checklist (signed-in workspace without data) ---- */

function SetupChecklist() {
  const steps = [
    { label: "Profil kitöltése", desc: "Hangnem, célközönség, szolgáltatások — ebből tanulnak az ügynökök.", href: "/dashboard/profilok" },
    { label: "Fiókok összekötése", desc: "Google, Instagram, Messenger — egyszeri hozzáférés-jóváhagyás.", href: "/dashboard/fiokok" },
    { label: "Első ügynök bekapcsolása", desc: "Válassz sablont, a finomhangolást együtt végezzük.", href: "/dashboard/ugynokok" },
  ];
  return (
    <section>
      <SectionHead title="Beállítás" meta="3 lépés" />
      <ol
        data-fx="up"
        className="grid gap-px overflow-hidden rounded-md border border-border bg-border-cell md:grid-cols-3"
      >
        {steps.map((s, i) => (
          <li key={s.label}>
            <Link href={s.href} className="fx-spot group flex h-full flex-col gap-4 bg-surface p-6 transition-colors hover:bg-surface-hover">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border-strong font-mono text-xs text-fg-dim transition-colors duration-300 dash-gb-accent group-hover:text-accent-tone">
                {i + 1}
              </span>
              <div>
                <h3 className="type-h3 mb-1.5 text-fg">{s.label}</h3>
                <p className="text-sm leading-relaxed text-fg-dim">{s.desc}</p>
              </div>
              <span className="mt-auto font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-fg-muted transition-colors group-hover:text-fg">
                Megnyitás <span className="fx-arrow-x inline-block">&rarr;</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---- Primitives ---- */

function Sparkline({ values }: { values: readonly number[] }) {
  const w = 76;
  const h = 30;
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => [(i / (values.length - 1)) * w, h - 3 - ((v - min) / span) * (h - 6)] as const);
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const [lx, ly] = pts[pts.length - 1];
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true" className="h-auto w-14 shrink-0 overflow-visible sm:w-[76px]">
      <path
        d={d}
        pathLength={1}
        className="fx-draw"
        fill="none"
        stroke="var(--color-fg-faint)"
        strokeWidth="1.25"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d={d}
        className="dash-spark-accent"
        fill="none"
        stroke="var(--color-accent-tone)"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle className="dash-spark-dot" cx={lx} cy={ly} r="2.5" fill="var(--color-accent-tone)" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
