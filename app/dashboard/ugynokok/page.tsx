"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ChevronDown, Plus } from "lucide-react";
import {
  AGENTS,
  AGENT_AREAS,
  TEMPLATES,
  minutesAgo,
  type AgentArea,
  type AgentDef,
  type TemplateDef,
} from "../../../components/dashboard/data";
import { agentLive, useDashboard } from "../../../components/dashboard/store";
import { useToast } from "../../../components/dashboard/toast";
import {
  BTN_PRIMARY,
  DrawnCheck,
  EASE,
  EmptyState,
  LABEL_MONO,
  LINK_MONO,
  PageHeader,
  Ready,
  SampleTag,
  SectionHead,
  Segmented,
  SkeletonRows,
  StatusDot,
  Switch,
  Ticker,
  type SegOption,
} from "../../../components/dashboard/ui";

type Filter = "all" | AgentArea;
type Row = { kind: "agent"; id: string; agent: AgentDef } | { kind: "draft"; id: string; tpl: TemplateDef };

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

export default function AgentsPage() {
  const store = useDashboard();
  const { demo, drafts, paused } = store;
  const toast = useToast();
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<string | null>(null);
  const rosterRef = useRef<HTMLElement>(null);
  const templatesRef = useRef<HTMLElement>(null);

  const rows = useMemo<Row[]>(() => {
    const draftRows: Row[] = drafts
      .map((id) => TEMPLATES.find((t) => t.id === id))
      .filter((t): t is TemplateDef => Boolean(t))
      .map((tpl) => ({ kind: "draft", id: tpl.id, tpl }));
    const agentRows: Row[] = demo ? AGENTS.map((agent) => ({ kind: "agent", id: agent.id, agent })) : [];
    return [...draftRows, ...agentRows];
  }, [demo, drafts]);

  const areaOf = (r: Row) => (r.kind === "agent" ? r.agent.area : r.tpl.area);
  const visible = filter === "all" ? rows : rows.filter((r) => areaOf(r) === filter);

  const options: SegOption<Filter>[] = [
    { value: "all", label: "Mind", count: rows.length },
    ...AGENT_AREAS.map((a) => ({ value: a as Filter, label: a, count: rows.filter((r) => areaOf(r) === a).length })),
  ];

  const total = demo ? AGENTS.length : 0;
  const pausedCount = demo ? paused.length : 0;

  function startFromTemplate(tpl: TemplateDef) {
    store.addDraft(tpl.id);
    setFilter("all");
    toast({
      title: "Piszkozat létrehozva",
      description: `${tpl.title}. A beüzemelés során hangoljuk a folyamataidra.`,
      action: { label: "Visszavonás", onClick: () => store.removeDraft(tpl.id) },
    });
    window.requestAnimationFrame(() => rosterRef.current?.scrollIntoView({ behavior: scrollBehavior(), block: "start" }));
  }

  return (
    <div className="space-y-14">
      <PageHeader
        crumb="Platform / Ügynökök"
        title="Ügynökök"
        lead="Hozd létre és kezeld az AI ügynökeidet. Indulj sablonból, vagy építsd fel a sajátodat a nulláról."
        action={
          <button
            type="button"
            className={BTN_PRIMARY}
            onClick={() => templatesRef.current?.scrollIntoView({ behavior: scrollBehavior(), block: "start" })}
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Új ügynök
          </button>
        }
      />

      {/* Stat row — follows the live state of the roster below */}
      <div
        data-fx="up"
        className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border-cell md:grid-cols-4"
      >
        <StatCell label="Aktív" value={total - pausedCount} accent />
        <StatCell label="Szüneteltetett" value={pausedCount} />
        <StatCell label="Piszkozat" value={drafts.length} />
        <StatCell label="Összes" value={total + drafts.length} />
      </div>

      {/* Roster */}
      <section ref={rosterRef} aria-labelledby="roster-title" className="scroll-mt-6">
        <SectionHead
          id="roster-title"
          title="A csapatod"
          tag={demo ? <SampleTag /> : undefined}
          meta={
            <>
              <Ticker value={visible.length} /> ügynök
            </>
          }
        />
        <Ready fallback={<SkeletonRows rows={5} />}>
          <div data-fx="up">
            <Segmented id="agent-filter" label="Szűrés terület szerint" options={options} value={filter} onChange={setFilter} className="mb-4" />
            <ul className="relative flex flex-col gap-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map((row) => (
                  <motion.li
                    key={row.id}
                    layout="position"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.16 } }}
                    transition={{ duration: 0.42, ease: EASE }}
                  >
                    {row.kind === "agent" ? (
                      <AgentRow
                        agent={row.agent}
                        expanded={open === row.id}
                        onToggle={() => setOpen((o) => (o === row.id ? null : row.id))}
                      />
                    ) : (
                      <DraftRow tpl={row.tpl} />
                    )}
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            {visible.length === 0 ? (
              <EmptyState
                title={rows.length === 0 ? "Még nincs futó ügynököd" : "Ezen a területen még nincs ügynök"}
                text={
                  rows.length === 0
                    ? "A beüzemelés során a rendszer a te hangnemedre és folyamataidra hangolt ügynököket kapcsol be. Addig a sablonokból piszkozatot készíthetsz."
                    : "Válassz másik területet, vagy indíts el egy sablont piszkozatként."
                }
              >
                <button
                  type="button"
                  className={`${LINK_MONO} h-11`}
                  onClick={() => templatesRef.current?.scrollIntoView({ behavior: scrollBehavior(), block: "start" })}
                >
                  Sablonok megnézése <span className="fx-arrow-x inline-block">&rarr;</span>
                </button>
              </EmptyState>
            ) : null}
          </div>
        </Ready>
      </section>

      {/* Templates */}
      <section ref={templatesRef} aria-labelledby="templates-title" className="scroll-mt-6">
        <SectionHead id="templates-title" title="Sablonok" meta="3 sablon" />
        <div
          data-fx="up"
          className="grid grid-cols-1 gap-px overflow-hidden rounded-md border border-border bg-border-cell md:grid-cols-3"
        >
          {TEMPLATES.map((tpl, i) => (
            <TemplateCell key={tpl.id} tpl={tpl} index={i} used={drafts.includes(tpl.id)} onUse={() => startFromTemplate(tpl)} />
          ))}
        </div>
      </section>

      {/* AI groups */}
      <section aria-labelledby="groups-title">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 id="groups-title" className="type-h3 text-fg">
            AI csoportok
          </h2>
          <button
            type="button"
            className={`${LINK_MONO} -my-3 h-11`}
            onClick={() =>
              toast({
                tone: "info",
                title: "Új csoport a beüzemelés után",
                description: "A demóban a mintacsoportot láthatod. Élesben itt fűzöd össze az ügynökeidet.",
              })
            }
          >
            <Plus className="h-3 w-3" aria-hidden="true" />
            Új csoport
          </button>
        </div>
        <p className="mb-6 max-w-lg text-sm text-fg-dim">
          Több ügynök egy közös folyamatban — sorban adják át egymásnak a munkát, egy cél felé haladva.
        </p>
        <div
          data-fx="up"
          className="grid grid-cols-1 gap-px overflow-hidden rounded-md border border-border bg-border-cell md:grid-cols-2"
        >
          <AgentGroupCell
            index={1}
            name="Ügyfélszerző csoport"
            description="A teljes út egy helyen: célcsoport-kutatás, megkeresés, utánkövetés és heti riport — a kulcspontokon emberi jóváhagyással."
            agents={["Érdeklődő-kereső ügynök", "Utánkövető ügynök", "Kimutatás ügynök"]}
          />
          <button
            type="button"
            onClick={() =>
              toast({
                tone: "info",
                title: "Új csoport a beüzemelés után",
                description: "A demóban a mintacsoportot láthatod. Élesben itt fűzöd össze az ügynökeidet.",
              })
            }
            className="fx-spot group flex min-h-[220px] flex-col items-center justify-center gap-3 bg-surface px-6 text-center transition-colors duration-300 hover:bg-surface-hover"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-fg-dim transition-colors duration-300 dash-gb-accent group-hover:text-accent-tone">
              <Plus className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <span className="text-sm font-medium text-fg">Új csoport létrehozása</span>
            <span className="max-w-[15rem] text-xs text-fg-dim">Fűzz össze több ügynököt egyetlen közös folyamattá.</span>
          </button>
        </div>
      </section>
    </div>
  );
}

