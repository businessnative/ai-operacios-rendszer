"use client";

import * as React from "react";
import { Dialog } from "@base-ui/react/dialog";
import { CornerDownLeft, Search } from "lucide-react";
import { cn } from "../ui/cn";

/**
 * Quick switcher (⌘K / Ctrl+K): the six dashboard pages plus a few actions.
 * Base UI Dialog handles the focus trap, Esc and scroll lock; the list is a
 * combobox + listbox pair, so arrows, Home/End and Enter work from the input.
 */

export interface PaletteItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords?: string;
  icon?: React.ReactNode;
  current?: boolean;
  run: () => void;
}

const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

export function CommandPalette({
  open,
  onOpenChange,
  items,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: PaletteItem[];
}) {
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const listRef = React.useRef<HTMLDivElement>(null);

  const filtered = React.useMemo(() => {
    const q = fold(query.trim());
    if (!q) return items;
    return items.filter((i) => fold(`${i.label} ${i.keywords ?? ""} ${i.group}`).includes(q));
  }, [items, query]);

  React.useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
    }
  }, [open]);

  React.useEffect(() => {
    listRef.current?.querySelector<HTMLElement>('[data-active="true"]')?.scrollIntoView({ block: "nearest" });
  }, [active, filtered]);

  function run(item: PaletteItem | undefined) {
    if (!item) return;
    onOpenChange(false);
    item.run();
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    const n = filtered.length;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (n) setActive((a) => (a + 1) % n);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (n) setActive((a) => (a - 1 + n) % n);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(Math.max(0, n - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(filtered[active]);
    }
  }

  const activeId = filtered[active] ? `palette-opt-${filtered[active].id}` : undefined;

  return (
    <Dialog.Root open={open} onOpenChange={(next) => onOpenChange(next)}>
      <Dialog.Portal>
        <Dialog.Backdrop className="dash-palette-backdrop fixed inset-0 z-[170] bg-[color-mix(in_oklch,var(--color-page-bg)_74%,transparent)] backdrop-blur-sm" />
        <Dialog.Popup
          initialFocus={inputRef}
          className="dash-layer dash-palette fixed left-1/2 top-[12vh] z-[171] flex max-h-[min(620px,80vh)] w-[min(560px,calc(100vw-2rem))] -translate-x-1/2 flex-col overflow-hidden rounded-md border dash-b-strong bg-surface outline-none"
        >
          <Dialog.Title className="sr-only">Gyors ugrás</Dialog.Title>
          <Dialog.Description className="sr-only">
            Írj be egy oldalt vagy műveletet, a nyilakkal választhatsz, az Enter megnyitja.
          </Dialog.Description>

          <div className="flex items-center gap-3 border-b border-border px-4">
            <Search className="h-4 w-4 shrink-0 text-fg-dim" aria-hidden="true" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onKeyDown}
              role="combobox"
              aria-expanded="true"
              aria-controls="palette-list"
              aria-activedescendant={activeId}
              aria-autocomplete="list"
              aria-label="Keresés oldalak és műveletek között"
              placeholder="Hová mennél?"
              autoComplete="off"
              spellCheck={false}
              className="h-14 min-w-0 flex-1 bg-transparent text-[15px] text-fg placeholder:text-fg-faint focus:outline-none focus-visible:outline-none"
              style={{ outline: "none" }}
            />
            <kbd className="hidden shrink-0 rounded-sm border border-border-strong px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-fg-dim sm:block">
              Esc
            </kbd>
          </div>

          <div ref={listRef} id="palette-list" role="listbox" aria-label="Találatok" className="flex-1 overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <div className="px-3 py-8 text-center">
                <div className="font-display text-xl text-fg">Nincs ilyen találat</div>
                <p className="mt-1 text-sm text-fg-dim">Próbáld így: ügynökök, számlázás, beállítások.</p>
              </div>
            ) : (
              filtered.map((item, i) => {
                const head = i === 0 || filtered[i - 1].group !== item.group;
                const on = i === active;
                return (
                  <React.Fragment key={item.id}>
                    {head ? (
                      <div
                        role="presentation"
                        className="px-3 pb-1.5 pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-faint first:pt-1.5"
                      >
                        {item.group}
                      </div>
                    ) : null}
                    <div
                      id={`palette-opt-${item.id}`}
                      role="option"
                      aria-selected={on}
                      data-active={on}
                      onPointerMove={() => setActive(i)}
                      onClick={() => run(item)}
                      className={cn(
                        "relative flex h-11 cursor-pointer items-center gap-3 rounded-btn px-3 text-sm transition-colors duration-150",
                        on ? "bg-surface-hover text-fg" : "text-fg-muted",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute left-0 top-2 bottom-2 w-0.5 bg-accent-tone transition-opacity duration-150",
                          on ? "opacity-100" : "opacity-0",
                        )}
                      />
                      <span className={cn("flex h-5 w-5 shrink-0 items-center justify-center", on ? "text-accent-tone" : "text-fg-dim")}>
                        {item.icon}
                      </span>
                      <span className="min-w-0 flex-1 truncate">{item.label}</span>
                      {item.current ? (
                        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-fg-faint">itt vagy</span>
                      ) : item.hint ? (
                        <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-fg-faint sm:inline">{item.hint}</span>
                      ) : null}
                      <CornerDownLeft
                        className={cn("h-3.5 w-3.5 shrink-0 text-fg-dim transition-opacity duration-150", on ? "opacity-100" : "opacity-0")}
                        aria-hidden="true"
                      />
                    </div>
                  </React.Fragment>
                );
              })
            )}
          </div>

          <div className="hidden items-center gap-5 border-t border-border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-faint sm:flex">
            <span>
              <span className="text-fg-dim">↑↓</span> választás
            </span>
            <span>
              <span className="text-fg-dim">↵</span> megnyitás
            </span>
            <span>
              <span className="text-fg-dim">esc</span> bezárás
            </span>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
