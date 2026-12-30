"use client";

import * as React from "react";
import { Minus } from "lucide-react";
import { cn } from "../ui/cn";
import { Button } from "../ui/button";
import { AutoHeight } from "./auto-height";
import { DrawCheck } from "./draw-check";
import { RollingNumber } from "./rolling-number";

export interface CompareRow {
  label: string;
  /** One value per package, in package order. true = included,
      false = not included, string = a concrete figure (counts as included). */
  values: readonly (boolean | string)[];
}

export interface ComparePackage {
  id: string;
  name: string;
  highlight: boolean;
  monthlyPrice: number;
  cta: { label: string; href: string };
}

/**
 * PackageCompare — the comparison table, made answerable. The visitor ticks
 * the rows that matter to them; a thin meter per package shows how much of
 * that selection each tier covers, the sentence under the table re-composes
 * itself, and the monthly fee rolls to the smallest tier that covers it all.
 * Everything is derived from the same rows and package data the table shows —
 * no extra prices, no extra claims. Hovering a package column lights the whole
 * column; hovering a row lights the row.
 */
export function PackageCompare({
  rows,
  packages,
}: {
  rows: readonly CompareRow[];
  packages: readonly ComparePackage[];
}) {
  const [selected, setSelected] = React.useState<ReadonlySet<number>>(new Set());
  const [hotCol, setHotCol] = React.useState<number | null>(null);

  const toggle = (i: number) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const count = selected.size;
  const coverage = packages.map(
    (_, p) => [...selected].filter((i) => rows[i].values[p] !== false).length,
  );
  // The smallest (first) tier that covers the whole selection.
  const bestIndex = coverage.findIndex((c) => c === count);
  const best = count > 0 && bestIndex >= 0 ? packages[bestIndex] : null;

  const withArticle = (name: string) =>
    `${/^[aáeéiíoóöőuúüű]/i.test(name) ? "az" : "a"} ${name}`;
  // Keep the last answer mounted while it fades, so the price can roll from
  // one tier to the other instead of popping.
  const [shown, setShown] = React.useState<ComparePackage | null>(null);
  React.useEffect(() => {
    if (best) {
      setShown(best);
      return;
    }
    const t = window.setTimeout(() => setShown(null), 350);
    return () => window.clearTimeout(t);
  }, [best]);

  let sentence =
    "Jelöld meg a táblázatban, ami neked fontos. Megmutatjuk, melyik szint fedi le.";
  if (count > 0 && best) {
    const first = packages[0];
    if (bestIndex === 0) {
      sentence = `A megjelölt ${count} tételt már ${withArticle(first.name)} csomag is lefedi.`;
    } else if (coverage[0] === 0) {
      sentence = `A megjelölt ${count} tétel ${withArticle(first.name)} csomagban nincs benne, ${withArticle(best.name)} mindet lefedi.`;
    } else {
      sentence = `A megjelölt ${count} tételből ${withArticle(first.name)} ${coverage[0]} darabot fed le, ${withArticle(best.name)} mindet.`;
    }
  } else if (count > 0) {
    sentence = "A megjelölt tételeket egyik szint sem fedi le teljesen. Beszéljük meg.";
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-fg-dim">
          Jelöld meg, ami neked fontos
        </p>
        <button
          type="button"
          onClick={() => setSelected(new Set())}
          disabled={count === 0}
          className="font-mono text-[10px] tracking-[0.18em] uppercase text-fg-dim transition-opacity duration-300 hover:text-fg focus-visible:outline-none focus-visible:text-fg disabled:opacity-0"
        >
          Jelölések törlése
        </button>
      </div>
      <div className="overflow-hidden border border-border rounded-md">
        <table
          className="pg-compare w-full text-left border-collapse"
          aria-label="Csomagok összehasonlítása"
          onMouseLeave={() => setHotCol(null)}
        >
          <caption className="sr-only">
            A csomagok részletes összehasonlítása soronként
          </caption>
          <thead>
            <tr className="border-b border-border">
              <th
                scope="col"
                onMouseEnter={() => setHotCol(null)}
                className="font-mono text-[10px] sm:text-[12px] font-bold tracking-[0.12em] sm:tracking-[0.18em] uppercase text-fg-dim p-3 sm:p-4 md:p-5 border-r border-border-cell sm:w-1/2"
              >
                Mi van benne
              </th>
              {packages.map((p, i) => (
                <th
                  key={p.id}
                  scope="col"
                  data-col-hot={hotCol === i}
                  onMouseEnter={() => setHotCol(i)}
                  className={cn(
                    "w-[4.9rem] sm:w-auto font-mono text-[10px] sm:text-[12px] font-bold tracking-[0.06em] sm:tracking-[0.18em] uppercase px-1 py-3 sm:p-4 md:p-5 text-center align-bottom",
                    i < packages.length - 1 ? "border-r border-border-cell" : "",
                    p.highlight ? "text-fg" : "text-fg/70",
                  )}
                >
                  {p.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => {
              const on = selected.has(r);
              return (
                <tr
                  key={row.label}
                  data-on={on}
                  className="border-b border-border-cell last:border-b-0"
                >
                  <td
                    className="border-r border-border-cell align-top p-0"
                    onMouseEnter={() => setHotCol(null)}
                  >
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={on}
                      data-on={on}
                      onClick={() => toggle(r)}
                      className="group flex w-full items-start gap-3 p-3 sm:p-4 md:p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-tone"
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "pg-box mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[4px] border",
                          on
                            ? "border-accent-tone bg-accent-tone text-page-bg"
                            : "border-border-hover text-transparent group-hover:border-accent-tone",
                        )}
                      >
                        <DrawCheck className="h-3.5 w-3.5" strokeWidth={2} />
                      </span>
                      <span
                        className={cn(
                          "text-sm leading-snug transition-colors duration-300",
                          on ? "text-fg" : "text-fg/80",
                        )}
                      >
                        {row.label}
                      </span>
                    </button>
                  </td>
                  {row.values.map((v, i) => {
                    const included = v !== false;
                    return (
                      <td
                        key={i}
                        data-col-hot={hotCol === i}
                        onMouseEnter={() => setHotCol(i)}
                        className={cn(
                          "px-1 py-3 sm:p-4 md:p-5 text-center align-top",
                          i < row.values.length - 1
                            ? "border-r border-border-cell"
                            : "",
                        )}
                      >
                        {typeof v === "string" ? (
                          <span
                            className={cn(
                              "font-mono text-xs tracking-tight transition-colors duration-300",
                              on ? "text-accent-tone" : "text-fg/70",
                            )}
                          >
                            {v}
                          </span>
                        ) : included ? (
                          <span
                            role="img"
                            aria-label="Benne van"
                            data-fx="fade"
                            className="inline-flex"
                          >
                            <span
                              className={cn(
                                "inline-flex transition-colors duration-300",
                                on ? "text-accent-tone" : "text-fg/70",
                              )}
                            >
                              <DrawCheck mode="reveal" />
                            </span>
                          </span>
                        ) : (
                          <span className="inline-flex">
                            <Minus
                              className={cn(
                                "h-4 w-4 transition-colors duration-300",
                                on ? "text-fg-dim" : "text-fg-faint",
                              )}
                              aria-label="Nincs benne"
                            />
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Fit read-out — recomposes from the selection above. */}
      <div className="fx-spot mt-4 rounded-md border border-border-strong bg-surface p-6 md:p-8">
        <div className="relative z-[1] grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,18rem)] md:items-center md:gap-12">
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-fg-dim mb-3">
              Melyik szint fedi le
            </p>
            <p
              role="status"
              aria-live="polite"
              className="text-base text-fg leading-relaxed"
            >
              {sentence}
            </p>
            <AutoHeight>
              {shown ? (
                <div
                  className={cn(
                    "flex flex-wrap items-center gap-x-6 gap-y-4 pt-5 transition-opacity duration-500",
                    best ? "opacity-100" : "opacity-0",
                  )}
                >
                  <div className="flex items-end gap-2">
                    <RollingNumber
                      value={shown.monthlyPrice}
                      suffix=" Ft"
                      className="font-sans text-2xl md:text-3xl font-medium tracking-tight text-fg"
                    />
                    <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-fg-dim leading-none pb-[3px]">
                      / hó + ÁFA
                    </span>
                  </div>
                  <Button asChild variant="secondary" size="md" className="px-5 py-3">
                    <a href={shown.cta.href}>{shown.cta.label}</a>
                  </Button>
                </div>
              ) : null}
            </AutoHeight>
          </div>
          <ul className="flex flex-col gap-5">
            {packages.map((p, i) => {
              const ratio = count > 0 ? coverage[i] / count : 0;
              return (
                <li key={p.id}>
                  <div className="mb-2 flex items-baseline justify-between gap-3">
                    <span
                      className={cn(
                        "font-mono text-[11px] tracking-[0.18em] uppercase transition-colors duration-300",
                        best?.id === p.id ? "text-fg" : "text-fg-dim",
                      )}
                    >
                      {p.name}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.06em] text-fg-muted tabular-nums">
                      {count > 0 ? `${coverage[i]} / ${count} tétel` : "nincs jelölés"}
                    </span>
                  </div>
                  <div
                    className="pg-meter"
                    style={{ "--v": ratio } as React.CSSProperties}
                    role="img"
                    aria-label={
                      count > 0
                        ? `${p.name}: a megjelölt ${count} tételből ${coverage[i]} benne van`
                        : `${p.name}: nincs megjelölt tétel`
                    }
                  >
                    <span className="pg-meter-fill" />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