/* ---- Sub-components ---- */

function StatCell({ label, value, accent }: { label: string; value: number; accent?: boolean }) {
  return (
    <div className="fx-spot bg-surface p-6 text-center">
      <div
        className={`mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border transition-colors duration-500 ${
          accent && value > 0 ? "dash-b-accent" : "border-border-strong"
        }`}
      >
        <span className="font-display text-2xl leading-none text-fg tabular-nums">
          <Ticker value={value} />
        </span>
      </div>
      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-fg-dim">{label}</span>
    </div>
  );
}

function AgentRow({ agent, expanded, onToggle }: { agent: AgentDef; expanded: boolean; onToggle: () => void }) {
  const store = useDashboard();
  const toast = useToast();
  const live = agentLive(agent, store);
  const isPaused = live.state === "paused";
  const detailId = `agent-detail-${agent.id}`;

  function setEnabled(enabled: boolean) {
    store.setPaused(agent.id, !enabled);
    toast({
      title: enabled ? `${agent.name} újra dolgozik` : `${agent.name} szünetel`,
      description: enabled ? "Onnan folytatja, ahol abbahagyta." : "Amíg szünetel, nem indít új műveletet.",
      action: { label: "Visszavonás", onClick: () => store.setPaused(agent.id, enabled) },
    });
  }

  return (
    <article className="fx-spot overflow-hidden rounded-md border border-border bg-surface">
      <div
        className="flex cursor-pointer items-center gap-4 px-5 py-4 md:px-6"
        onClick={(e) => {
          if (!(e.target as HTMLElement).closest("button")) onToggle();
        }}
      >
        <StatusDot state={live.state} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <h3 className={`type-h3 transition-colors duration-300 ${isPaused ? "text-fg-dim" : "text-fg"}`}>{agent.name}</h3>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-faint">{agent.area}</span>
          </div>
          <p className="mt-0.5 hidden text-sm leading-snug text-fg-dim sm:block">{agent.role}</p>
          <p className="mt-0.5 text-[12px] text-fg-dim sm:hidden">
            {live.label} · {live.last}
          </p>
        </div>
        <div className="hidden w-[9.5rem] shrink-0 text-right sm:block">
          <div className={`font-mono text-[10px] uppercase tracking-[0.14em] ${isPaused ? "text-fg-dim" : "text-fg-muted"}`}>
            <Ticker value={live.label} />
          </div>
          <div className="text-[12px] text-fg-dim">{live.last}</div>
        </div>
        <Switch
          checked={!isPaused}
          onChange={setEnabled}
          label={isPaused ? `${agent.name} folytatása` : `${agent.name} szüneteltetése`}
        />
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={expanded}
          aria-controls={detailId}
          aria-label={`${agent.name} részletei`}
          className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-btn text-fg-dim transition-colors hover:text-fg"
        >
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${expanded ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {expanded ? (
          <motion.div
            id={detailId}
            key="detail"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.42, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="grid gap-px border-t border-border-cell bg-border-cell md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
              <div className="bg-surface px-5 py-5 md:px-6">
                <p className="mb-4 text-sm leading-relaxed text-fg-muted sm:hidden">{agent.role}</p>
                <div className={`${LABEL_MONO} mb-3`}>Utolsó műveletek</div>
                <ol className="flex flex-col gap-2.5">
                  {agent.recent.map((r, i) => (
                    <motion.li
                      key={r.text + i}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, ease: EASE, delay: 0.12 + i * 0.06 }}
                      className="flex gap-3 text-sm leading-snug"
                    >
                      <span className="w-[5.75rem] shrink-0 pt-0.5 font-mono text-[10px] tabular-nums tracking-[0.08em] text-fg-faint">
                        {r.label ?? (store.bootAt ? `ma ${minutesAgo(store.bootAt, r.min ?? 0)}` : "ma")}
                      </span>
                      <span className="text-fg-muted">{r.text}</span>
                    </motion.li>
                  ))}
                </ol>
              </div>
              <Throughput agent={agent} paused={isPaused} bootAt={store.bootAt} />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </article>
  );
}

const WEEKDAY = new Intl.DateTimeFormat("hu-HU", { weekday: "short" });

function Throughput({ agent, paused, bootAt }: { agent: AgentDef; paused: boolean; bootAt: number }) {
  const max = Math.max(...agent.week, 1);
  const sum = agent.week.reduce((a, b) => a + b, 0);
  const day = 86_400_000;
  return (
    <div className="bg-surface px-5 py-5 md:px-6">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className={LABEL_MONO}>Műveletek, 7 nap</span>
        <SampleTag />
      </div>
      <div className="flex h-16 items-end gap-1.5" role="img" aria-label={`${sum} művelet az elmúlt 7 napban`}>
        {agent.week.map((v, i) => {
          const today = i === agent.week.length - 1;
          return (
            <motion.span
              key={i}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.15 + i * 0.05 }}
              style={{ height: `${Math.max(4, (v / max) * 100)}%`, originY: 1 }}
              className={`block flex-1 rounded-[4px] transition-colors duration-500 ${
                paused
                  ? "bg-fg-faint"
                  : today
                    ? "bg-accent-tone"
                    : "bg-[color-mix(in_oklch,var(--color-accent-tone)_36%,transparent)]"
              }`}
            />
          );
        })}
      </div>
      <div className="mt-1.5 flex gap-1.5" aria-hidden="true">
        {agent.week.map((_, i) => (
          <span key={i} className="flex-1 text-center font-mono text-[9px] uppercase tracking-[0.06em] text-fg-faint">
            {bootAt ? WEEKDAY.format(new Date(bootAt - (agent.week.length - 1 - i) * day)).replace(".", "") : ""}
          </span>
        ))}
      </div>
      <div className="mt-3 text-[12px] text-fg-dim">
        <span className="text-fg tabular-nums">{sum}</span> művelet a héten{paused ? ", most szünetel" : ""}
      </div>
    </div>
  );
}

