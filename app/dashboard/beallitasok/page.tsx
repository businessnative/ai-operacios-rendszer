"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ACCOUNTS } from "../../../components/dashboard/data";
import { useDashboard } from "../../../components/dashboard/store";
import { useToast } from "../../../components/dashboard/toast";
import {
  BTN_PRIMARY_SM,
  BTN_SECONDARY_SM,
  EASE,
  LABEL_MONO,
  PageHeader,
  Ready,
  SampleTag,
  SavedMark,
  SkeletonRows,
  Switch,
  Ticker,
  useSavedFlash,
} from "../../../components/dashboard/ui";

const NOTIFICATIONS = [
  { id: "approval", label: "Jóváhagyásra váró tétel", desc: "Azonnal szólunk, ha döntés kell tőled.", on: true },
  { id: "daily", label: "Napi összefoglaló", desc: "Reggel egy rövid levél az előző napról.", on: true },
  { id: "weekly", label: "Heti kimutatás", desc: "Hétfőn megkapod a heti számokat.", on: false },
  { id: "error", label: "Hiba vagy elakadás", desc: "Ha egy ügynök megáll, vagy megszakad egy kapcsolat.", on: true },
];

export default function SettingsPage() {
  return (
    <div className="space-y-12">
      <PageHeader
        crumb="Fiók / Beállítások"
        title="Beállítások"
        lead="A fiókod, a számlázás és a biztonsági beállítások egy helyen."
      />
      <Ready fallback={<SkeletonRows rows={6} />}>
        <SettingsPanel />
      </Ready>
    </div>
  );
}

