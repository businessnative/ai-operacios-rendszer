"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedSafe as useReducedMotion } from "../../components/fx/use-reduced";
import { submitLead } from "../../lib/lead";
import { fxWords } from "../../components/fx/words";
import { Scramble } from "../../components/fx/scramble";
import { Field, TextareaField } from "../../components/forms/field";
import { AlertIcon, OptionGroup } from "../../components/forms/options";
import {
  AnswerSummary,
  Arrow,
  ProgressRail,
  StepHeading,
  StepStage,
  SubmitButton,
  useAfterSuccess,
  type SummaryGroup,
} from "../../components/forms/flow";
import { ThanksCard } from "../../components/forms/thanks-card";

// ─── Types ───────────────────────────────────────────────────────────────────

interface FormData {
  // 1. lépés
  nev: string;
  email: string;
  // 2. lépés
  vallalkozas: string;
  szakterulet: string;
  // 3. lépés
  kihivas: string;
  probalkozas: string;
  // 4. lépés
  kapacitas: string;
  keret: string;
  honnan: string;
}

// Szekció-feliratok — a /kapcsolat blokk-fejlécei (01–03) ugyanezt a
// szóhasználatot követik. A felirat CSS-ből uppercase-elve jelenik meg, ezért
// a forrásban címsoros írásmóddal tartjuk, és a két oldal szövege egyezik.
// A /kerdoiv negyedik, "Részletek" lépése a /kapcsolaton a "Helyzet" blokk
// része (egylapos vs lépcsős elrendezés — szándékos aszimmetria).
const STEPS = [
  { label: "Rólad", num: 1 },
  { label: "A vállalkozásod", num: 2 },
  { label: "A helyzeted", num: 3 },
  { label: "Részletek", num: 4 },
] as const;

const KAPACITAS_OPTIONS = [
  "Most nincs rá kapacitásom",
  "Heti 2-3 óra",
  "Heti 5-10 óra",
  "Heti 10 óránál több",
] as const;

const KERET_OPTIONS = [
  "Még nincs rá keretem",
  "100-300 ezer Ft / hó",
  "300-800 ezer Ft / hó",
  "800 ezer Ft / hó felett",
] as const;

/*
 * Két párhuzamos megkereső-útvonal van, szándékosan:
 *   /kerdoiv   — ez az oldal: ugyanazt a 9 mezőt gyűjti négy lépésben,
 *                lépésenkénti validálással. A langyosabb érdeklődőnek, akit a
 *                kis lépések visznek végig; a foglalás itt csak ajánlott a
 *                köszönő képernyőn.
 *   /kapcsolat — ugyanezt egylapos űrlapon. Aki kész azonnal beküldeni, és a
 *                beküldés után rögtön időpontot foglal.
 * A két oldal opció-listáinak és mező-szövegeinek EGYEZNIE kell. Ha itt
 * módosítasz egy közös mezőt, igazítsd a /kapcsolat megfelelőjét is.
 */


// ─── Részkomponensek ──────────────────────────────────────────────────────────
// A mezők, a választókártyák, a folyamatjelző és a lépésváltás közös
// komponensek (components/forms/*) — a /kapcsolat ugyanezeket használja, így a
// két oldal mezőnyelve bájtra egyezik.

const EASE = [0.22, 1, 0.36, 1] as const;

// ─── Főkomponens ────────────────────────────────────────────────────────────

