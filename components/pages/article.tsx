import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { articles } from "../../lib/articles";
import { cn } from "../ui/cn";
import { fxWords } from "../fx/words";
import { Scramble } from "../fx/scramble";
import { SectionBar, SectionRail } from "./section-index";

/* ==========================================================================
   Article template — shared by the six /tudas/* pages.

   <ArticleShell slug="…">
     <p>…</p>
     <ArticleH2>Section title</ArticleH2>
     <p>…</p>
     <ArticleCallout>One sentence worth stopping at.</ArticleCallout>
   </ArticleShell>

   The shell is a server component. It reads its direct children to build the
   table of contents from the <ArticleH2> headings (so the index is in the
   HTML, not assembled after hydration), sets the opening paragraph as the
   lead, and renders the header, the section tracker and the "next article"
   block. Only the section tracker is client code.
   ========================================================================== */

function textOf(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (React.isValidElement(node)) {
    return textOf((node.props as { children?: React.ReactNode }).children);
  }
  return "";
}

/** Stable, readable anchor id from a Hungarian heading. */
function headingId(children: React.ReactNode): string {
  return textOf(children)
    .trim()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("hu-HU", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/** Section heading: anchored, revealed, led in by a short rule that draws. */
export function ArticleH2({ children }: { children: React.ReactNode }) {
  const id = headingId(children);
  return (
    <h2 id={id} className="type-h3 text-fg !mt-14 mb-3 scroll-mt-28">
      <span
        data-fx="line"
        aria-hidden="true"
        className="mb-5 block h-px w-12 bg-accent-tone"
      />
      <a
        href={`#${id}`}
        data-fx="up"
        className="group block focus-visible:outline-none focus-visible:underline underline-offset-4"
      >
        {children}
        <span aria-hidden="true" className="pg-anchor-mark ml-2 text-fg-faint">
          #
        </span>
      </a>
    </h2>
  );
}

/** A sentence worth stopping at: set larger, beside an accent rule that draws
    downwards as the block arrives. */
export function ArticleCallout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative !my-10 flex gap-5 md:gap-7">
      <span
        data-fx="line"
        aria-hidden="true"
        className="pg-rule-y w-px shrink-0 self-stretch bg-accent-tone"
      />
      <p
        data-fx="up"
        data-fx-delay="120"
        className="font-display text-[1.25rem] md:text-[1.45rem] leading-[1.4] tracking-[-0.008em] text-fg"
      >
        {children}
      </p>
    </div>
  );
}