function SettingsPanel() {
  const store = useDashboard();
  const toast = useToast();
  const [twoStep, setTwoStep] = useState(true);
  const [twoStepStamp, flashTwoStep] = useSavedFlash();

  // The panel renders on the client only (after the first-paint skeleton), so
  // these dates always follow the visitor's clock.
  const now = new Date();
  const periodStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const periodEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  // A következő számla a következő időszak első napján terhelődik.
  const nextInvoice = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const shortDate = (d: Date) =>
    new Intl.DateTimeFormat("hu-HU", { year: "numeric", month: "short", day: "numeric" }).format(d);
  const periodLabel = `${shortDate(periodStart)} — ${shortDate(periodEnd)}`;

  const connected = ACCOUNTS.filter((a) => store.accounts[a.id] != null).length;
  const demoOnly = (title: string, description: string) => toast({ tone: "info", title, description });

  return (
    <div data-fx="up" className="divide-y divide-border-cell overflow-hidden rounded-md border border-border bg-surface">
      {/* Billing section */}
      <SettingsSection title="Számlázás">
        <div className="grid grid-cols-1 overflow-hidden rounded-md border border-border-cell md:grid-cols-2">
          <SettingsRow label="Választott csomag" value="Növekedés (példa)" index={0} total={4} />
          <SettingsRow label="Időszak" value={periodLabel} index={1} total={4} />
          <SettingsRow label="Következő számla" value={shortDate(nextInvoice)} index={2} total={4} />
          <SettingsRow label="Fizetési mód" value="Visa •••• 4242 (példa)" index={3} total={4} />
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/dashboard/szamlazes" className={BTN_SECONDARY_SM}>
            Számlatörténet
          </Link>
          <button
            type="button"
            className={BTN_SECONDARY_SM}
            onClick={() => demoOnly("A fizetési mód élesben módosítható", "A demóban nincs valódi kártya a fiókhoz rendelve.")}
          >
            Fizetési mód módosítása
          </button>
          <Link href="/dashboard/szamlazes" className={BTN_PRIMARY_SM}>
            Csomag módosítása
          </Link>
        </div>
      </SettingsSection>

      {/* Account section */}
      <SettingsSection title="Fiók">
        <div className="grid grid-cols-1 overflow-hidden rounded-md border border-border-cell md:grid-cols-2">
          <SettingsRow label="E-mail" value={store.user?.email || "—"} index={0} total={2} />
          <SettingsRow
            label="Állapot"
            index={1}
            total={2}
            value={
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-tone" aria-hidden="true" />
                Megerősített
              </span>
            }
          />
        </div>
        <div className="mt-6 flex gap-3">
          <Link href="/dashboard/profilok" className={BTN_SECONDARY_SM}>
            Profilok megtekintése
          </Link>
        </div>
      </SettingsSection>

      {/* Security section */}
      <SettingsSection title="Biztonság">
        <div className="grid grid-cols-1 overflow-hidden rounded-md border border-border-cell md:grid-cols-2">
          <SettingsRow label="Jelszó" value="Utoljára módosítva: 2026. március" index={0} total={2} />
          <div className="flex items-center justify-between gap-4 p-5 md:border-l md:border-border-cell">
            <div>
              <div className={`${LABEL_MONO} mb-1.5`}>Kétlépcsős belépés</div>
              <div className="flex items-center gap-3 text-sm text-fg-muted">
                <Ticker value={twoStep ? "Bekapcsolva" : "Kikapcsolva"} />
                <SavedMark stamp={twoStepStamp} />
              </div>
            </div>
            <Switch
              checked={twoStep}
              onChange={(next) => {
                setTwoStep(next);
                flashTwoStep();
              }}
              label="Kétlépcsős belépés"
            />
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            className={BTN_SECONDARY_SM}
            onClick={() => demoOnly("A jelszó élesben módosítható", "A demó fiókhoz nem tartozik jelszó.")}
          >
            Jelszó módosítása
          </button>
          <button
            type="button"
            className={BTN_SECONDARY_SM}
            onClick={() => demoOnly("A biztonsági napló élesben érhető el", "Itt látod majd a belépéseket és a hozzáférés-változásokat.")}
          >
            Biztonsági napló
          </button>
        </div>
      </SettingsSection>

      {/* Notifications section */}
      <SettingsSection title="Értesítések" tag={<SampleTag>Minta</SampleTag>}>
        <ul className="divide-y divide-border-cell overflow-hidden rounded-md border border-border-cell">
          {NOTIFICATIONS.map((n) => (
            <NotificationRow key={n.id} label={n.label} desc={n.desc} initial={n.on} />
          ))}
        </ul>
        <p className="mt-4 text-[12px] leading-relaxed text-fg-faint">
          Az értesítések a beüzemelés után élesednek. A demóban a kapcsolók nem küldenek semmit.
        </p>
      </SettingsSection>

      {/* Integrations section */}
      <SettingsSection title="Integrációk">
        <div className="grid grid-cols-1 overflow-hidden rounded-md border border-border-cell md:grid-cols-2">
          <SettingsRow
            label="Kapcsolt fiókok"
            index={0}
            total={2}
            value={
              <>
                <Ticker value={connected} /> / {ACCOUNTS.length} bekötve
              </>
            }
          />
          <div className="flex items-center justify-start border-border-cell p-5 md:justify-end md:border-l">
            <Link href="/dashboard/fiokok" className={`${BTN_SECONDARY_SM} group`}>
              Megnyitás <span className="fx-arrow-x inline-block">&rarr;</span>
            </Link>
          </div>
        </div>
      </SettingsSection>

      {/* Account management */}
      <SettingsSection title="Fiók kezelése">
        <DangerZone
          onConfirmed={() =>
            toast({
              tone: "info",
              title: "A demóban semmi nem törlődött",
              description: "Élesben ezzel a lépéssel törlődne a fiók és minden adata.",
            })
          }
        />
      </SettingsSection>
    </div>
  );
}

/* ---- Sub-components ---- */

function SettingsSection({
  title,
  tag,
  children,
}: {
  title: string;
  tag?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="p-6 md:p-8">
      <div className="mb-5 flex items-center gap-3">
        <h2 className="type-h3 text-fg">{title}</h2>
        {tag}
      </div>
      {children}
    </section>
  );
}

function SettingsRow({
  label,
  value,
  index,
  total,
}: {
  label: string;
  value: React.ReactNode;
  index: number;
  total: number;
}) {
  // Cellular grid borders — closed on every side, no open cells.
  // Layout: 1 column on mobile, 2 columns on desktop (md).
  const cols = 2;
  const rows = Math.ceil(total / cols);
  const col = index % cols;
  const row = Math.floor(index / cols);
  const isLastRow = row === rows - 1;
  const isLastInList = index === total - 1;

  const borders = [
    // Mobile: vertical stack — every cell except the last gets a bottom rule.
    !isLastInList ? "border-b md:border-b-0 border-border-cell" : "",
    // Desktop: left rule on the right column.
    col > 0 ? "md:border-l border-border-cell" : "",
    // Desktop: bottom rule on every row except the last.
    !isLastRow ? "md:border-b border-border-cell" : "md:border-b-0",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={`p-5 ${borders}`}>
      <div className={`${LABEL_MONO} mb-1.5`}>{label}</div>
      <div className="text-sm text-fg-muted">{value}</div>
    </div>
  );
}

