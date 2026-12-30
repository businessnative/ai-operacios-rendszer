"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedSafe as useReducedMotion } from "../../components/fx/use-reduced";
import { cn } from "../../components/ui/cn";
import { Button } from "../../components/ui/button";
import { BOOKING_URL, submitLead } from "../../lib/lead";
import { copy } from "../../lib/copy";
import { fxWords } from "../../components/fx/words";
import { Scramble } from "../../components/fx/scramble";
import { Field, TextareaField } from "../../components/forms/field";
import { AlertIcon, OptionGroup } from "../../components/forms/options";
import { Arrow, SubmitButton, Ticker, useAfterSuccess } from "../../components/forms/flow";
import { ThanksCard } from "../../components/forms/thanks-card";

/*
 * Két párhuzamos megkereső-útvonal van, szándékosan:
 *   /kapcsolat — egylapos űrlap. Aki kész azonnal beküldeni mindent
 *                (alacsony súrlódás).
 *   /kerdoiv   — ugyanazokat a mezőket gyűjti négy lépésben, lépésenkénti
 *                validálással. A langyosabb érdeklődőnek, akit a kis lépések
 *                visznek végig.
 * Mindkettő ugyanazt a 9 mezőt gyűjti és ugyanarra az időpontfoglalóra mutat,
 * ezért az opció-listáknak és a mezők szövegének EGYEZNIE kell a két oldalon.
 * A beküldés utáni lezáró élmény is egyezik: mindkettő ugyanazt a köszönő-
 * kártyát mutatja (mono-eyebrow + Newsreader cím + szöveg + foglaló-
 * gomb), a foglalás ajánlott, nem kényszerített. Ha itt módosítasz egy közös
 * mezőt vagy a köszönő-kártyát, igazítsd a /kerdoiv megfelelőjét is.
 */


const capacityOptions = [
  "Most nincs rá kapacitásom",
  "Heti 2-3 óra",
  "Heti 5-10 óra",
  "Heti 10 óránál több",
];

const budgetOptions = [
  "Még nincs rá keretem",
  "100-300 ezer Ft / hó",
  "300-800 ezer Ft / hó",
  "800 ezer Ft / hó felett",
];

const EASE = [0.22, 1, 0.36, 1] as const;

// A foglalás menete — a jobb oldali kártya ezt a három lépést mutatja.
const bookingSteps = [
  "Kiválasztasz egy szabad időpontot a naptárban.",
  "Megadod a neved és az e-mail-címed.",
  "30 percben átbeszéljük a helyzeted.",
];

/** Blokk-fejléc: sorszám + cím, és egy pipa, amely kirajzolódik, amikor a
 *  blokk minden kötelező mezője megvan. A mezők, a választókártyák és a
 *  beküldőgomb közös komponensek (components/forms/*). */
function BlockLegend({ children, done }: { children: React.ReactNode; done: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4" data-ready={done}>
      <div
        className={cn(
          "font-mono text-[12px] font-bold tracking-[0.18em] uppercase transition-colors duration-300",
          done ? "text-fg" : "text-fg-dim",
        )}
      >
        {children}
      </div>
      <svg className="fr-check" width="16" height="16" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path
          d="M2.4 6.4l2.4 2.3 4.8-5.4"
          pathLength={1}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {done ? <span className="sr-only">Kész</span> : null}
    </div>
  );
}