export function ArticleShell({
  slug,
  children,
}: {
  slug: string;
  children: React.ReactNode;
}) {
  const index = articles.findIndex((a) => a.slug === slug);
  const article = articles[index];
  const prev = articles[index - 1];
  const next = articles[index + 1];

  // Table of contents from the direct <ArticleH2> children. Only the lead,
  // the headings and the callouts animate in — running text stays put, so a
  // jump from the section tracker never lands on a page that is still fading.
  const toc: { id: string; label: string }[] = [];
  let leadDone = false;
  const body = React.Children.map(children, (child) => {
    if (!React.isValidElement(child)) return child;
    const el = child as React.ReactElement<{
      children?: React.ReactNode;
      className?: string;
    }>;
    if (el.type === ArticleH2) {
      toc.push({ id: headingId(el.props.children), label: textOf(el.props.children).trim() });
      return el;
    }
    if (el.type === "p") {
      if (!leadDone) {
        // The opening paragraph reads as the lead.
        leadDone = true;
        return React.cloneElement(el, {
          "data-fx": "up",
          className: cn(el.props.className, "text-[1.15rem] leading-[1.75] text-fg/85"),
        } as React.Attributes);
      }
    }
    return el;
  });

  return (
    <div className="min-h-screen bg-page-bg">
      <div className="mx-auto max-w-[76rem] px-6 pt-16 xl:pb-16 xl:grid xl:grid-cols-[13rem_minmax(0,48rem)_13rem] xl:justify-center xl:gap-12">
        {/* Section tracker — wide screens: sticky beside the text. */}
        <aside className="hidden xl:block">
          {toc.length > 1 ? (
            <>
              {/* Spacer: the tracker starts level with the article body. */}
              <div className="h-[15rem]" aria-hidden="true" />
              <div className="sticky top-28">
                <SectionRail items={toc} label="Ebben a cikkben" />
              </div>
            </>
          ) : null}
        </aside>

        <article className="mx-auto w-full max-w-3xl xl:max-w-none">
          <Link
            href="/tudas"
            className="group inline-flex min-h-[44px] items-center gap-2 font-mono text-[11px] tracking-[0.1em] text-fg-dim hover:text-fg transition-colors uppercase mb-8 focus-visible:outline-none focus-visible:text-fg"
          >
            <ArrowLeft
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1"
            />
            <span className="fx-link">Összes cikk</span>
          </Link>

          <header className="mb-10">
            <div data-fx="fade" className="flex flex-wrap items-center gap-3 mb-6">
              <span className="font-mono text-[10px] tracking-[0.15em] text-fg-dim uppercase border border-border rounded-sm px-2 py-0.5">
                {article.category}
              </span>
              <span className="font-mono text-[10px] tracking-[0.05em] text-fg-faint">
                {formatDate(article.date)}
              </span>
              <span className="font-mono text-[10px] tracking-[0.05em] text-fg-faint">
                {article.readingTime}
              </span>
            </div>
            <h1 data-fx="words" className="type-h2 text-fg mb-4">
              {fxWords(article.title)}
            </h1>
            <p
              data-fx="fade"
              data-fx-delay="250"
              className="font-mono text-[11px] tracking-[0.08em] text-fg-faint uppercase"
            >
              Orma Studio csapat
            </p>
            <div
              data-fx="line"
              data-fx-delay="350"
              aria-hidden="true"
              className="mt-8 h-px w-full bg-border-strong"
            />
          </header>

          <div className="space-y-6 text-fg-muted text-base leading-[1.8]">{body}</div>

          {/* What to read next. */}
          <nav
            aria-label="További cikkek"
            className="mt-20 border-t border-border pt-10"
          >
            {next ? (
              <Link
                href={`/tudas/${next.slug}`}
                data-fx="up"
                className="group fx-spot relative block rounded-md border border-border-strong bg-surface p-7 md:p-9 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tone"
              >
                <div className="relative z-[1]">
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-accent-tone">
                      Következő cikk
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-fg-dim">
                      <Scramble text={next.readingTime} hover />
                    </span>
                  </div>
                  <div className="flex items-end justify-between gap-6">
                    <div>
                      <p className="font-display text-[1.6rem] md:text-[2rem] leading-[1.15] tracking-[-0.012em] text-fg mb-3">
                        {next.title}
                      </p>
                      <p className="text-sm leading-relaxed text-fg-muted max-w-xl">
                        {next.excerpt}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="mb-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border-strong text-fg-muted transition-colors duration-300 group-hover:border-accent-tone group-hover:text-accent-tone"
                    >
                      <ArrowRight className="fx-arrow-x h-4 w-4" />
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="pg-hairline mt-7 block h-px w-full bg-accent-tone"
                  />
                </div>
              </Link>
            ) : null}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
              {prev ? (
                <Link
                  href={`/tudas/${prev.slug}`}
                  className="group inline-flex min-h-[44px] items-center gap-3 text-sm text-fg-muted hover:text-fg transition-colors focus-visible:outline-none focus-visible:text-fg"
                >
                  <ArrowLeft
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:-translate-x-1"
                  />
                  <span>
                    <span className="block font-mono text-[10px] tracking-[0.1em] text-fg-faint uppercase">
                      Előző cikk
                    </span>
                    <span className="fx-link">{prev.title}</span>
                  </span>
                </Link>
              ) : (
                <span />
              )}
              <Link
                href="/tudas"
                className="inline-flex min-h-[44px] items-center font-mono text-[11px] tracking-[0.1em] uppercase text-fg-dim hover:text-fg transition-colors focus-visible:outline-none focus-visible:text-fg"
              >
                <span className="fx-link">Összes cikk</span>
              </Link>
            </div>
          </nav>

          {/* Section tracker — narrow screens: a slim dock at the bottom that
              names the section being read and opens into the list. */}
          {toc.length > 1 ? (
            <SectionBar
              items={toc}
              label="Ebben a cikkben"
              className="-mx-6 mt-10 xl:hidden"
            />
          ) : null}
        </article>
      </div>
    </div>
  );
}
