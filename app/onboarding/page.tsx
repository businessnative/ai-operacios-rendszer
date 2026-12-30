"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedSafe as useReducedMotion } from "../../components/fx/use-reduced";
import {
  Building2,
  Globe,
  Bot,
  Radar,
  MessageSquare,
  BarChart3,
  ArrowRight,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import { Field, SelectField, TextareaField } from "@/components/forms/field";
import { CheckGlyph, Chip } from "@/components/forms/options";
import {
  AnswerSummary,
  ProgressRail,
  StepHeading,
  StepStage,
  SuccessMark,
  type SummaryGroup,
} from "@/components/forms/flow";

// ── Types ────────────────────────────────────────────────────────────────────

type Step = 1 | 2 | 3 | 4;

interface Profile {
  name: string;
  sector: string;
  description: string;
  voice: string[];
  audience: string;
  url: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

// A folyamatjelző feliratai (a négy lépés rövid neve).
const STEP_LABELS = ["Indulás", "Profil", "Google-fiók", "Első ügynök"] as const;

// ── Shared button looks ──────────────────────────────────────────────────────

const primaryBtn =
  "group btn-premium btn-premium-primary rounded-btn inline-flex items-center justify-center gap-2 h-12 px-6 bg-accent text-accent-fg font-mono text-xs uppercase tracking-[0.22em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tone focus-visible:ring-offset-2 focus-visible:ring-offset-page-bg disabled:opacity-40 disabled:pointer-events-none";

const backBtn =
  "group btn-premium btn-premium-secondary rounded-btn inline-flex items-center gap-2 h-12 px-5 border border-border-strong text-fg-muted text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tone focus-visible:ring-offset-2 focus-visible:ring-offset-page-bg";

const quietBtn =
  "fx-link inline-flex min-h-11 items-center text-fg-dim hover:text-fg-muted text-sm transition-colors focus-visible:outline-none focus-visible:text-fg";

function BackArrow() {
  return (
    <ArrowLeft
      size={16}
      aria-hidden="true"
      className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1"
    />
  );
}

// ── Shared icon wrapper ───────────────────────────────────────────────────────
// A ring draws round the icon each time a step arrives.

function IconCircle({ children }: { children: React.ReactNode }) {
  return (
    <div
      data-fx="fade"
      className="relative w-14 h-14 rounded-full border border-border flex items-center justify-center mb-6 text-fg-muted"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 56 56"
        fill="none"
        className="pointer-events-none absolute -inset-px h-[calc(100%+2px)] w-[calc(100%+2px)] -rotate-90 text-accent-tone opacity-70"
      >
        <circle
          className="fx-draw"
          pathLength={1}
          cx="28"
          cy="28"
          r="27.5"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
      {children}
    </div>
  );
}

// ── Step 1 — Welcome ─────────────────────────────────────────────────────────

function WelcomeStep({ onNext }: { onNext: () => void }) {
  const tasks = [
    {
      icon: <Building2 size={20} aria-hidden="true" />,
      title: "Vállalkozási profil",
      desc: "Szakterület, célközönség, hangnem",
    },
    {
      icon: <Globe size={20} aria-hidden="true" />,
      title: "Google fiók csatlakoztatás",
      desc: "Naptár, email, fájlok — egy kattintás",
    },
    {
      icon: <Bot size={20} aria-hidden="true" />,
      title: "Első ügynök kiválasztása",
      desc: "Indítsd el az első automatizációt",
    },
  ];

  return (
    <div className="w-full max-w-lg mx-auto flex flex-col items-center text-center">
      <IconCircle>
        {/* Gear/settings SVG */}
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      </IconCircle>

      <StepHeading as="h1" className="type-h3 text-fg mb-3">
        Üdvözlünk az Orma Studióban
      </StepHeading>
      <p className="text-sm text-fg-muted leading-relaxed mb-10 max-w-sm">
        Állítsd be a vállalkozásod profilját, hogy az AI ügynökeid tudják a
        hangnemed, a célközönséged és a munkamódszered.
      </p>

      {/* A három teendő egymás után érkezik, a következő lépések sorrendjében. */}
      <ol className="w-full flex flex-col gap-3 mb-10">
        {tasks.map((t, i) => (
          <li key={t.title} data-fx="up">
            <div className="fx-spot w-full border border-border rounded-md p-5 flex items-center gap-4 [--fx-r:300px]">
              <div className="relative z-[3] text-fg-dim shrink-0">{t.icon}</div>
              <div className="relative z-[3] text-left flex-1">
                <p className="text-sm font-semibold text-fg">{t.title}</p>
                <p className="text-xs text-fg-dim mt-0.5">{t.desc}</p>
              </div>
              <span
                aria-hidden="true"
                className="relative z-[3] font-mono text-[10px] tracking-[0.16em] text-fg-faint"
              >
                {String(i + 2).padStart(2, "0")}
              </span>
            </div>
          </li>
        ))}
      </ol>

      <button onClick={onNext} className={primaryBtn}>
        Kezdjük
        <ArrowRight size={16} aria-hidden="true" className="fx-arrow-x" />
      </button>
    </div>
  );
}

// ── Step 2 — Profile ─────────────────────────────────────────────────────────

const VOICE_TAGS = [
  "Professzionális",
  "Közvetlen",
  "Barátságos",
  "Szakértő",
  "Inspiráló",
  "Visszafogott",
];

function ProfileStep({
  profile,
  onChange,
  onBack,
  onNext,
}: {
  profile: Profile;
  onChange: (p: Profile) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  const reduce = useReducedMotion();
  const [customVoice, setCustomVoice] = useState("");

  const toggleVoice = (tag: string) => {
    const next = profile.voice.includes(tag)
      ? profile.voice.filter((v) => v !== tag)
      : [...profile.voice, tag];
    onChange({ ...profile, voice: next });
  };

  const addCustomVoice = () => {
    const val = customVoice.trim();
    if (val && !profile.voice.includes(val)) {
      onChange({ ...profile, voice: [...profile.voice, val] });
    }
    setCustomVoice("");
  };

  // A saját (kézzel hozzáadott) hangnemek is kapnak címkét, hogy látszódjon,
  // mi került a profilba — ugyanazzal a kapcsolóval ki is vehetők.
  const customVoices = profile.voice.filter((v) => !VOICE_TAGS.includes(v));

  return (
    <div className="w-full max-w-lg mx-auto">
      {/* Skip link */}
      <div className="flex justify-end mb-6">
        <button onClick={onNext} className={quietBtn}>
          Onboarding átugrása
        </button>
      </div>

      <div className="flex flex-col items-center text-center mb-8">
        <IconCircle>
          <Building2 size={24} aria-hidden="true" />
        </IconCircle>
        <StepHeading as="h1" className="type-h3 text-fg mb-2">
          Hozd létre a profilod
        </StepHeading>
        <p className="text-sm text-fg-muted">
          Ez határozza meg, hogyan dolgoznak az ügynökeid.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onNext();
        }}
        className="flex flex-col gap-5"
      >
        {/* Auto-fill */}
        <Field
          id="ob-url"
          dense
          type="url"
          label="Weboldal URL"
          value={profile.url}
          onChange={(v) => onChange({ ...profile, url: v })}
          placeholder="https://peldavallalkozas.hu"
          adornment={
            <span
              className="flex h-9 w-9 items-center justify-center text-fg-faint"
              style={{ pointerEvents: "none" }}
              aria-hidden="true"
            >
              <Sparkles size={16} />
            </span>
          }
        />

        {/* Business name */}
        <Field
          id="ob-name"
          dense
          required
          label="Vállalkozás neve"
          value={profile.name}
          onChange={(v) => onChange({ ...profile, name: v })}
          placeholder="Orma Studio Kft."
        />

        {/* Sector */}
        <SelectField
          id="ob-sector"
          dense
          label="Szakterület"
          value={profile.sector}
          onChange={(v) => onChange({ ...profile, sector: v })}
        >
          <option value="">Válassz szakterületet…</option>
          {BRAND.segments.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
          <option value="egyeb">Egyéb</option>
        </SelectField>

        {/* Description */}
        <TextareaField
          id="ob-description"
          dense
          label="Leírás"
          rows={3}
          value={profile.description}
          onChange={(v) => onChange({ ...profile, description: v })}
          placeholder="Mivel foglalkozol? Kik az ügyfeleid?"
        />

        {/* Voice tags */}
        <div role="group" aria-labelledby="ob-voice-label">
          <div
            id="ob-voice-label"
            className="font-mono text-[10.5px] font-medium tracking-[0.15em] text-fg-dim uppercase mb-2.5"
          >
            Hangnem
          </div>
          <div className="flex flex-wrap gap-2 mb-2.5">
            {VOICE_TAGS.map((tag) => (
              <Chip key={tag} pressed={profile.voice.includes(tag)} onClick={() => toggleVoice(tag)}>
                {tag}
              </Chip>
            ))}
            <AnimatePresence initial={false}>
              {customVoices.map((tag) => (
                <motion.span
                  key={tag}
                  initial={reduce ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="inline-flex"
                >
                  <Chip pressed onClick={() => toggleVoice(tag)}>
                    {tag}
                  </Chip>
                </motion.span>
              ))}
            </AnimatePresence>
          </div>
          {/* Custom voice input */}
          <div className="flex gap-2">
            <input
              type="text"
              aria-label="Saját hangnem"
              value={customVoice}
              onChange={(e) => setCustomVoice(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addCustomVoice();
                }
              }}
              placeholder="Saját hangnem…"
              className="ff-mini fx-field bg-transparent border rounded-btn h-11 px-3 text-fg text-[13px] flex-1 min-w-0 placeholder:text-fg-faint"
            />
            <button
              type="button"
              onClick={addCustomVoice}
              className="btn-premium btn-premium-secondary h-11 px-4 border border-border-strong rounded-btn text-[13px] text-fg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tone"
            >
              Hozzáad
            </button>
          </div>
        </div>

        {/* Audience */}
        <Field
          id="ob-audience"
          dense
          label="Célközönség"
          value={profile.audience}
          onChange={(v) => onChange({ ...profile, audience: v })}
          placeholder="pl. 30-50 éves magyar vállalkozónők"
        />

        {/* Actions */}
        <div className="flex items-center justify-between pt-2">
          <button type="button" onClick={onBack} className={backBtn}>
            <BackArrow />
            Vissza
          </button>
          <button type="submit" className={primaryBtn}>
            Profil mentése
            <ArrowRight size={16} aria-hidden="true" className="fx-arrow-x" />
          </button>
        </div>
      </form>
    </div>
  );
}

// ── Step 3 — Google ───────────────────────────────────────────────────────────

function GoogleStep({
  onBack,
  onNext,
}: {
  onBack: () => void;
  onNext: () => void;
}) {
  return (
    <div className="w-full max-w-lg mx-auto flex flex-col items-center text-center">
      <IconCircle>
        <Globe size={24} aria-hidden="true" />
      </IconCircle>

      <StepHeading as="h1" className="type-h3 text-fg mb-3">
        Csatlakoztatsd a Google fiókod
      </StepHeading>
      <p className="text-sm text-fg-muted leading-relaxed mb-10 max-w-sm">
        Az ügynökeid a naptárad, a leveleid és a Drive fájljaid alapján
        dolgoznak.
      </p>

      {/* Google OAuth button */}
      <button
        type="button"
        className="btn-premium btn-premium-primary rounded-btn w-full bg-accent text-accent-fg font-medium h-14 flex items-center justify-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tone focus-visible:ring-offset-2 focus-visible:ring-offset-page-bg mb-5"
      >
        {/* Google G icon */}
        <svg width="20" height="20" viewBox="0 0 18 18" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"
          />
          <path
            fill="#34A853"
            d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"
          />
          <path
            fill="#FBBC05"
            d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"
          />
          <path
            fill="#EA4335"
            d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
          />
        </svg>
        <span>Csatlakoztatás Google-fiókkal</span>
      </button>

      <button type="button" onClick={onNext} className={quietBtn + " mb-12"}>
        Kihagyom, később csatlakoztatom
      </button>

      <div className="flex items-center justify-between w-full">
        <button type="button" onClick={onBack} className={backBtn}>
          <BackArrow />
          Vissza
        </button>
        <button type="button" onClick={onNext} className={primaryBtn}>
          Tovább
          <ArrowRight size={16} aria-hidden="true" className="fx-arrow-x" />
        </button>
      </div>
    </div>
  );
}

// ── Step 4 — Agent selection ──────────────────────────────────────────────────

const AGENT_OPTIONS = [
  {
    id: "ugyfelszerzes",
    icon: <Radar size={22} aria-hidden="true" />,
    title: "Ügyfélszerzés",
    desc: "Porta ügynök: fogadja és minősíti az érdeklődőket",
  },
  {
    id: "kiszolgalas",
    icon: <MessageSquare size={22} aria-hidden="true" />,
    title: "Kiszolgálás",
    desc: "Onboarding ügynök: automatizálja az ügyfélindítást",
  },
  {
    id: "hattermukodes",
    icon: <BarChart3 size={22} aria-hidden="true" />,
    title: "Háttérműködés",
    desc: "Riport ügynök: havi összegzés, bevétel-tracking",
  },
] as const;

function AgentStep({
  selected,
  onSelect,
  onBack,
  onFinish,
  summary,
  onEdit,
}: {
  selected: string | null;
  onSelect: (id: string) => void;
  onBack: () => void;
  onFinish: () => void;
  summary: SummaryGroup[];
  onEdit: (step: number) => void;
}) {
  return (
    <div className="w-full max-w-lg mx-auto flex flex-col items-center text-center">
      <IconCircle>
        <Bot size={24} aria-hidden="true" />
      </IconCircle>

      <StepHeading as="h1" className="type-h3 text-fg mb-3">
        Válaszd ki az első ügynököd
      </StepHeading>
      <p className="text-sm text-fg-muted mb-10">
        Melyik területen szeretnél először segítséget?
      </p>

      <div className="w-full flex flex-col gap-3 mb-8">
        {AGENT_OPTIONS.map((opt) => {
          const isActive = selected === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt.id)}
              data-selected={isActive || undefined}
              className={[
                "fo-card fx-spot card-veil w-full border rounded-md p-5 flex items-center gap-4 text-left [--fx-r:300px]",
                isActive ? "bg-surface-hover" : "",
              ].join(" ")}
              aria-pressed={isActive}
            >
              {/* Radio indicator — a kiválasztott kártyán pipa rajzolódik ki. */}
              <span className="fo-mark" aria-hidden="true">
                <CheckGlyph />
              </span>

              <div
                className={[
                  "relative z-[3] shrink-0 transition-colors duration-300",
                  isActive ? "text-accent-tone" : "text-fg-dim",
                ].join(" ")}
              >
                {opt.icon}
              </div>

              <div className="relative z-[3]">
                <p className="text-sm font-semibold text-fg">{opt.title}</p>
                <p className="text-xs text-fg-dim mt-0.5">{opt.desc}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Összefoglaló — abból áll össze, amit az előző lépésekben megadtál. */}
      <AnswerSummary
        className="w-full mb-10 text-left"
        eyebrow="Összefoglaló"
        title="A beállításaid"
        groups={summary}
        current={4}
        onEdit={onEdit}
      />

      <div className="flex items-center justify-between w-full">
        <button type="button" onClick={onBack} className={backBtn}>
          <BackArrow />
          Vissza
        </button>
        <button type="button" onClick={onFinish} disabled={!selected} className={primaryBtn}>
          Befejezés
          <ArrowRight size={16} aria-hidden="true" className="fx-arrow-x" />
        </button>
      </div>
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────

export default function OnboardingPage() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState<Step>(1);
  // Csak megjelenítés: merre csúszik a lépés (előre / vissza).
  const [direction, setDirection] = useState<1 | -1>(1);
  const [profile, setProfile] = useState<Profile>({
    name: "",
    sector: "",
    description: "",
    voice: [],
    audience: "",
    url: "",
  });
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
  // Csak megjelenítés: a befejezés pillanatában kirajzolódó pipa, amíg a
  // böngésző átnavigál.
  const [finishing, setFinishing] = useState(false);

  // Ha a látogató a böngésző „vissza" gombjával tér ide, ne maradjon rajta a
  // lezáró réteg.
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) setFinishing(false);
    };
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  const go = (target: Step) => {
    setDirection(target > step ? 1 : -1);
    setStep(target);
  };

  // Mennyi van kész az aktuális lépésből (a folyamatjelző aktuális szegmense).
  const profileFields = [
    profile.url,
    profile.name,
    profile.sector,
    profile.description,
    profile.voice.join(""),
    profile.audience,
  ];
  const stepFill =
    step === 2
      ? profileFields.filter((v) => v.trim() !== "").length / profileFields.length
      : step === 4
        ? selectedAgent
          ? 1
          : 0
        : 1;

  const sectorLabel =
    profile.sector === "egyeb"
      ? "Egyéb"
      : (BRAND.segments.find((s) => s.id === profile.sector)?.label ?? "");
  const agentLabel = AGENT_OPTIONS.find((o) => o.id === selectedAgent)?.title ?? "";
  const summary: SummaryGroup[] = [
    {
      step: 2,
      title: "Profil",
      rows: [
        { label: "Vállalkozás neve", value: profile.name },
        { label: "Szakterület", value: sectorLabel },
        { label: "Hangnem", value: profile.voice.join(", ") },
        { label: "Célközönség", value: profile.audience },
      ],
    },
    {
      step: 4,
      title: "Első ügynök",
      rows: [{ label: "Terület", value: agentLabel }],
    },
  ];

  return (
    <div className="min-h-screen bg-page-bg flex flex-col items-center px-6 py-12">
      <ProgressRail
        className="w-full max-w-lg mb-12"
        steps={STEP_LABELS}
        current={step}
        fill={stepFill}
      />

      <StepStage stepKey={step} direction={direction} className="w-full max-w-lg">
        {step === 1 && <WelcomeStep onNext={() => go(2)} />}
        {step === 2 && (
          <ProfileStep
            profile={profile}
            onChange={setProfile}
            onBack={() => go(1)}
            onNext={() => go(3)}
          />
        )}
        {step === 3 && <GoogleStep onBack={() => go(2)} onNext={() => go(4)} />}
        {step === 4 && (
          <AgentStep
            selected={selectedAgent}
            onSelect={setSelectedAgent}
            onBack={() => go(3)}
            summary={summary}
            onEdit={() => go(2)}
            onFinish={() => {
              setFinishing(true);
              // Redirect to login / dashboard on completion
              if (typeof window !== "undefined") {
                window.location.href = "/bejelentkezes";
              }
            }}
          />
        )}
      </StepStage>

      {/* Lezárás: kirajzolódó pipa, amíg a böngésző a belépésre navigál. */}
      <AnimatePresence>
        {finishing ? (
          <motion.div
            role="status"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="fixed inset-0 z-[120] flex flex-col items-center justify-center gap-6 bg-page-bg/95 px-6 text-center"
          >
            <SuccessMark className="w-full max-w-xs" />
            <p className="type-h3 text-fg">Kész a beállítás</p>
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-fg-dim">
              Irány a belépés
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