function DraftRow({ tpl }: { tpl: TemplateDef }) {
  const { removeDraft } = useDashboard();
  return (
    <article className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-md border border-dashed dash-b-strong bg-surface px-5 py-4 md:px-6">
      <StatusDot state="draft" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
          <h3 className="type-h3 text-fg">{tpl.title}</h3>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-faint">{tpl.area}</span>
        </div>
        <p className="mt-0.5 text-sm leading-snug text-fg-dim">Piszkozat. A beüzemelés során hangoljuk a folyamataidra.</p>
      </div>
      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">Piszkozat</span>
      <button type="button" onClick={() => removeDraft(tpl.id)} className={`${LINK_MONO} h-11`}>
        Elvetés
      </button>
    </article>
  );
}

function TemplateCell({
  tpl,
  index,
  used,
  onUse,
}: {
  tpl: TemplateDef;
  index: number;
  used: boolean;
  onUse: () => void;
}) {
  const icons = [<SearchIcon key="s" />, <MailIcon key="m" />, <ChartIcon key="c" />];
  return (
    <div className="fx-spot group flex min-h-[200px] flex-col justify-between gap-6 bg-surface p-6">
      <div>
        <div className="mb-4 h-8 w-8 text-fg-muted transition-colors duration-300 group-hover:text-accent-tone">{icons[index]}</div>
        <h3 className="type-h3 mb-2 text-fg">{tpl.title}</h3>
        <p className="text-sm leading-relaxed text-fg-dim">{tpl.description}</p>
      </div>
      {used ? (
        <span className="inline-flex h-11 items-center gap-2 self-start font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-accent-tone">
          <DrawnCheck size={13} />
          Piszkozatban
        </span>
      ) : (
        <button type="button" onClick={onUse} className={`${LINK_MONO} h-11 self-start`}>
          Sablon használata
          <span className="fx-arrow-x inline-block">&rarr;</span>
        </button>
      )}
    </div>
  );
}

