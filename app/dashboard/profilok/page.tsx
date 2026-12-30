"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedSafe as useReducedMotion } from "../../../components/fx/use-reduced";
import { ArrowRight, Plus } from "lucide-react";
import { AGENTS } from "../../../components/dashboard/data";
import { useToast } from "../../../components/dashboard/toast";
import {
  BTN_PRIMARY,
  BTN_SECONDARY_SM,
  EASE,
  LABEL_MONO,
  PageHeader,
  Ready,
  SampleTag,
  SectionHead,
  Segmented,
  SkeletonRows,
  SPRING,
  Ticker,
} from "../../../components/dashboard/ui";

/* ---- Voice test: predefined sample variants, no AI call ---- */

const TONES = ["Szakmai", "Közvetlen, szakmai", "Baráti"] as const;
type Form = "tegezo" | "magazo";
const LENGTHS = ["Rövid", "Közepes", "Részletes"] as const;

/** [tone][form] → three sentences; the length control decides how many are used. */
const VOICE: Record<number, Record<Form, [string, string, string]>> = {
  0: {
    tegezo: [
      "Köszönjük a megkeresésed. Egy munkanapon belül részletes ajánlatot küldünk.",
      "Addig is elküldjük a folyamat rövid leírását, hogy lásd, mire számíthatsz.",
      "Ha van konkrét határidőd, jelezd, és ahhoz igazítjuk az ütemezést.",
    ],
    magazo: [
      "Köszönjük a megkeresését. Egy munkanapon belül részletes ajánlatot küldünk.",
      "Addig is elküldjük a folyamat rövid leírását, hogy lássa, mire számíthat.",
      "Ha van konkrét határideje, kérjük, jelezze, és ahhoz igazítjuk az ütemezést.",
    ],
  },
  1: {
    tegezo: [
      "Szia! Köszönöm, hogy írtál. Holnapig küldök egy konkrét ajánlatot.",
      "Addig átküldöm a folyamat rövid leírását, hogy lásd a lépéseket.",
      "Ha sürgős, jelezd nyugodtan, és előre veszem.",
    ],
    magazo: [
      "Jó napot! Köszönöm, hogy írt. Holnapig küldök egy konkrét ajánlatot.",
      "Addig átküldöm a folyamat rövid leírását, hogy lássa a lépéseket.",
      "Ha sürgős, jelezze nyugodtan, és előre veszem.",
    ],
  },
  2: {
    tegezo: [
      "Szia! De jó, hogy írtál. Holnap délelőtt már nálad lesz az ajánlat.",
      "Közben küldök egy rövid összefoglalót arról, hogyan megy nálunk a közös munka.",
      "Ha addig bármi eszedbe jut, írj bátran.",
    ],
    magazo: [
      "Jó napot! Örülök, hogy írt. Holnap délelőtt már Önnél lesz az ajánlat.",
      "Közben küldök egy rövid összefoglalót arról, hogyan megy nálunk a közös munka.",
      "Ha addig bármi eszébe jut, írjon bátran.",
    ],
  },
};

type ProfileId = "main" | "draft";

