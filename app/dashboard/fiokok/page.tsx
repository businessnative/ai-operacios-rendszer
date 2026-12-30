"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, RefreshCw } from "lucide-react";
import { ACCOUNTS, relative, type AccountDef } from "../../../components/dashboard/data";
import { useDashboard } from "../../../components/dashboard/store";
import { useToast } from "../../../components/dashboard/toast";
import {
  BTN_SECONDARY,
  DrawnCheck,
  EASE,
  LABEL_MONO,
  PageHeader,
  Ready,
  SampleTag,
  SkeletonRows,
  Ticker,
} from "../../../components/dashboard/ui";

type Phase = "idle" | "connecting" | "done";

const ICONS: Record<string, () => React.ReactElement> = {
  google: GoogleIcon,
  youtube: YouTubeIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  linkedin: LinkedInIcon,
  szamlazz: InvoiceIcon,
};

const CONNECT_MS = 1700;

export default function ConnectedAccountsPage() {
  const store = useDashboard();
  const toast = useToast();
  const [phase, setPhase] = useState<Record<string, Phase>>({});
  const [syncing, setSyncing] = useState<string | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(
    () => () => {
      timers.current.forEach((t) => window.clearTimeout(t));
    },
    [],
  );

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const connectedCount = ACCOUNTS.filter((a) => store.accounts[a.id] != null).length;

  function connect(account: AccountDef) {
    setPhase((p) => ({ ...p, [account.id]: "connecting" }));
    later(() => {
      store.setAccount(account.id, Date.now());
      setPhase((p) => ({ ...p, [account.id]: "done" }));
      toast({
        title: `${account.name} bekötve`,
        description: "A demóban nem történt valódi bejelentkezés.",
      });
      later(() => setPhase((p) => ({ ...p, [account.id]: "idle" })), 1500);
    }, CONNECT_MS);
  }

  function disconnect(account: AccountDef) {
    const previous = store.accounts[account.id] ?? null;
    store.setAccount(account.id, null);
    toast({
      title: `${account.name} leválasztva`,
      description: "Az ügynökök ezen a felületen nem dolgoznak tovább.",
      action: { label: "Visszavonás", onClick: () => store.setAccount(account.id, previous) },
    });
  }

  function sync(account: AccountDef) {
    setSyncing(account.id);
    later(() => {
      store.setAccount(account.id, Date.now());
      setSyncing(null);
    }, 900);
  }

  return (
    <div className="space-y-12">
      <PageHeader
        crumb="Platform / Kapcsolt fiókok"
        title="Kapcsolt fiókok"
        lead="Kösd be a felületeidet, hogy az ügynökök a nevedben dolgozhassanak rajtuk — keresés, küldés, közzététel."
        action={
          <button
            type="button"
            className={BTN_SECONDARY}
            onClick={() =>
              toast({
                tone: "info",
                title: "Más felületet a beüzemeléskor kötünk be",
                description: "Ha olyan eszközt használsz, ami nincs a listán, a közös beállításnál vesszük fel.",
              })
            }
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Fiók hozzáadása
          </button>
        }
      />

      <section aria-label="Kapcsolt fiókok listája">
        {/* Profile header + live counter */}
        <div data-fx="up" className="mb-6 border-b border-border pb-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className={`${LABEL_MONO} mb-1.5 text-[10px]`}>Profil</div>
              <div className="flex items-center gap-3">
                <h2 className="type-h3 leading-none text-fg">Orma Studio</h2>
                <SampleTag />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-fg-dim">
                <Ticker value={connectedCount} className="text-fg" /> / {ACCOUNTS.length} bekötve
              </span>
              <span
                className="block h-1 w-24 overflow-hidden rounded-full bg-[color-mix(in_oklch,var(--color-fg)_8%,transparent)]"
                aria-hidden="true"
              >
                <span
                  className="block h-full w-full origin-left bg-accent-tone transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ transform: `scaleX(${connectedCount / ACCOUNTS.length})` }}
                />
              </span>
            </div>
          </div>
        </div>

        <Ready fallback={<SkeletonRows rows={4} />}>
          <div
            data-fx="up"
            className="grid grid-cols-1 gap-px overflow-hidden rounded-md border border-border bg-border-cell md:grid-cols-2"
          >
            {ACCOUNTS.map((account) => {
              const syncedAt = store.accounts[account.id] ?? null;
              const connected = syncedAt != null;
              const p = phase[account.id] ?? "idle";
              const Icon = ICONS[account.id];
              const isSyncing = syncing === account.id;
              return (
                <div key={account.id} className="fx-spot dash-row flex items-center gap-3 bg-surface p-5">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-btn border transition-colors duration-500 ${
                      connected ? "dash-b-accent text-fg" : "border-border-strong text-fg-dim"
                    }`}
                  >
                    <Icon />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-fg">{account.name}</div>
                    <div className="mt-0.5 min-h-[1.1rem] text-[12px] leading-snug text-fg-dim">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={connected ? "on" : "off"}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.22, ease: EASE }}
                          className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5"
                        >
                          {connected ? (
                            <>
                              <span className="inline-flex items-center gap-1.5">
                                <span className="block h-1.5 w-1.5 rounded-full bg-accent-tone" aria-hidden="true" />
                                <span className="text-fg-muted">Bekötve</span>
                              </span>
                              <span className="hidden sm:inline" aria-hidden="true">
                                ·
                              </span>
                              {/* The last-sync label is the sync control itself */}
                              <button
                                type="button"
                                onClick={() => sync(account)}
                                disabled={isSyncing || p !== "idle"}
                                aria-label={`${account.name} szinkronizálása most. Utolsó szinkron ${relative(store.now - syncedAt)}`}
                                className="-my-2.5 inline-flex items-center gap-1.5 py-2.5 text-fg-dim transition-colors hover:text-fg"
                              >
                                <RefreshCw className={`h-3 w-3 ${isSyncing ? "dash-spin-once" : ""}`} aria-hidden="true" />
                                <span>
                                  <span className="hidden sm:inline">szinkron </span>
                                  {isSyncing ? "folyamatban" : relative(store.now - syncedAt)}
                                </span>
                              </button>
                            </>
                          ) : (
                            account.use
                          )}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                  </div>
                  <ConnectButton
                    name={account.name}
                    phase={p}
                    connected={connected}
                    onConnect={() => connect(account)}
                    onDisconnect={() => disconnect(account)}
                  />
                </div>
              );
            })}
          </div>
        </Ready>
        <p className="mt-4 max-w-xl text-[12px] leading-relaxed text-fg-faint">
          Mintaadat. A demóban nincs valódi bejelentkezés, a kapcsolat csak ebben a böngészőablakban él.
        </p>
      </section>
    </div>
  );
}

/* ---- Three-phase connect button: idle → connecting (progress) → connected (drawn check) ---- */

function ConnectButton({
  name,
  phase,
  connected,
  onConnect,
  onDisconnect,
}: {
  name: string;
  phase: Phase;
  connected: boolean;
  onConnect: () => void;
  onDisconnect: () => void;
}) {
  const busy = phase !== "idle";
  const view = phase === "connecting" ? "connecting" : phase === "done" ? "done" : connected ? "connected" : "idle";

  const tone =
    view === "idle"
      ? "btn-premium btn-premium-primary border-accent bg-accent text-accent-fg"
      : view === "connected"
        ? "btn-premium btn-premium-secondary border-border-strong text-fg-muted"
        : "dash-b-accent text-fg";

  return (
    <button
      type="button"
      onClick={() => {
        if (busy) return;
        if (connected) onDisconnect();
        else onConnect();
      }}
      aria-disabled={busy}
      aria-busy={phase === "connecting"}
      aria-label={
        view === "idle"
          ? `${name} csatlakoztatása`
          : view === "connected"
            ? `${name} leválasztása`
            : view === "connecting"
              ? `${name} kapcsolódik`
              : `${name} bekötve`
      }
      className={`relative inline-flex h-11 w-[7.5rem] shrink-0 sm:w-[8.25rem] items-center justify-center overflow-hidden rounded-btn border font-mono text-[11px] font-bold uppercase tracking-[0.14em] transition-colors duration-300 md:h-10 ${tone}`}
    >
      {view === "connecting" ? (
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 origin-left bg-[color-mix(in_oklch,var(--color-accent-tone)_24%,transparent)]"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: CONNECT_MS / 1000, ease: [0.4, 0, 0.2, 1] }}
        />
      ) : null}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={view}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: EASE }}
          className="relative z-[1] inline-flex items-center gap-2"
        >
          {view === "done" ? <DrawnCheck size={13} className="text-accent-tone" /> : null}
          {view === "idle" ? "Csatlakozás" : view === "connecting" ? "Kapcsolódás" : view === "done" ? "Bekötve" : "Leválasztás"}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

/* ---- Icons (monochrome, so the page stays inside the colour world) ---- */

function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
      <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" />
      <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" />
      <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" />
      <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.43zM9.75 15.02l5.75-3.27-5.75-3.27v6.54z"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function InvoiceIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  );
}
