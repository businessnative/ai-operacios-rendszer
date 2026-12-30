"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedSafe as useReducedMotion } from "../fx/use-reduced";
import { X } from "lucide-react";
import { DrawnCheck, EASE } from "./ui";

/**
 * Toasts for the demo dashboard: a short confirmation after every action, with
 * an optional Undo. Polite live region, pauses while hovered or focused, and
 * each toast carries a quiet "Minta" tag because nothing is really saved.
 */

export interface ToastInput {
  title: string;
  description?: string;
  /** Icon: a drawn check (default) or a neutral dot for information. */
  tone?: "ok" | "info";
  action?: { label: string; onClick: () => void };
  /** ms; default 5200 (7000 with an action). */
  duration?: number;
}

interface ToastItem extends ToastInput {
  id: number;
}

const ToastCtx = React.createContext<(t: ToastInput) => void>(() => {});

export function useToast() {
  return React.useContext(ToastCtx);
}

const MAX = 3;

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<ToastItem[]>([]);
  const seq = React.useRef(0);

  const push = React.useCallback((t: ToastInput) => {
    seq.current += 1;
    const id = seq.current;
    setItems((prev) => [...prev, { ...t, id }].slice(-MAX));
  }, []);

  const dismiss = React.useCallback((id: number) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div
        role="region"
        aria-label="Értesítések"
        aria-live="polite"
        className="dash-layer pointer-events-none fixed inset-x-0 bottom-0 z-[160] flex flex-col items-center gap-2 p-4 sm:items-end sm:p-6"
      >
        <AnimatePresence initial={false}>
          {items.map((item) => (
            <Toast key={item.id} item={item} onDismiss={dismiss} />
          ))}
        </AnimatePresence>
      </div>
    </ToastCtx.Provider>
  );
}

function Toast({ item, onDismiss }: { item: ToastItem; onDismiss: (id: number) => void }) {
  const reduce = useReducedMotion();
  const duration = item.duration ?? (item.action ? 7000 : 5200);
  const [paused, setPaused] = React.useState(false);
  const remaining = React.useRef(duration);
  const startedAt = React.useRef(0);

  React.useEffect(() => {
    if (paused) return;
    startedAt.current = performance.now();
    const t = window.setTimeout(() => onDismiss(item.id), remaining.current);
    return () => {
      window.clearTimeout(t);
      remaining.current = Math.max(600, remaining.current - (performance.now() - startedAt.current));
    };
  }, [paused, item.id, onDismiss]);

  return (
    <motion.div
      layout={!reduce}
      role="status"
      data-paused={paused}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, x: 24, transition: { duration: 0.25, ease: EASE } }}
      transition={{ type: "spring", stiffness: 420, damping: 34 }}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="dash-toast pointer-events-auto relative w-full max-w-sm overflow-hidden rounded-md border dash-b-strong bg-surface-hover"
    >
      <div className="flex items-start gap-3 py-3.5 pl-4 pr-2">
        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center text-accent-tone" aria-hidden="true">
          {item.tone === "info" ? <span className="h-1.5 w-1.5 rounded-full bg-accent-tone" /> : <DrawnCheck size={16} />}
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-sm leading-snug text-fg">{item.title}</div>
          {item.description ? (
            <div className="mt-0.5 text-[13px] leading-snug text-fg-muted">{item.description}</div>
          ) : null}
          <div className="mt-2 flex items-center gap-3">
            {item.action ? (
              <button
                type="button"
                onClick={() => {
                  item.action?.onClick();
                  onDismiss(item.id);
                }}
                className="-my-2 inline-flex h-9 items-center font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-accent-tone transition-colors hover:text-fg"
              >
                {item.action.label}
              </button>
            ) : null}
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-fg-faint">Minta</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onDismiss(item.id)}
          aria-label="Értesítés bezárása"
          className="flex h-9 w-9 shrink-0 items-center justify-center text-fg-dim transition-colors hover:text-fg"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
      <span
        aria-hidden="true"
        className="dash-toast-bar absolute inset-x-0 bottom-0 block h-px bg-accent-tone"
        style={{ "--dur": `${duration}ms` } as React.CSSProperties}
      />
    </motion.div>
  );
}