function NotificationRow({ label, desc, initial }: { label: string; desc: string; initial: boolean }) {
  const [on, setOn] = useState(initial);
  const [stamp, flash] = useSavedFlash();
  return (
    <li className="dash-row flex items-center gap-4 px-5 py-4">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className={`text-sm transition-colors duration-300 ${on ? "text-fg" : "text-fg-muted"}`}>{label}</span>
          <SavedMark stamp={stamp} />
        </div>
        <div className="mt-0.5 text-[12px] leading-snug text-fg-dim">{desc}</div>
      </div>
      <Switch
        checked={on}
        onChange={(next) => {
          setOn(next);
          flash();
        }}
        label={label}
      />
    </li>
  );
}

/* ---- Danger zone: a deliberate type-to-confirm, purely local in the demo ---- */

const CONFIRM_WORD = "TÖRLÉS";

function DangerZone({ onConfirmed }: { onConfirmed: () => void }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const typed = value.trim().toLocaleUpperCase("hu-HU");
  let matched = 0;
  while (matched < CONFIRM_WORD.length && typed[matched] === CONFIRM_WORD[matched]) matched += 1;
  const ok = typed === CONFIRM_WORD;

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  function close() {
    setOpen(false);
    setValue("");
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }

  const dangerBtn =
    "inline-flex h-11 items-center justify-center rounded-btn border px-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] transition-colors duration-300 md:h-10";

  return (
    <div>
      <p className="mb-5 max-w-lg text-sm leading-relaxed text-fg-dim">
        A fiók törlése végleges. Minden adatod, ügynököd és profilod elveszik — ez nem vonható vissza.
      </p>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-controls="delete-confirm"
        className={`${dangerBtn} dash-b-error bg-[color:var(--color-error)]/15 text-[color:var(--color-error)] hover:bg-[color:var(--color-error)]/25`}
      >
        Fiók törlése
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id="delete-confirm"
            key="confirm"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden"
          >
            <form
              className="mt-5 max-w-lg rounded-md border dash-b-error p-5"
              onSubmit={(e) => {
                e.preventDefault();
                if (!ok) return;
                onConfirmed();
                close();
              }}
            >
              <label htmlFor="delete-word" className="block text-sm text-fg">
                A megerősítéshez írd be ezt a szót
              </label>
              {/* Each letter lights up as it is typed correctly */}
              <div className="mt-3 flex gap-1.5" aria-hidden="true">
                {CONFIRM_WORD.split("").map((ch, i) => (
                  <span
                    key={i}
                    className={`flex h-9 w-9 items-center justify-center rounded-btn border font-mono text-sm transition-colors duration-300 ${
                      i < matched
                        ? "dash-b-error-solid bg-[color:var(--color-error)]/15 text-[color:var(--color-error)]"
                        : "border-border-strong text-fg-dim"
                    }`}
                  >
                    {ch}
                  </span>
                ))}
              </div>
              <span className="sr-only">A beírandó szó: {CONFIRM_WORD}</span>
              <input
                id="delete-word"
                ref={inputRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    e.preventDefault();
                    close();
                  }
                }}
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                placeholder={CONFIRM_WORD}
                className="fx-field mt-3 block h-11 w-full rounded-btn border border-border-strong bg-page-bg px-3 font-mono text-sm uppercase tracking-[0.2em] text-fg placeholder:text-fg-faint"
              />
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={!ok}
                  className={`${dangerBtn} ${
                    ok
                      ? "dash-b-error-solid bg-[color:var(--color-error)] text-page-bg"
                      : "cursor-not-allowed border-border-strong text-fg-faint"
                  }`}
                >
                  Végleges törlés
                </button>
                <button type="button" onClick={close} className={BTN_SECONDARY_SM}>
                  Mégse
                </button>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-faint">
                  A demóban nem töröl semmit
                </span>
              </div>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