export default function KerdoivPage() {
  const [step, setStep] = React.useState(1);
  const [submitted, setSubmitted] = React.useState(false);
  const [sending, setSending] = React.useState(false);
  const [sendError, setSendError] = React.useState("");
  // Csak megjelenítés: merre csúszik a lépés (előre / vissza).
  const [direction, setDirection] = React.useState<1 | -1>(1);
  const reduce = useReducedMotion();
  const [form, setForm] = React.useState<FormData>({
    nev: "",
    email: "",
    vallalkozas: "",
    szakterulet: "",
    kihivas: "",
    probalkozas: "",
    kapacitas: "",
    keret: "",
    honnan: "",
  });

  function set<K extends keyof FormData>(key: K) {
    return (v: string) => setForm((prev) => ({ ...prev, [key]: v }));
  }

  const currentStep = STEPS[step - 1];

  // Lépésenkénti kötelező mezők — addig nem enged tovább, amíg ki nincs töltve.
  const stepValid =
    step === 1
      ? form.nev.trim() !== "" && form.email.trim() !== ""
      : step === 2
        ? form.szakterulet.trim() !== ""
        : step === 3
          ? form.kihivas.trim() !== ""
          : step === 4
            ? form.kapacitas !== "" && form.keret !== ""
            : true;

  // A folyamatjelző aktuális szegmense azt mutatja, mennyi van kész az ÉPPEN
  // látott lépés kötelező mezőiből — amikor megtelik, lehet továbblépni.
  const requiredOfStep: string[] =
    step === 1
      ? [form.nev, form.email]
      : step === 2
        ? [form.szakterulet]
        : step === 3
          ? [form.kihivas]
          : [form.kapacitas, form.keret];
  const stepFill =
    requiredOfStep.filter((v) => v.trim() !== "").length / requiredOfStep.length;

  async function handleNext(e: React.FormEvent) {
    e.preventDefault();
    if (step < STEPS.length) {
      setDirection(1);
      setStep((s) => s + 1);
      return;
    }
    // `submitted`: a köszönő kártya a gomb pipája után jelenik meg, addig az
    // űrlap még a képernyőn van — második beküldés ne mehessen ki.
    if (sending || submitted) return;
    setSending(true);
    setSendError("");
    const honeypot =
      (e.currentTarget as HTMLFormElement).querySelector<HTMLInputElement>("#website")?.value ?? "";
    const result = await submitLead({
      source: "kerdoiv",
      name: form.nev,
      email: form.email,
      company: form.vallalkozas,
      sector: form.szakterulet,
      challenge: form.kihivas,
      tried: form.probalkozas,
      capacity: form.kapacitas,
      budget: form.keret,
      heardFrom: form.honnan,
      website: honeypot,
    });
    setSending(false);
    if (result.ok) setSubmitted(true);
    else setSendError(result.error);
  }

  function handleBack() {
    setDirection(-1);
    setStep((s) => Math.max(1, s - 1));
  }

  // Az összefoglalóból egy már kitöltött, korábbi lépés újranyitható.
  function handleEdit(target: number) {
    if (target >= step || sending || submitted) return;
    setDirection(-1);
    setStep(target);
  }

  // Szövegdobozban az Enter sortörés; a Ctrl/⌘ + Enter lép tovább — de csak
  // akkor, ha a Tovább gomb is aktív (ugyanaz a feltétel).
  function continueFromTextarea(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key !== "Enter" || !(e.metaKey || e.ctrlKey)) return;
    e.preventDefault();
    if (stepValid && !sending && !submitted) e.currentTarget.form?.requestSubmit();
  }

  // A sikeres beküldés után a gomb pipája még kirajzolódik, csak utána vált a
  // nézet a köszönő kártyára (tisztán megjelenítési késleltetés).
  const showThanks = useAfterSuccess(submitted);

  const summary: SummaryGroup[] = [
    {
      step: 1,
      title: STEPS[0].label,
      rows: [
        { label: "Neved", value: form.nev },
        { label: "Email-címed", value: form.email },
      ],
    },
    {
      step: 2,
      title: STEPS[1].label,
      rows: [
        { label: "Vállalkozásod neve vagy weboldala", value: form.vallalkozas },
        { label: "Mivel foglalkozol?", value: form.szakterulet },
      ],
    },
    {
      step: 3,
      title: STEPS[2].label,
      rows: [
        { label: "Hol segítene a legtöbbet egy AI csapat?", value: form.kihivas },
        { label: "Próbáltál már korábban megoldást erre?", value: form.probalkozas },
      ],
    },
    {
      step: 4,
      title: STEPS[3].label,
      rows: [
        { label: "Mennyi időt tudsz erre szánni?", value: form.kapacitas },
        { label: "Milyen keretben gondolkodsz havonta?", value: form.keret },
        { label: "Honnan hallottál rólunk?", value: form.honnan },
      ],
    },
  ];

  if (showThanks) {
    return (
      <section className="relative py-24 md:py-32">
        <ThanksCard />
      </section>
    );
  }

  return (
    <section className="relative py-16 md:py-24">
      {/* Asztali nézetben az összefoglaló a cím mellett indul és a görgetést
          követi; mobilon az űrlap alatt áll. */}
      <div className="mx-auto grid max-w-5xl items-start gap-x-16 gap-y-10 px-6 lg:grid-cols-[minmax(0,32rem)_minmax(0,22rem)] lg:justify-between">
        <div className="max-w-lg lg:col-start-1 lg:row-start-1">
          {/* Vissza a főoldalra */}
          <a
            href="/"
            className="nav-link inline-flex items-center gap-2 font-mono text-[12px] font-bold tracking-[0.18em] uppercase text-fg-faint hover:text-fg-muted transition-colors mb-10"
          >
            ← Főoldal
          </a>

          {/* Bevezető — Newsreader cím, nem dőlt, nem bold. */}
          <div
            data-fx="up"
            className="font-mono text-[12px] font-bold tracking-[0.18em] uppercase text-fg-faint mb-6"
          >
            <Scramble text="Kérdőív" />
          </div>
          <h1 data-fx="words" className="type-h1 text-fg mb-5">
            {fxWords("Mondd el, hol tartasz — a többit átbeszéljük.")}
          </h1>
          <p data-fx="up" className="type-body text-fg-muted mb-4">
            Négy rövid lépés, nagyjából két perc. A válaszaidból látjuk, van-e
            értelme leülnünk beszélgetni.
          </p>
          <p data-fx="up" className="font-sans text-[15px] text-fg-dim leading-relaxed">
            Nem ígérünk csodát: csak azt vállaljuk, amit írásban is rögzíteni
            tudunk. Ha most nem mi vagyunk a jó megoldás, azt is kimondjuk.
          </p>
        </div>

        <div data-fx="up" className="lg:col-start-1 lg:row-start-2">
          {/* Folyamatjelző — szegmensenként egy lépés; az aktuális szegmens a
              lépés kitöltöttségével telik. */}
          <ProgressRail
            className="mb-8"
            steps={STEPS.map((s) => s.label)}
            current={step}
            fill={stepFill}
          />

          {/* Kártya — egyetlen, fókuszált panel; árnyék nélkül, csak border. */}
          <form
            onSubmit={handleNext}
            className="fx-spot border border-border rounded-md p-6 sm:p-8 md:p-10 flex flex-col gap-6 [--fx-r:460px]"
          >
            <StepStage stepKey={step} direction={direction}>
              <div className="flex flex-col gap-6">
                <div>
                  <div className="font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-accent-tone mb-2">
                    {String(currentStep.num).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}
                  </div>
                  <StepHeading className="type-h3 text-fg">{currentStep.label}</StepHeading>
                </div>

                {/* 1. lépés — Rólad */}
                {step === 1 && (
                  <>
                    <Field
                      id="kf-nev"
                      label="Neved"
                      required
                      autoComplete="name"
                      value={form.nev}
                      onChange={set("nev")}
                      placeholder="Teljes neved"
                    />
                    <Field
                      id="kf-email"
                      label="Email-címed"
                      type="email"
                      required
                      autoComplete="email"
                      inputMode="email"
                      value={form.email}
                      onChange={set("email")}
                      placeholder="nev@example.hu"
                    />
                  </>
                )}

                {/* 2. lépés — Vállalkozás */}
                {step === 2 && (
                  <>
                    <Field
                      id="kf-vallalkozas"
                      label="Vállalkozásod neve vagy weboldala"
                      autoComplete="organization"
                      value={form.vallalkozas}
                      onChange={set("vallalkozas")}
                      placeholder="Pl. Példa Kft. vagy pelda.hu"
                    />
                    <Field
                      id="kf-szakterulet"
                      label="Mivel foglalkozol?"
                      required
                      value={form.szakterulet}
                      onChange={set("szakterulet")}
                      placeholder="Pl. fotós, tanácsadó, terapeuta, könyvelő, oktató…"
                    />
                  </>
                )}

                {/* 3. lépés — Helyzet */}
                {step === 3 && (
                  <>
                    <TextareaField
                      id="kf-kihivas"
                      label="Hol segítene a legtöbbet egy AI csapat?"
                      required
                      value={form.kihivas}
                      onChange={set("kihivas")}
                      onKeyDown={continueFromTextarea}
                      placeholder="Pl. ügyfélszerzés, ügyfélkiszolgálás, háttérmunka — mi viszi el a legtöbb időt?"
                    />
                    <TextareaField
                      id="kf-probalkozas"
                      label="Próbáltál már korábban megoldást erre?"
                      value={form.probalkozas}
                      onChange={set("probalkozas")}
                      onKeyDown={continueFromTextarea}
                      placeholder="Pl. ChatGPT, automatizálás, külsős segítség — vagy még semmit"
                    />
                  </>
                )}

                {/* 4. lépés — Részletek */}
                {step === 4 && (
                  <>
                    <OptionGroup
                      label="Mennyi időt tudsz erre szánni?"
                      options={KAPACITAS_OPTIONS}
                      value={form.kapacitas}
                      onChange={set("kapacitas")}
                      required
                    />
                    <OptionGroup
                      label="Milyen keretben gondolkodsz havonta?"
                      options={KERET_OPTIONS}
                      value={form.keret}
                      onChange={set("keret")}
                      required
                    />
                    <Field
                      id="kf-honnan"
                      label="Honnan hallottál rólunk?"
                      value={form.honnan}
                      onChange={set("honnan")}
                      placeholder="Pl. Google, ismerős ajánlása, YouTube…"
                    />
                  </>
                )}
              </div>
            </StepStage>

            {/* Halk segédszöveg: ha a lépés kötelező mezője még üres, jelezzük,
                miért nem aktív a gomb — guru-mentes, segítő hangnem; párhuzamos
                a /kapcsolat radio-hibajelzésével. A hely mindig foglalt, így a
                gombsor nem ugrik, amikor a szöveg eltűnik. */}
            <div className="-mt-1 min-h-[2.6rem] sm:min-h-[1.3rem]">
              <AnimatePresence mode="wait" initial={false}>
                {!stepValid ? (
                  <motion.p
                    key={step === 4 ? "pick" : "fill"}
                    initial={reduce ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="font-sans text-[13px] text-fg-dim leading-relaxed"
                  >
                    {step === 4
                      ? "A továbblépéshez válassz mindkét kérdésnél egy lehetőséget."
                      : "Töltsd ki a csillaggal jelölt mezőt, és mehetsz is tovább."}
                  </motion.p>
                ) : (
                  <motion.p
                    key="ready"
                    initial={reduce ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="hidden md:block font-mono text-[10px] tracking-[0.14em] uppercase text-fg-faint leading-relaxed"
                  >
                    {step === 3 ? "Ctrl + Enter a folytatáshoz" : "Enter a folytatáshoz"}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Honeypot — rejtett mező, csak a botok töltik ki. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="website">Weboldal</label>
              <input id="website" tabIndex={-1} autoComplete="off" defaultValue="" />
            </div>

            {sendError ? (
              <motion.p
                role="alert"
                aria-live="assertive"
                initial={reduce ? false : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="ff-alert"
                >
                <AlertIcon />
                <span>{sendError}</span>
                </motion.p>
            ) : null}

            {/* Navigáció */}
            <div className="flex items-center justify-between pt-2">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="group -ml-2 inline-flex min-h-11 items-center gap-2 px-2 font-mono text-[12px] font-bold tracking-[0.18em] uppercase text-fg-muted hover:text-fg transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tone"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1"
                  >
                    ←
                  </span>
                  Vissza
                </button>
              ) : (
                <span />
              )}
              <SubmitButton
                state={submitted ? "done" : sending ? "busy" : "idle"}
                disabled={!stepValid}
                labelKey={step < STEPS.length ? "next" : "send"}
                label={
                  step < STEPS.length ? (
                    <>
                      Tovább <Arrow />
                    </>
                  ) : (
                    <>
                      Kérdőív beküldése <Arrow />
                    </>
                  )
                }
                busyLabel="Küldés…"
              />
            </div>
          </form>
        </div>

        {/* Összefoglaló — a válaszokból áll össze, ahogy haladsz. */}
        <div
          data-fx="up"
          className="lg:sticky lg:top-28 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:mt-[4.5rem]"
        >
          <AnswerSummary
            eyebrow="Összefoglaló"
            title="A válaszaid"
            note="Beküldéskor ezeket a válaszokat kapjuk meg."
            groups={summary}
            current={step}
            onEdit={handleEdit}
          />
        </div>
      </div>
    </section>
  );
}