export default function ProfilesPage() {
  const toast = useToast();
  const [hasDraft, setHasDraft] = useState(false);
  const [selected, setSelected] = useState<ProfileId>("main");
  const [tone, setTone] = useState(1);
  const [form, setForm] = useState<Form>("tegezo");
  const [length, setLength] = useState(1);

  const count = hasDraft ? 2 : 1;

  function createDraft() {
    if (hasDraft) {
      setSelected("draft");
      return;
    }
    setHasDraft(true);
    setSelected("draft");
    toast({
      title: "Új profil piszkozatként",
      description: "Díj csak akkor keletkezik, ha élesben bekapcsolod.",
      action: { label: "Visszavonás", onClick: discardDraft },
    });
  }

  function discardDraft() {
    setHasDraft(false);
    setSelected("main");
  }

  return (
    <div className="space-y-14">
      <PageHeader
        crumb="Platform / Profilok"
        title="Profilok"
        badge={
          <span className="inline-flex h-6 items-center rounded-sm border border-border-strong bg-surface px-2 font-mono text-[11px] font-bold tracking-wide text-fg-dim">
            <Ticker value={count} />
          </span>
        }
        lead="A profil a vállalkozásod AI-arculata: a hangnem, a célközönség és a megjelenés egy helyen. Az ügynökök ebből dolgoznak."
        action={
          <button type="button" className={BTN_PRIMARY} onClick={createDraft}>
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Új profil
          </button>
        }
      />

      {/* Profile list + detail */}
      <section aria-labelledby="profiles-title">
        <SectionHead
          id="profiles-title"
          title="A profiljaid"
          tag={<SampleTag />}
          meta={
            <>
              <Ticker value={count} /> profil
            </>
          }
        />
        <Ready fallback={<SkeletonRows rows={4} />}>
          <div data-fx="up" className="grid items-start gap-5 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.5fr)]">
            {/* List */}
            <div className="relative flex flex-col gap-3" role="group" aria-label="Profil kiválasztása">
              <ProfileCard
                selected={selected === "main"}
                onSelect={() => setSelected("main")}
                initial="A"
                name="Orma Studio"
                usage={`${AGENTS.length} ügynök használja`}
                meta={[
                  ["Hangnem", <Ticker key="t" value={TONES[tone]} />],
                  ["Célközönség", "Szolgáltató vállalkozók"],
                  ["Nyelv", "Magyar"],
                ]}
              />
              <AnimatePresence mode="popLayout" initial={false}>
                {hasDraft ? (
                  <motion.div
                    key="draft"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.16 } }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    <ProfileCard
                      selected={selected === "draft"}
                      onSelect={() => setSelected("draft")}
                      initial="+"
                      name="Új profil"
                      usage="Piszkozat"
                      dashed
                    />
                  </motion.div>
                ) : (
                  <motion.button
                    key="new"
                    type="button"
                    onClick={createDraft}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.16 } }}
                    className="fx-spot group flex min-h-[168px] flex-col items-center justify-center gap-3 dash-b-strong rounded-md border border-dashed bg-surface px-6 text-center transition-colors duration-300 hover:bg-surface-hover"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-fg-dim transition-colors duration-300 dash-gb-accent group-hover:text-accent-tone">
                      <Plus className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium text-fg">Új profil létrehozása</span>
                    <span className="max-w-[16rem] text-xs leading-relaxed text-fg-dim">
                      Hozz létre külön arculatot egy másik vállalkozáshoz vagy termékhez. Profilonként 15 000 Ft / hó.
                    </span>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            {/* Detail */}
            <div className="relative overflow-hidden rounded-md border border-border bg-surface">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={selected}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE, delay: 0.08 } }}
                  exit={{ opacity: 0, transition: { duration: 0.2, ease: EASE } }}
                  className="bg-surface"
                >
                  {selected === "main" ? (
                    <VoiceLab
                      tone={tone}
                      form={form}
                      length={length}
                      onTone={setTone}
                      onForm={setForm}
                      onLength={setLength}
                    />
                  ) : (
                    <DraftDetail onDiscard={discardDraft} />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Ready>
      </section>

      {/* What a profile holds */}
      <section>
        <SectionHead title="Mi van egy profilban" />
        <div
          data-fx="up"
          className="grid grid-cols-1 gap-px overflow-hidden rounded-md border border-border bg-border-cell md:grid-cols-3"
        >
          <InfoCell index="01" title="Hangnem" description="Hogyan fogalmaz az ügynök a nevedben — szakmai, közvetlen vagy baráti." />
          <InfoCell index="02" title="Célközönség" description="Kinek szól a tartalom: iparág, cégméret, döntéshozói szerep." />
          <InfoCell index="03" title="Megjelenés" description="A megjelenés alapjai — színek, logó, tipográfia." />
        </div>
        <p className="mt-5 max-w-lg text-sm leading-relaxed text-fg-dim">
          A részletes szerkesztő még készül. Ahogy elindul, ezeket itt tudod majd kitölteni — egyelőre csak megmutatjuk,
          mi várható.
        </p>
      </section>

      {/* Next step */}
      <div data-fx="up" className="overflow-hidden rounded-md border border-border">
        <Link
          href="/dashboard/fiokok"
          className="fx-spot group flex items-center justify-between gap-4 bg-surface px-6 py-6 transition-colors duration-300 hover:bg-surface-hover"
        >
          <div>
            <h3 className="type-h3 leading-tight text-fg">Következő lépés: kösd be a fiókjaidat</h3>
            <p className="mt-1 text-sm text-fg-dim">Hogy az ügynökök a profil alapján a nevedben dolgozhassanak.</p>
          </div>
          <ArrowRight className="fx-arrow-x h-4 w-4 shrink-0 text-fg-dim" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

/* ---- Sub-components ---- */

function ProfileCard({
  selected,
  onSelect,
  initial,
  name,
  usage,
  meta,
  dashed,
}: {
  selected: boolean;
  onSelect: () => void;
  initial: string;
  name: string;
  usage: string;
  meta?: [string, React.ReactNode][];
  dashed?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`fx-spot group relative w-full rounded-md border bg-surface p-5 text-left transition-colors duration-300 md:p-6 ${
        dashed ? "border-dashed" : ""
      } ${selected ? "dash-b-strong" : "border-border dash-hb"}`}
    >
      {selected ? (
        <motion.span
          layoutId="profile-selected"
          transition={SPRING}
          className="absolute bottom-5 left-0 top-5 w-0.5 bg-accent-tone"
          aria-hidden="true"
        />
      ) : null}
      <span className="flex items-start gap-4">
        <span
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
            selected ? "dash-b-accent" : "border-border-strong"
          }`}
        >
          <span className="font-display text-xl leading-none text-fg-muted">{initial}</span>
        </span>
        <span className="min-w-0 flex-1">
          <span className="type-h3 block leading-tight text-fg">{name}</span>
          <span className="mt-1 block font-mono text-xs uppercase tracking-[0.12em] text-fg-dim">{usage}</span>
        </span>
      </span>
      {meta ? (
        <span className="mt-5 block space-y-3 border-t border-border-cell pt-5">
          {meta.map(([label, value]) => (
            <span key={label} className="flex items-baseline justify-between gap-4">
              <span className="shrink-0 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-fg-faint">{label}</span>
              <span className="text-right text-sm text-fg-muted">{value}</span>
            </span>
          ))}
        </span>
      ) : null}
    </button>
  );
}

function VoiceLab({
  tone,
  form,
  length,
  onTone,
  onForm,
  onLength,
}: {
  tone: number;
  form: Form;
  length: number;
  onTone: (v: number) => void;
  onForm: (v: Form) => void;
  onLength: (v: number) => void;
}) {
  const text = VOICE[tone][form].slice(0, length + 1).join(" ");

  return (
    <div className="p-5 md:p-8">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-3">
        <h3 className="type-h3 text-fg">Hangpróba</h3>
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-fg-faint">Szerkesztő hamarosan</span>
      </div>
      <p className="mb-7 max-w-md text-sm leading-relaxed text-fg-dim">
        Állíts a hangnemen, és nézd meg, hogyan szólalna meg az ügynök a nevedben.
      </p>

      <div className="grid gap-7">
        {/* Tone */}
        <div>
          <div className="mb-1 flex items-baseline justify-between gap-4">
            <label htmlFor="tone-range" className={LABEL_MONO}>
              Hangnem
            </label>
            <span className="text-sm text-fg">
              <Ticker value={TONES[tone]} />
            </span>
          </div>
          <input
            id="tone-range"
            type="range"
            min={0}
            max={2}
            step={1}
            value={tone}
            onChange={(e) => onTone(Number(e.target.value))}
            aria-valuetext={TONES[tone]}
            className="dash-range"
            style={{ "--p": `${tone * 50}%` } as React.CSSProperties}
          />
          <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-fg-faint" aria-hidden="true">
            <span className={tone === 0 ? "text-fg-muted" : ""}>Szakmai</span>
            <span className={tone === 1 ? "text-fg-muted" : ""}>Közvetlen</span>
            <span className={tone === 2 ? "text-fg-muted" : ""}>Baráti</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-x-10 gap-y-6">
          <div>
            <div className={`${LABEL_MONO} mb-2.5`}>Megszólítás</div>
            <Segmented
              id="voice-form"
              label="Megszólítás"
              value={form}
              onChange={onForm}
              options={[
                { value: "tegezo", label: "Tegező" },
                { value: "magazo", label: "Magázó" },
              ]}
            />
          </div>
          <div>
            <div className={`${LABEL_MONO} mb-2.5`}>Válasz hossza</div>
            <Segmented
              id="voice-length"
              label="Válasz hossza"
              value={String(length)}
              onChange={(v) => onLength(Number(v))}
              options={LENGTHS.map((l, i) => ({ value: String(i), label: l }))}
            />
          </div>
        </div>

        {/* Preview */}
        <div className="rounded-md border border-border-strong bg-page-bg p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-tone">
              Így válaszolna egy új érdeklődőnek
            </span>
            <SampleTag>Mintaszöveg</SampleTag>
          </div>
          <Typewriter text={text} />
        </div>
      </div>

      <p className="mt-5 text-[12px] leading-relaxed text-fg-faint">
        A minták előre megírt szövegek, nem valódi ügynök-válaszok.
      </p>
    </div>
  );
}

/** Re-types `text` whenever it changes. The full text reserves the height, so nothing below moves. */
function Typewriter({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(text.length);

  useEffect(() => {
    if (reduce) {
      setShown(text.length);
      return;
    }
    const total = text.length;
    const step = Math.max(1, Math.ceil(total / 64));
    let i = 0;
    setShown(0);
    const id = window.setInterval(() => {
      i = Math.min(total, i + step);
      setShown(i);
      if (i >= total) window.clearInterval(id);
    }, 18);
    return () => window.clearInterval(id);
  }, [text, reduce]);

  return (
    <p className="grid text-[15px] leading-relaxed text-fg">
      <span className="sr-only" aria-live="polite">
        {text}
      </span>
      <span className="invisible col-start-1 row-start-1" aria-hidden="true">
        {text}
      </span>
      <span className="fx-caret col-start-1 row-start-1" aria-hidden="true">
        {text.slice(0, shown)}
      </span>
    </p>
  );
}

function DraftDetail({ onDiscard }: { onDiscard: () => void }) {
  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center p-8 text-center md:p-10">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-dashed dash-b-strong text-fg-dim">
        <Plus className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
      </div>
      <div className="font-display text-2xl text-fg">Ez a profil még üres</div>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-fg-dim">
        Külön arculat egy másik vállalkozáshoz vagy termékhez. A kitöltés a szerkesztő indulásával lesz elérhető.
        Profilonként 15 000 Ft / hó.
      </p>
      <button type="button" onClick={onDiscard} className={`${BTN_SECONDARY_SM} mt-6`}>
        Piszkozat elvetése
      </button>
    </div>
  );
}

function InfoCell({ index, title, description }: { index: string; title: string; description: string }) {
  return (
    <div className="fx-spot group flex min-h-[160px] flex-col gap-3 bg-surface p-6">
      <div className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-fg-dim transition-colors duration-300 group-hover:text-accent-tone">
        {index}
      </div>
      <h3 className="type-h3 leading-tight text-fg">{title}</h3>
      <p className="text-sm leading-relaxed text-fg-dim">{description}</p>
    </div>
  );
}
