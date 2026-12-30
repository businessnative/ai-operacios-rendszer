import * as React from "react";
import { NAV } from "../../lib/nav";
import { BRAND } from "../../lib/brand";
import { copy } from "../../lib/copy";

interface Column {
  title: string;
  items: readonly { label: string; href: string }[];
}

// Routes that have no page yet — referenced in NAV but not implemented as
// app/<route>/page.tsx. They are filtered out of the
// footer; remove a slug from this set when its page exists.
const MISSING_ROUTES = new Set(["/aszf", "/cookie"]);

const liveOnly = (
  items: readonly { label: string; href: string }[],
): { label: string; href: string }[] =>
  items.filter((item) => !MISSING_ROUTES.has(item.href));

const columns: Column[] = [
  { title: "Szolgáltatás", items: liveOnly(NAV.footer.szolgaltatas) },
  { title: "Csomagok", items: liveOnly(NAV.footer.csomagok) },
  { title: "Vállalkozás", items: liveOnly(NAV.footer.vallalkozas) },
  { title: "Jogi nyilatkozatok", items: liveOnly(NAV.footer.joginyilatkozatok) },
];

export function Footer() {
  // Computed at render time so the year never drifts after a January
  // deploy. Next.js SSR produces the correct year for the server timezone;
  // hydration re-renders pick up the client year if they happen to differ.
  const year = new Date().getFullYear();
  return (
    <footer
      aria-label="Webhely lábléc"
      className="relative overflow-hidden border-t border-border bg-page-bg"
    >
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-10">
        <div data-fx="up" className="grid grid-cols-2 md:grid-cols-5 gap-10">
          <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
            <a
              href="/"
              className="group inline-flex w-fit items-center"
              aria-label={`${BRAND.name} — kezdőoldal`}
            >
              <span className="font-display text-2xl tracking-tight text-fg transition-colors duration-300 group-hover:text-accent-tone">
                {BRAND.name}
              </span>
            </a>
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-fg-dim leading-relaxed">
              {copy.footer.tagline}
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-fg-dim">
                {col.title}
              </div>
              <ul className="flex flex-col gap-3">
                {col.items.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="nav-link inline-block w-fit font-mono text-[11px] tracking-[0.05em] text-fg-dim hover:text-fg transition-colors duration-300 focus-visible:outline-none focus-visible:text-fg"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Wordmark — an outlined serif that fills with light under the cursor. */}
        <div
          aria-hidden="true"
          data-fx="up"
          data-fx-track=""
          className="fx-wordmark mt-16 whitespace-nowrap text-center text-[clamp(3.1rem,14.6vw,11.4rem)]"
        >
          {BRAND.name}
        </div>

        <div className="mt-8 pt-8 border-t border-border flex items-center justify-between gap-4 flex-wrap">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-fg-dim">
            © {year} {BRAND.name} · bemutató, kitalált cég
          </p>
          <a
            href="#main-content"
            className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-fg-dim hover:text-fg transition-colors duration-300 focus-visible:outline-none focus-visible:text-fg"
          >
            Vissza a tetejére
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1"
            >
              ↑
            </span>
          </a>
          <div className="flex items-center gap-4">
            {NAV.social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="nav-link font-mono text-[9px] tracking-[0.15em] uppercase text-fg-dim hover:text-fg transition-colors duration-300"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