export default function KapcsolatPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    sector: "",
    challenge: "",
    tried: "",
    capacity: "",
    budget: "",
    source: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [honeypot, setHoneypot] = useState("");
  // A két választós csoport (kapacitás, keret) nem natívan validált — beküldéskor
  // jelezzük, ha valamelyik kimaradt.
  const [radioError, setRadioError] = useState(false);

  const update = (key: string, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const reduce = useReducedMotion();

  // Megjelenítés: melyik blokk kötelező mezői vannak már meg (a folyamatjelző
  // és a blokk-pipák ebből dolgoznak — a beküldés feltételein nem változtat).
  const filled = (v: string) => v.trim() !== "";
  const blocks = [
    [form.name, form.email],
    [form.sector],
    [form.challenge, form.capacity, form.budget],
  ].map((fields) => fields.filter(filled).length / fields.length);
  const requiredTotal = 6;
  const requiredDone = [
    form.name,
    form.email,
    form.sector,
    form.challenge,
    form.capacity,
    form.budget,
  ].filter(filled).length;
  const requiredLeft = requiredTotal - requiredDone;

  // A sikeres beküldés után a gomb pipája még kirajzolódik, csak utána vált a
  // nézet a köszönő kártyára (tisztán megjelenítési késleltetés).
  const showThanks = useAfterSuccess(submitted);

  // Beküldés utáni köszönő-kártya — szándékosan azonos a /kerdoiv lezáró
  // élményével (közös komponens: components/forms/thanks-card.tsx).
  // A foglalás ajánlott, nem automatikus redirekt: a felhasználó kap egy
  // megerősítést, és maga dönt a foglalásról.
  if (showThanks) {
    return (
      <div className="min-h-screen bg-page-bg py-24 md:py-32">
        <ThanksCard />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-page-bg">
      {/* Vissza a főoldalra */}
      <div className="mx-auto max-w-6xl px-6 pt-12 md:pt-16">
        <a
          href="/"
          className="nav-link inline-flex items-center gap-2 font-mono text-[12px] font-bold tracking-[0.18em] uppercase text-fg-faint hover:text-fg-muted transition-colors"
        >
          ← Főoldal
        </a>
      </div>

      {/* Két út egymás mellett: megírod (űrlap) vagy megbeszéljük (foglalás).
          Asztali nézetben a foglaló kártya a cím mellett indul és a görgetést
          követi; mobilon a bevezető után, az űrlap előtt áll. */}
      <div className="mx-auto grid max-w-6xl items-start gap-x-12 gap-y-8 px-6 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,21rem)]">
        <div className="max-w-2xl lg:col-start-1 lg:row-start-1">
          {/* Cím — Newsreader 400, soha nem dőlt, soha nem bold. */}
          <div
            data-fx="up"
            className="font-mono text-[12px] font-bold tracking-[0.18em] uppercase text-fg-faint mb-6"
          >
            <Scramble text="Konzultáció" />
          </div>
          <h1 data-fx="words" className="type-h1 text-fg mb-5">
            {fxWords("Beszéljük át, hol segít a legtöbbet egy AI csapat.")}
          </h1>
          <p data-fx="up" className="type-body text-fg-muted mb-4">
            Néhány kérdés a vállalkozásodról, hogy a konzultáción már a te
            helyzetedről beszélhessünk. A beküldés után rögtön foglalhatsz is
            időpontot.
          </p>
          <p data-fx="up" className="font-sans text-[15px] text-fg-dim leading-relaxed lg:mb-4">
            A konzultáció arról szól, van-e értelme együtt dolgoznunk — nem az
            eladásról. Ha most nem mi vagyunk a jó megoldás, azt is kimondjuk.
          </p>
        </div>

        {/* ── Egyik út — írásban ── */}
        <section
          data-fx="up"
          aria-labelledby="kapcsolat-form-title"
          className="fx-spot rounded-md border border-border p-6 sm:p-8 md:p-10 [--fx-r:520px] order-last lg:order-none lg:col-start-1 lg:row-start-2"
        >
          <div className="mb-8 flex items-center gap-2.5">
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent-tone" />
            <h2 id="kapcsolat-form-title" className="font-sans leading-none">
              <span className="font-mono text-[12px] font-bold tracking-[0.18em] uppercase text-fg-muted">
                Írásban
              </span>
            </h2>
          </div>

          {/* Egy oldal, három logikai blokk — a hairline-szabályok rendezik. */}
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              // `submitted`: a köszönő kártya a gomb pipája után jelenik meg,
              // addig az űrlap még a képernyőn van — második beküldés ne
              // mehessen ki.
              if (sending || submitted) return;
              // A natív required a szöveges mezőket megfogja; a két választós
              // csoport rejtett rádiógombokra épül, ezért azokat itt ellenőrizzük.
              if (!form.capacity || !form.budget) {
                setRadioError(true);
                return;
              }
              setSending(true);
              setSendError("");
              const result = await submitLead({
                source: "kapcsolat",
                name: form.name,
                email: form.email,
                company: form.company,
                sector: form.sector,
                challenge: form.challenge,
                tried: form.tried,
                capacity: form.capacity,
                budget: form.budget,
                heardFrom: form.source,
                website: honeypot,
              });
              setSending(false);
              if (result.ok) setSubmitted(true);
              else setSendError(result.error);
            }}
            className="flex flex-col"
          >
            {/* ── Blokk 1 — Rólad ── */}
            <fieldset className="flex flex-col gap-6 border-t border-border-strong pt-8">
              <legend className="sr-only">Alapadatok</legend>
              <BlockLegend done={blocks[0] === 1}>01 — Rólad</BlockLegend>

              <Field
                id="name"
                label="Neved"
                required
                autoComplete="name"
                value={form.name}
                onChange={(v) => update("name", v)}
                placeholder="Teljes neved"
              />

              <Field
                id="email"
                label="Email-címed"
                type="email"
                required
                autoComplete="email"
                inputMode="email"
                value={form.email}
                onChange={(v) => update("email", v)}
                placeholder="nev@example.hu"
              />
            </fieldset>

            {/* ── Blokk 2 — A vállalkozásod ── */}
            <fieldset className="flex flex-col gap-6 border-t border-border-strong pt-8 mt-10">
              <legend className="sr-only">A vállalkozásod</legend>
              <BlockLegend done={blocks[1] === 1}>02 — A vállalkozásod</BlockLegend>

              <Field
                id="company"
                label="Vállalkozásod neve vagy weboldala"
                autoComplete="organization"
                value={form.company}
                onChange={(v) => update("company", v)}
                placeholder="Pl. Példa Kft. vagy pelda.hu"
              />

              <Field
                id="sector"
                label="Mivel foglalkozol?"
                required
                value={form.sector}
                onChange={(v) => update("sector", v)}
                placeholder="Pl. fotós, tanácsadó, terapeuta, könyvelő, oktató…"
              />
            </fieldset>

            {/* ── Blokk 3 — A helyzeted ── */}
            <fieldset className="flex flex-col gap-6 border-t border-border-strong pt-8 mt-10">
              <legend className="sr-only">A helyzeted</legend>
              <BlockLegend done={blocks[2] === 1}>03 — A helyzeted</BlockLegend>

              <TextareaField
                id="challenge"
                label="Hol segítene a legtöbbet egy AI csapat?"
                required
                value={form.challenge}
                onChange={(v) => update("challenge", v)}
                placeholder="Pl. ügyfélszerzés, ügyfélkiszolgálás, háttérmunka — mi viszi el a legtöbb időt?"
              />

              <TextareaField
                id="tried"
                label="Próbáltál már korábban megoldást erre?"
                value={form.tried}
                onChange={(v) => update("tried", v)}
                placeholder="Pl. ChatGPT, automatizálás, külsős segítség — vagy még semmit"
              />

              <OptionGroup
                label="Mennyi időt tudsz erre szánni?"
                options={capacityOptions}
                value={form.capacity}
                onChange={(v) => {
                  update("capacity", v);
                  setRadioError(false);
                }}
                required
                error={radioError && !form.capacity}
              />

              <OptionGroup
                label="Milyen keretben gondolkodsz havonta?"
                options={budgetOptions}
                value={form.budget}
                onChange={(v) => {
                  update("budget", v);
                  setRadioError(false);
                }}
                required
                error={radioError && !form.budget}
              />

              <AnimatePresence initial={false}>
                {radioError && (!form.capacity || !form.budget) && (
                  <motion.p
                    role="alert"
                    initial={reduce ? false : { opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    className="ff-msg -mt-2 !pt-0"
                  >
                    <AlertIcon />
                    <span>
                      Kérlek, válassz mindkét kérdésnél egy lehetőséget a beküldés
                      előtt.
                    </span>
                  </motion.p>
                )}
              </AnimatePresence>

              <Field
                id="source"
                label="Honnan hallottál rólunk?"
                value={form.source}
                onChange={(v) => update("source", v)}
                placeholder="Pl. Google, ismerős ajánlása, YouTube…"
              />
            </fieldset>

            {/* Honeypot — rejtett mező, csak a botok töltik ki. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="website">Weboldal</label>
              <input
                id="website"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            {/* Hol tart az űrlap — blokkonként egy szegmens, a kötelező mezők
                arányában telik. Szöveg is kíséri, nem csak a sáv. */}
            <div className="mt-12">
              <div className="fp-rail" aria-hidden="true">
                {blocks.map((f, i) => (
                  <span
                    key={i}
                    className="fp-seg"
                    data-state={f === 1 ? "done" : "current"}
                    style={{ "--f": f } as React.CSSProperties}
                  />
                ))}
              </div>
              <p className="mt-3 font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-fg-dim">
                <span className={requiredLeft === 0 ? "text-accent-tone" : "text-fg"}>
                  <Ticker value={requiredDone} />
                </span>
                /{requiredTotal} kötelező mező kitöltve
              </p>
            </div>

            {sendError ? (
              <motion.p
                role="alert"
                aria-live="assertive"
                initial={reduce ? false : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="ff-alert mt-6"
                >
                <AlertIcon />
                <span>{sendError}</span>
                </motion.p>
            ) : null}

            {/* Beküldés — a megosztott Button-re épül (SubmitButton), hogy a
                /kerdoiv fő CTA-jával egyezzen a betűvastagság, a fókuszgyűrű
                és a padding. A küldés állapota a gombon belül látszik. */}
            <SubmitButton
              state={submitted ? "done" : sending ? "busy" : "idle"}
              className={cn("w-full", sendError ? "mt-4" : "mt-6")}
              label={
                <>
                  Beküldöm <Arrow />
                </>
              }
              busyLabel="Küldés…"
            />

            <p className="text-center font-sans text-[13px] text-fg-dim mt-4 leading-relaxed">
              Az adataidat bizalmasan kezeljük, és csak a konzultáció
              előkészítéséhez használjuk.
            </p>
          </form>
        </section>

        {/* ── Másik út — élőben (Cal.com foglalás) ── */}
        <aside
          data-fx="up"
          aria-labelledby="kapcsolat-booking-title"
          className="lg:sticky lg:top-28 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:mt-12"
        >
          <div className="group fx-spot rounded-md border border-border-strong bg-surface p-6 md:p-7">
            <div className="relative z-[3]">
              <div className="mb-5 flex items-center gap-2.5">
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent-tone" />
                <span className="font-mono text-[12px] font-bold tracking-[0.18em] uppercase text-fg-muted">
                  {copy.kapcsolat.calcom.eyebrow}
                </span>
              </div>
              <h2 id="kapcsolat-booking-title" className="type-h3 text-fg mb-3">
                Beszéljünk élőben
              </h2>
              <p className="font-sans text-[15px] text-fg-muted leading-relaxed">
                {copy.kapcsolat.calcom.description}
              </p>

              {/* A foglalás menete: a vonal a kártya fölött járva végigfut a
                  három lépésen. */}
              <ol className="relative mt-6 flex flex-col gap-4">
                <span
                  aria-hidden="true"
                  className="absolute left-[0.6875rem] top-3 bottom-3 w-px bg-border-strong"
                />
                <span
                  aria-hidden="true"
                  className="absolute left-[0.6875rem] top-3 bottom-3 w-px origin-top scale-y-0 bg-accent-tone transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 group-focus-within:scale-y-100 motion-reduce:transition-none"
                />
                {bookingSteps.map((text, i) => (
                  <li key={text} className="relative flex items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      data-on={i === 0 ? "" : undefined}
                      className="fo-step flex h-[1.4375rem] w-[1.4375rem] shrink-0 items-center justify-center rounded-full border bg-surface font-mono text-[10px] font-bold"
                    >
                      {i + 1}
                    </span>
                    <span className="pt-px text-[14px] leading-snug text-fg-muted">{text}</span>
                  </li>
                ))}
              </ol>

              <Button asChild variant="secondary" size="md" className="mt-7 w-full">
                <a href={BOOKING_URL}>
                  Időpontot foglalok <Arrow />
                </a>
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
