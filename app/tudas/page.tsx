"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedSafe as useReducedMotion } from "../../components/fx/use-reduced";
import { ArrowUpRight } from "lucide-react";
import { articles, type Article } from "../../lib/articles";
import { Scramble } from "../../components/fx/scramble";

type FilterCategory = "ÖSSZES" | Article["category"];

const FILTERS: FilterCategory[] = [
  "ÖSSZES",
  "AI ALAPOK",
  "ÜGYNÖKÖK",
  "AUTOMATIZÁCIÓ",
];

const EASE = [0.22, 1, 0.36, 1] as const;

function countFor(filter: FilterCategory): number {
  return filter === "ÖSSZES"
    ? articles.length
    : articles.filter((a) => a.category === filter).length;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("hu-HU", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/* Card: the edge and a soft pool of light follow the pointer (fx-spot), the
   arrow nudges, the reading time decodes, and a hairline draws along the
   bottom — the card itself never moves. */
function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/tudas/${article.slug}`}
      className="group fx-spot card-lift flex h-full flex-col border border-border rounded-md p-6 bg-surface hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tone"
    >
      <div className="relative z-[1] flex h-full flex-col">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-[10px] tracking-[0.15em] text-fg-dim uppercase border border-border rounded-sm px-2 py-0.5">
            {article.category}
          </span>
          <span className="font-mono text-[10px] tracking-[0.05em] text-fg-faint uppercase transition-colors duration-300 group-hover:text-accent-tone">
            <Scramble text={article.readingTime} hover />
          </span>
        </div>
        <h3 className="font-display font-normal text-fg text-[1.2rem] tracking-[-0.008em] mb-2 leading-snug">
          {article.title}
        </h3>
        <p className="text-fg-muted text-sm leading-relaxed line-clamp-2 mb-5">
          {article.excerpt}
        </p>
        <div className="mt-auto">
          <span
            aria-hidden="true"
            className="pg-hairline mb-4 block h-px w-full bg-accent-tone"
          />
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-[0.05em] text-fg-faint">
              {formatDate(article.date)}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.1em] text-fg-dim group-hover:text-fg transition-colors uppercase">
              Olvasás
              <ArrowUpRight aria-hidden="true" className="fx-arrow h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function TudasPage() {
  const reduce = useReducedMotion();
  const pillId = useId();
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("ÖSSZES");

  const featured = articles.find((a) => a.featured);

  const allFiltered =
    activeFilter === "ÖSSZES"
      ? articles
      : articles.filter((a) => a.category === activeFilter);

  const featuredToShow =
    activeFilter === "ÖSSZES" ? featured : undefined;
  const gridArticles = activeFilter === "ÖSSZES"
    ? articles.filter((a) => !a.featured)
    : allFiltered;

  const move = reduce
    ? { duration: 0 }
    : { duration: 0.55, ease: EASE };

  return (
    <div className="min-h-screen bg-page-bg">
      {/* Hero — editorial register of the homepage kinetic language */}
      <section className="relative border-b border-border pt-28 pb-16 px-6 overflow-hidden">
        <div className="bg-grid absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="relative max-w-[72rem] mx-auto">
          <span className="hero-reveal inline-flex items-center gap-2.5 rounded-sm border border-border bg-surface/40 px-4 py-1.5 backdrop-blur-sm mb-6">
            <span
              aria-hidden="true"
              className="h-1 w-1 rounded-full bg-accent-tone"
            />
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-fg-muted">
              Tudástár
            </span>
          </span>
          <h1 className="hero-reveal type-h1 text-fg mb-5 [animation-delay:0.12s]">
            AI ügynökök,{" "}
            <span className="text-accent-tone">érthetően</span>
          </h1>
          <p className="hero-reveal text-fg-muted text-base md:text-lg max-w-lg leading-relaxed [animation-delay:0.26s]">
            Modellek, ügynökök és automatizáció — gyakorlati magyarázatok
            szolgáltató vállalkozóknak, hype nélkül.
          </p>
        </div>
      </section>

      <div className="max-w-[75rem] mx-auto px-6 py-12">
        {/* Filter tabs — the filled pill slides to the chosen topic; each tab
            carries how many articles it holds. */}
        <div
          role="group"
          aria-label="Szűrés témakör szerint"
          className="flex items-center gap-1 mb-12 overflow-x-auto -mx-6 px-6 py-1"
        >
          {FILTERS.map((filter) => {
            const on = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={on}
                onClick={() => setActiveFilter(filter)}
                className={[
                  "pg-seg-btn inline-flex min-h-[40px] items-center gap-2 font-mono text-[10px] tracking-[0.15em] uppercase px-4 rounded-btn whitespace-nowrap border",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tone",
                  on
                    ? "text-accent-fg border-transparent"
                    : "text-fg-dim hover:text-fg border-border hover:border-border-strong",
                ].join(" ")}
              >
                {on ? (
                  <motion.span
                    layoutId={pillId}
                    className="pg-seg-ind"
                    aria-hidden="true"
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 36 }
                    }
                  />
                ) : null}
                <span className="relative">{filter}</span>
                <span
                  className={[
                    "relative tabular-nums",
                    on ? "opacity-60" : "text-fg-faint",
                  ].join(" ")}
                >
                  {countFor(filter)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Featured article */}
        <AnimatePresence mode="popLayout">
          {featuredToShow && (
            <motion.div
              key="featured"
              layout={!reduce}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={move}
              className="mb-10"
            >
              <Link
                href={`/tudas/${featuredToShow.slug}`}
                className="group fx-spot card-lift block border border-border-strong rounded-md p-8 md:p-10 bg-surface hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tone [--fx-r:520px]"
              >
                <div className="relative z-[1]">
                  <div className="flex flex-wrap items-center gap-3 mb-5">
                    <span className="font-mono text-[10px] tracking-[0.15em] text-accent-tone rounded-sm px-2 py-0.5 uppercase border border-accent-tone/40">
                      Kiemelt
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.15em] text-fg-dim uppercase border border-border rounded-sm px-2 py-0.5">
                      {featuredToShow.category}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.05em] text-fg-faint uppercase transition-colors duration-300 group-hover:text-accent-tone">
                      <Scramble text={featuredToShow.readingTime} hover />
                    </span>
                  </div>
                  <h2 className="font-display text-[clamp(1.8rem,3.2vw,2.5rem)] leading-[1.1] tracking-[-0.014em] text-fg mb-4">
                    {featuredToShow.title}
                  </h2>
                  <p className="text-fg-muted text-base leading-relaxed max-w-2xl mb-7">
                    {featuredToShow.excerpt}
                  </p>
                  <span
                    aria-hidden="true"
                    className="pg-hairline mb-5 block h-px w-full bg-accent-tone"
                  />
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.05em] text-fg-faint">
                      {formatDate(featuredToShow.date)}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.1em] text-fg-muted group-hover:text-fg transition-colors uppercase">
                      Olvasás
                      <ArrowUpRight aria-hidden="true" className="fx-arrow h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Grid — cards slide to their new places when the filter changes. */}
        {gridArticles.length > 0 ? (
          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {gridArticles.map((article, i) => (
                <motion.div
                  key={article.slug}
                  layout={!reduce}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{
                    ...move,
                    delay: reduce ? 0 : Math.min(i, 6) * 0.04,
                  }}
                  className="h-full"
                >
                  <ArticleCard article={article} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-24">
            <p className="text-fg-faint text-sm font-mono tracking-[0.05em]">
              Nem találtunk cikkeket ebben a kategóriában.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