function AgentGroupCell({
  index,
  name,
  description,
  agents,
}: {
  index: number;
  name: string;
  description: string;
  agents: string[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  // The hand-over signal only runs while the group is actually on screen.
  const inView = useInView(ref, { amount: 0.4 });
  return (
    <div ref={ref} className="fx-spot flex flex-col bg-surface p-6 md:p-8">
      <div className="mb-4 flex items-start justify-between">
        <div className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-fg-dim">
          {String(index).padStart(2, "0")}
        </div>
        <div className="inline-flex items-center gap-2">
          <span className="fx-live block h-1.5 w-1.5 rounded-full bg-accent-tone text-accent-tone" aria-hidden="true" />
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-fg-dim">Aktív</span>
        </div>
      </div>
      <h3 className="type-h3 mb-2 text-fg">{name}</h3>
      <p className="mb-6 text-sm leading-relaxed text-fg-muted">{description}</p>
      <div className="mt-auto border-t border-border-cell pt-4">
        <div className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-fg-dim">
          A csoport ügynökei · {agents.length}
        </div>
        <ol className="flex flex-col">
          {agents.map((a, i) => (
            <li key={a} className="flex items-stretch gap-3">
              <div className="flex w-3 flex-col items-center" aria-hidden="true">
                <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full border dash-b-accent" />
                {i < agents.length - 1 ? (
                  <span
                    className="dash-flow-v my-1 block w-px flex-1 bg-border-strong"
                    data-live={inView}
                    style={{ "--flow-delay": `${i * 0.8}s` } as React.CSSProperties}
                  />
                ) : null}
              </div>
              <span className="pb-4 font-mono text-xs text-fg-muted">{a}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ---- Icons ---- */

function SearchIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  );
}
