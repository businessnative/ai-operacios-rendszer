"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion } from "framer-motion";
import { useReducedSafe as useReducedMotion } from "../../../components/fx/use-reduced";
import { Download, Info, RefreshCw } from "lucide-react";
import { BRAND } from "../../../lib/brand";
import { CountUp } from "../../../components/fx/count-up";
import { AGENTS } from "../../../components/dashboard/data";
import { useToast } from "../../../components/dashboard/toast";
import {
  BTN_PRIMARY_SM,
  BTN_SECONDARY,
  BTN_SECONDARY_SM,
  EASE,
  LABEL_MONO,
  Meter,
  PageHeader,
  Ready,
  SampleTag,
  SavedMark,
  SkeletonRows,
  SPRING,
  Ticker,
  useSavedFlash,
} from "../../../components/dashboard/ui";

const BASE_PRICE = 220_000;
const EXTRA_PROFILE_PRICE = 15_000;
const CURRENT_PLAN = "novekedes";

function formatHuf(amount: number) {
  return new Intl.NumberFormat("hu-HU").format(amount);
}

function formatHuDate(date: Date) {
  return new Intl.DateTimeFormat("hu-HU", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export default function BillingPage() {
  const toast = useToast();
  const [refreshing, setRefreshing] = useState(false);
  const [replay, setReplay] = useState(false);
  const [refreshedStamp, flashRefreshed] = useSavedFlash();
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function refresh() {
    if (refreshing) return;
    setRefreshing(true);
    setReplay(true);
    // Two frames later the meters fill again from zero.
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => setReplay(false)));
    timer.current = window.setTimeout(() => {
      setRefreshing(false);
      flashRefreshed();
    }, 900);
  }

  return (
    <div className="space-y-12">
      <PageHeader
        crumb="Fiók / Számlázás"
        title="Számlázás"
        lead="Az előfizetésed, a számlatörténet és a fizetési mód egy helyen."
        action={
          <div className="flex items-center gap-4">
            <SavedMark stamp={refreshedStamp} label="Frissítve" className="hidden md:inline-flex" />
            <button type="button" className={BTN_SECONDARY} onClick={refresh} aria-busy={refreshing}>
              <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "dash-spin-once" : ""}`} aria-hidden="true" />
              Frissítés
            </button>
          </div>
        }
      />

      {/* Preview note — sample data until a contract is signed */}
      <div data-fx="up" className="flex items-start gap-3 rounded-md border border-border-strong bg-surface p-4">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-fg-dim" strokeWidth={1.5} aria-hidden="true" />
        <p className="text-sm leading-relaxed text-fg-muted">
          Ez egy <span className="font-medium text-fg">előnézet példaadatokkal</span>. Az előfizetésed, a számláid és a
          fizetési módod a szerződéskötés után jelennek meg itt.
        </p>
      </div>

      <Ready fallback={<SkeletonRows rows={5} />}>
        <BillingPanel replay={replay} onDemoOnly={(title, description) => toast({ tone: "info", title, description })} />
      </Ready>
    </div>
  );
}

function BillingPanel({
  replay,
  onDemoOnly,
}: {
  replay: boolean;
  onDemoOnly: (title: string, description: string) => void;
}) {
  const [extraProfiles, setExtraProfiles] = useState(0);
  const [savedExtra, setSavedExtra] = useState(0);
  const [savedStamp, flashSaved] = useSavedFlash();
  const [plan, setPlan] = useState<string>(CURRENT_PLAN);
  const extraTotal = extraProfiles * EXTRA_PROFILE_PRICE;
  const monthlyTotal = BASE_PRICE + extraTotal;

  // Élő számlázási időszak: az aktuális hónap eleje és vége. Példaadat, de
  // mindig a mai dátumhoz igazodik, hogy ne mutasson múltbeli „következő számlát".
  // (A panel csak a kliensen renderelődik, így a dátum nem fagy be build-időben.)
  const now = new Date();
  const periodStart = new Date(now.getFullYear(), now.getMonth(), 1);
  // A következő számla a következő időszak első napján készül, nem a mostani
  // utolsó napján — így a dátum mindig a valódi terhelés napját mutatja.
  const nextInvoice = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const billingMonth = new Intl.DateTimeFormat("hu-HU", {
    year: "numeric",
    month: "long",
  }).format(now);

  // Sample invoice history: the first day of this and the two previous periods.
  const invoices = [0, 1, 2].map((k) => {
    const date = new Date(now.getFullYear(), now.getMonth() - k, 1);
    return {
      id: `MINTA-${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`,
      date,
    };
  });

  const selectedPkg = BRAND.packages.find((p) => p.id === plan) ?? BRAND.packages[1];

  return (
    <div data-fx="up" className="divide-y divide-border-cell overflow-hidden rounded-md border border-border bg-surface">
      {/* Current plan */}
      <section className="fx-spot p-6 md:p-8">
        <div className="mb-6 flex items-center gap-2">
          <div className={LABEL_MONO}>Választott csomag</div>
          <SampleTag>Példa</SampleTag>
        </div>

        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2.5">
              <span className="fx-live block h-2 w-2 rounded-full bg-accent-tone text-accent-tone" aria-hidden="true" />
              <h2 className="type-h3 text-fg">Növekedés</h2>
            </div>
            <div className="font-display text-4xl leading-none tracking-tight text-fg tabular-nums">
              <CountUp value={`${formatHuf(BASE_PRICE)} Ft`} duration={1400} />
              <span className="font-sans text-sm font-normal text-fg-dim"> / hó</span>
            </div>
          </div>
          <button
            type="button"
            className={BTN_PRIMARY_SM}
            onClick={() =>
              onDemoOnly("Az előfizetés kezelése élesben érhető el", "A demóban nincs valódi előfizetés, ezért itt nincs mit módosítani.")
            }
          >
            Előfizetés kezelése
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-border-cell pt-6 md:grid-cols-2">
          <div>
            <div className={`${LABEL_MONO} mb-1`}>Időszak kezdete</div>
            <div className="text-sm text-fg-muted">{formatHuDate(periodStart)}</div>
          </div>
          <div>
            <div className={`${LABEL_MONO} mb-1`}>Következő számla</div>
            <div className="text-sm text-fg-muted">{formatHuDate(nextInvoice)}</div>
          </div>
        </div>
      </section>

      {/* Usage */}
      <section className="p-6 md:p-8">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="type-h3 text-fg">Felhasználás</h2>
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-fg-faint">{billingMonth}</span>
        </div>

        <div className="space-y-6">
          <Meter label="Profilok" used={1} total={5} percent={20} index={0} replay={replay} />
          <Meter label="Ügynökök" used={AGENTS.length} total={10} percent={(AGENTS.length / 10) * 100} index={1} replay={replay} />
          <Meter label="Lekérdezések" used={"1 247"} total={"50 000"} percent={2.5} index={2} replay={replay} />
        </div>
      </section>

      {/* Plan comparison — prices come from lib/brand */}
      <section className="p-6 md:p-8">
        <h2 className="type-h3 mb-2 text-fg">Csomagok</h2>
        <p className="mb-5 max-w-lg text-sm leading-relaxed text-fg-dim">
          Két szint, egy rendszer. Válassz egyet, és nézd meg, mit tartalmaz.
        </p>
        <div className="grid gap-3 md:grid-cols-2" role="group" aria-label="Csomagok összehasonlítása">
          {BRAND.packages.map((pkg) => {
            const on = pkg.id === plan;
            const current = pkg.id === CURRENT_PLAN;
            return (
              <button
                key={pkg.id}
                type="button"
                aria-pressed={on}
                onClick={() => setPlan(pkg.id)}
                className="dash-hb group relative flex flex-col justify-start rounded-md border border-border p-5 text-left"
              >
                {on ? (
                  <motion.span
                    layoutId="plan-highlight"
                    transition={SPRING}
                    className="absolute -inset-px rounded-md border dash-b-accent bg-[color-mix(in_oklch,var(--color-accent-tone)_6%,transparent)]"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-[1] block">
                  <span className="mb-3 flex min-h-5 flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-dim">{pkg.label}</span>
                    {current ? <SampleTag>Jelenlegi, példa</SampleTag> : null}
                  </span>
                  <span className="type-h3 block text-fg">{pkg.name}</span>
                  <span className="mt-1 block font-display text-2xl leading-none text-fg tabular-nums">
                    {pkg.priceDisplayWithTax}
                    <span className="font-sans text-sm text-fg-dim"> / hó</span>
                  </span>
                  <span className="mt-4 block space-y-2 border-t border-border-cell pt-4">
                    {pkg.decisionPoints.map((point) => (
                      <span key={point} className="flex gap-2.5 text-[13px] leading-snug text-fg-muted">
                        <span
                          className={`mt-[0.45em] block h-1 w-1 shrink-0 rounded-full transition-colors duration-300 ${
                            on ? "bg-accent-tone" : "bg-fg-faint"
                          }`}
                          aria-hidden="true"
                        />
                        {point}
                      </span>
                    ))}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-5 min-h-11">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={plan}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EASE }}
              className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="text-sm text-fg-dim">
                {plan === CURRENT_PLAN
                  ? "Ez a jelenlegi csomag a példában."
                  : `${selectedPkg.forWho} Egyszeri beüzemelés ${selectedPkg.setupDisplay.replace(" egyszeri beüzemelés", "")}.`}
              </p>
              {plan === CURRENT_PLAN ? null : (
                <Link href={selectedPkg.cta.href} className={`${BTN_SECONDARY_SM} group shrink-0`}>
                  {selectedPkg.cta.label}
                  <span className="fx-arrow-x inline-block">&rarr;</span>
                </Link>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Extra profile pricing */}
      <section className="p-6 md:p-8">
        <h2 className="type-h3 mb-2 text-fg">Extra profilok</h2>
        <p className="mb-5 max-w-lg text-sm leading-relaxed text-fg-dim">
          Minden további profil havi 15 000 Ft. A díj a következő számlázási időszakban jelenik meg.
        </p>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setExtraProfiles((n) => Math.max(0, n - 1))}
              disabled={extraProfiles === 0}
              className="flex h-11 w-11 items-center justify-center rounded-btn border border-border-strong text-fg-dim transition-colors dash-hb hover:text-fg disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-fg-dim md:h-9 md:w-9"
              aria-label="Eggyel kevesebb extra profil"
            >
              −
            </button>
            <span className="w-8 text-center text-sm font-medium text-fg" aria-live="polite">
              <Ticker value={extraProfiles} />
            </span>
            <button
              type="button"
              onClick={() => setExtraProfiles((n) => n + 1)}
              className="flex h-11 w-11 items-center justify-center rounded-btn border border-border-strong text-fg-dim transition-colors dash-hb hover:text-fg md:h-9 md:w-9"
              aria-label="Eggyel több extra profil"
            >
              +
            </button>
          </div>
          <span className="font-mono text-xs text-fg-faint">15 000 Ft / hó / profil</span>
        </div>
        <div className="mt-6 space-y-3 border-t border-border-cell pt-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-fg-muted">Extra profilok ({extraProfiles} × 15 000 Ft)</span>
            <span className="text-sm text-fg-muted tabular-nums">
              <RollingHuf value={extraTotal} /> Ft / hó
            </span>
          </div>
          <div className="flex items-center justify-between border-t border-border-cell pt-3">
            <span className="text-sm text-fg">Havi összeg</span>
            <span className="font-display text-xl leading-none text-fg tabular-nums">
              <RollingHuf value={monthlyTotal} /> Ft
              <span className="font-sans text-sm text-fg-dim"> / hó</span>
            </span>
          </div>
        </div>
        <div className="mt-6 flex items-center gap-4">
          <button
            type="button"
            disabled={extraProfiles === savedExtra}
            onClick={() => {
              setSavedExtra(extraProfiles);
              flashSaved();
            }}
            className={BTN_PRIMARY_SM}
          >
            Mentés
          </button>
          <SavedMark stamp={savedStamp} />
        </div>
      </section>

      {/* Invoice history (sample) */}
      <section id="szamlak" className="p-6 md:p-8">
        <div className="mb-5 flex items-center gap-3">
          <h2 className="type-h3 text-fg">Számlatörténet</h2>
          <SampleTag>Példa</SampleTag>
        </div>
        <ul className="divide-y divide-border-cell overflow-hidden rounded-md border border-border-cell">
          {invoices.map((inv) => (
            <li key={inv.id} className="dash-row group flex items-center gap-4 py-2 pl-4 pr-2 md:pl-5">
              <div className="min-w-0 flex-1 md:flex md:items-center md:gap-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg md:w-40">{inv.id}</div>
                <div className="text-[13px] text-fg-dim">{formatHuDate(inv.date)}</div>
              </div>
              <div className="text-right md:flex md:items-center md:gap-6">
                <div className="text-sm text-fg tabular-nums">{formatHuf(BASE_PRICE)} Ft</div>
                <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">
                  <span className="block h-1.5 w-1.5 rounded-full bg-accent-tone" aria-hidden="true" />
                  Fizetve
                </div>
              </div>
              <button
                type="button"
                onClick={() => onDemoOnly("A demóban nincs letölthető számla", "Élesben innen töltöd le a számlát PDF-ben.")}
                aria-label={`${inv.id} számla letöltése`}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-btn text-fg-dim transition-colors hover:text-accent-tone"
              >
                <Download
                  className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* Payment method (sample) */}
      <section className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
        <div>
          <div className={`${LABEL_MONO} mb-1.5`}>Fizetési mód</div>
          <div className="text-sm text-fg-muted">Visa •••• 4242 (példa)</div>
        </div>
        <button
          type="button"
          className={BTN_SECONDARY_SM}
          onClick={() => onDemoOnly("A fizetési mód élesben módosítható", "A demóban nincs valódi kártya a fiókhoz rendelve.")}
        >
          Módosítás
        </button>
      </section>
    </div>
  );
}

/* ---- Sub-components ---- */

/** A forint amount that counts to its new value when it changes. */
function RollingHuf({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const previous = useRef(value);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const from = previous.current;
    previous.current = value;
    if (!el || from === value) return;
    if (reduce) {
      el.textContent = formatHuf(value);
      return;
    }
    const controls = animate(from, value, {
      duration: 0.5,
      ease: EASE,
      onUpdate: (v) => {
        el.textContent = formatHuf(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [value, reduce]);

  return <span ref={ref}>{formatHuf(value)}</span>;
}
