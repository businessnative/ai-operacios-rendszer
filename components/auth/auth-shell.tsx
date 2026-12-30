"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedSafe as useReducedMotion } from "../fx/use-reduced";
import { ThemeToggle } from "../ui/theme-toggle";
import { BRAND } from "../../lib/brand";
import { CountUp } from "../fx/count-up";
import { Scramble } from "../fx/scramble";
import { Ticker } from "../forms/flow";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Full-screen, premium auth shell shared by sign-in / sign-up / password pages.
 * Fixed overlay (covers the marketing navbar + footer). Split layout on large
 * screens: the form on the left, a quiet live preview of the agent workspace on
 * the right, so the visitor sees what they are signing in to.
 */
export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const reduce = useReducedMotion();

  return (
    <div className="fixed inset-0 z-[100] bg-page-bg overflow-y-auto">
      <div className="min-h-full grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        {/* ── Form column ── */}
        <div className="relative flex flex-col">
          <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-40" aria-hidden="true" />

          <div className="relative z-10 flex items-center justify-between px-5 sm:px-10 pt-6">
            <Link
              href="/"
              className="font-display text-2xl tracking-tight text-fg hover:text-fg/80 transition-colors"
            >
              {BRAND.name}
            </Link>
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="hidden sm:inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-fg-dim hover:text-fg-muted transition-colors uppercase"
              >
                <span aria-hidden="true">&#8592;</span>
                <span>Főoldal</span>
              </Link>
              <ThemeToggle />
            </div>
          </div>

          <div className="relative z-10 flex-1 flex items-center justify-center px-5 sm:px-10 py-10">
            <motion.div
              // The hidden state is the same on server and client (hydration-safe);
              // under reduced motion the form simply appears.
              initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: reduce ? 0 : 0.7, ease: EASE }}
              className="w-full max-w-[26rem]"
            >
              <div className="mb-8">
                <h1 className="font-display font-normal text-[2.4rem] sm:text-[2.75rem] text-fg tracking-[-0.02em] leading-[1.04]">
                  {title}
                </h1>
                {subtitle ? (
                  <p className="mt-3 text-[15px] text-fg-muted leading-relaxed">{subtitle}</p>
                ) : null}
                {/* A short accent rule draws in under the title as the form arrives.
                    (framer, not data-fx: the sign-in pages sit in a Suspense
                    boundary that hydrates after FxRoot has started marking
                    elements, which would trip a hydration warning.) */}
                <motion.div
                  aria-hidden="true"
                  className="mt-5 h-px w-14 origin-left bg-accent-tone"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: reduce ? 0 : 0.9, ease: EASE, delay: reduce ? 0 : 0.35 }}
                />
              </div>
              {children}
              {footer ? <div className="mt-8 text-sm text-fg-dim">{footer}</div> : null}
            </motion.div>
          </div>

          <div className="relative z-10 px-5 sm:px-10 pb-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10px] tracking-[0.16em] uppercase text-fg-faint">
            <span>Titkosított kapcsolat</span>
            <span>GDPR szerinti adatkezelés</span>
            <Link href="/adatvedelmi" className="fx-link hover:text-fg-dim transition-colors">
              Adatkezelés
            </Link>
          </div>
        </div>

        {/* ── Showcase column (lg+) ── */}
        <AuthShowcase />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */

type FeedItem = { agent: string; text: string; time: string };

const FEED: FeedItem[] = [
  { agent: "Porta", text: "Új érdeklődő a weboldalról — portréfotózás, céges csapat", time: "08:14" },
  { agent: "Előszűrő", text: "Rangsorolva: magas szándék, 3 hétre tervez", time: "08:14" },
  { agent: "Utánkövető", text: "Személyre szabott válasz előkészítve — jóváhagyásra vár", time: "08:15" },
  { agent: "Beköszöntő", text: "Szerződés és díjbekérő kiküldve az új ügyfélnek", time: "09:02" },
  { agent: "Számla-előkészítő", text: "2 kifizetett munka számlázási sorba téve", time: "09:30" },
  { agent: "Havi kimutatás", text: "Havi összesítő elkészült — PDF csatolva", time: "10:00" },
];

/** Word-by-word arrival for the showcase headline (parent drives the stagger).
 *  The hidden state is identical on server and client; under reduced motion
 *  the words simply appear. */
function Words({ text, reduce }: { text: string; reduce: boolean | null }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <React.Fragment key={i}>
          {i > 0 ? " " : null}
          <motion.span
            className="inline-block"
            variants={{
              hidden: { opacity: 0, y: "0.45em" },
              show: { opacity: 1, y: "0em" },
            }}
            transition={{ duration: reduce ? 0 : 0.75, ease: EASE }}
          >
            {word}
          </motion.span>
        </React.Fragment>
      ))}
    </>
  );
}

function AuthShowcase() {
  const reduce = useReducedMotion();
  const host = React.useRef<HTMLElement>(null);
  const [count, setCount] = React.useState(3);

  React.useEffect(() => {
    if (reduce) {
      setCount(FEED.length);
      return;
    }
    const id = window.setInterval(() => {
      // The feed only runs while it can be seen: not in a background tab and
      // not below the lg breakpoint, where this column is not rendered.
      if (document.hidden || !host.current?.getClientRects().length) return;
      setCount((c) => (c >= FEED.length ? 3 : c + 1));
    }, 2600);
    return () => window.clearInterval(id);
  }, [reduce]);

  const visible = FEED.slice(Math.max(0, count - 4), count);
  const newest = visible[visible.length - 1];

  return (
    <aside
      ref={host}
      aria-label="A vezérlőpult előnézete"
      className="relative hidden lg:flex flex-col justify-center overflow-hidden border-l border-border bg-surface px-12 xl:px-16 py-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-32 h-[36rem] w-[36rem] rounded-full"
        style={{
          background: "radial-gradient(circle at center, var(--color-accent-tone) 0%, transparent 62%)",
          opacity: 0.1,
        }}
      />

      <div className="relative max-w-[32rem]">
        <div className="font-mono text-[10px] tracking-[0.24em] uppercase text-fg-dim mb-5">
          <Scramble text="Vezérlőpult · élő nézet" />
        </div>
        <motion.p
          className="font-display text-[2.1rem] xl:text-[2.4rem] leading-[1.08] tracking-[-0.02em] text-fg text-balance"
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: reduce ? 0 : 0.045, delayChildren: reduce ? 0 : 0.15 }}
        >
          <Words text="Egy csendes csapat, amely" reduce={reduce} />{" "}
          <span className="text-accent-tone">
            <Words text="a háttérben dolgozik" reduce={reduce} />
          </span>
          <Words text=", amíg te a szakmádra figyelsz." reduce={reduce} />
        </motion.p>

        {/* Activity panel */}
        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.8, ease: EASE, delay: reduce ? 0 : 0.45 }}
        >
          <div className="fx-spot border border-border-strong bg-page-bg/70 backdrop-blur-sm rounded-md overflow-hidden [--fx-r:340px]">
            <div className="flex items-center justify-between px-5 h-11 border-b border-border">
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-fg-muted">Ma · Aktivitás</span>
              <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-fg-dim">
                <span
                  aria-hidden="true"
                  className="fx-live h-1.5 w-1.5 rounded-full bg-accent-tone text-accent-tone"
                />
                6 ügynök fut
              </span>
            </div>
            <ul className="relative h-[17.5rem] overflow-hidden" aria-live="off">
              <AnimatePresence initial={false}>
                {visible
                  .slice()
                  .reverse()
                  .map((item) => (
                    <motion.li
                      key={item.agent + item.time}
                      layout={!reduce}
                      initial={reduce ? false : { opacity: 0, y: -14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className={`relative flex gap-4 px-5 py-4 border-b border-border-cell last:border-b-0 ${
                        item === newest ? "fa-row-new" : ""
                      }`}
                    >
                      <span className="mt-[3px] font-mono text-[10px] tracking-[0.1em] text-fg-faint tabular-nums shrink-0">
                        {item.time}
                      </span>
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-accent-tone mb-1">
                          {item.agent}
                        </div>
                        <div className="text-[14px] text-fg-muted leading-snug">{item.text}</div>
                      </div>
                    </motion.li>
                  ))}
              </AnimatePresence>
            </ul>
            {/* Log counter: ticks with every row that arrives; the rule shows
                how far today's sample log has played. */}
            <div className="flex items-center gap-4 px-5 h-10 border-t border-border">
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-fg-dim">
                <span className="text-fg-muted">
                  <Ticker value={count} />
                </span>
                /{FEED.length} bejegyzés
              </span>
              <span aria-hidden="true" className="relative h-px flex-1 bg-border-strong">
                <span
                  className="absolute inset-0 origin-left bg-accent-tone transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                  style={{ transform: `scaleX(${count / FEED.length})` }}
                />
              </span>
            </div>
          </div>
        </motion.div>

        <motion.dl
          className="mt-8 grid grid-cols-3 gap-px bg-border rounded-md overflow-hidden border border-border"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.8, ease: EASE, delay: reduce ? 0 : 0.6 }}
        >
          {[
            ["5 perc", "értesítés új érdeklődőről"],
            ["48 óra", "új ügyfél beköszöntetése"],
            ["99%", "rendelkezésre állás"],
          ].map(([v, l]) => (
            <div key={v} className="bg-surface px-4 py-4">
              <dt className="font-display text-2xl text-fg leading-none">
                <CountUp value={v} />
              </dt>
              <dd className="mt-2 text-[12px] text-fg-dim leading-snug">{l}</dd>
            </div>
          ))}
        </motion.dl>
        <p className="mt-3 font-mono text-[10px] tracking-[0.14em] uppercase text-fg-faint">
          Mintaadat · a számok szerződéses vállalások
        </p>
      </div>
    </aside>
  );
}
