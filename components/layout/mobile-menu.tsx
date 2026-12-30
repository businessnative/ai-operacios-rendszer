"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV } from "../../lib/nav";
import { BRAND } from "../../lib/brand";
import { copy } from "../../lib/copy";
import { cn } from "../ui/cn";

// Focusable elements inside the mobile dialog. Covers links, buttons,
// and anything explicitly tabbable. We scope this to the dialog root
// so the trap does not reach into page content behind it.
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileMenu() {
  const [open, setOpen] = React.useState(false);
  const dialogRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const closeBtnRef = React.useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  // The dialog is portalled to <body>: the sticky navbar is transformed and
  // blurred, and both would otherwise trap a fixed child inside the bar.
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  /** Staggered entrance for the dialog's rows (order = index). */
  const rowStyle = (i: number): React.CSSProperties => ({
    transitionDelay: open ? `${120 + i * 55}ms` : "0ms",
  });
  const rowClass = cn(
    "transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
    open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3",
  );

  React.useEffect(() => {
    if (!open) return;

    const root = dialogRef.current;
    if (!root) return;

    // Lock body scroll while the dialog is open. Save the previous value
    // so we restore it on cleanup — this matters if a parent already set
    // overflow:hidden for some other reason.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move focus into the dialog on the next frame so the element is
    // guaranteed to be pointer-events/focus-reachable after the opacity
    // transition begins. Close button is the least destructive landing
    // spot — user can Tab forward into the nav or Shift-Tab to wrap.
    const raf = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;

      const focusables = root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      // Restore focus to the trigger so keyboard users don't land on <body>.
      triggerRef.current?.focus();
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-label="Menü megnyitása"
        aria-expanded={open}
        aria-controls="mobile-menu-dialog"
        onClick={() => setOpen(true)}
        className="p-2 text-fg/70 hover:text-fg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg-dim focus-visible:ring-offset-2 focus-visible:ring-offset-page-bg"
      >
        <Menu aria-hidden="true" className="w-5 h-5" />
      </button>
      {mounted
        ? createPortal(
            <div
              ref={dialogRef}
              id="mobile-menu-dialog"
              role="dialog"
              aria-modal="true"
              aria-label="Navigáció"
              aria-hidden={!open}
              inert={!open}
              className={cn(
                "fixed inset-0 z-[120] flex flex-col bg-page-bg md:hidden",
                "transition-[clip-path,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                open
                  ? "opacity-100 pointer-events-auto [clip-path:inset(0_0_0_0)]"
                  : "opacity-0 pointer-events-none [clip-path:inset(0_0_100%_0)]",
              )}
            >
              <div className="bg-grid absolute inset-0 opacity-40" aria-hidden="true" />
              <div className="relative flex items-center justify-between h-16 px-6 border-b border-border">
                <span className="font-display text-2xl tracking-tight text-fg">
                  {BRAND.name}
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  aria-label="Menü bezárása"
                  onClick={() => setOpen(false)}
                  className="p-2 text-fg/70 hover:text-fg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg-dim focus-visible:ring-offset-2 focus-visible:ring-offset-page-bg"
                >
                  <X aria-hidden="true" className="w-5 h-5" />
                </button>
              </div>
              <nav
                aria-label="Mobil navigáció"
                className="relative flex flex-1 flex-col overflow-y-auto px-6 py-6"
              >
                {NAV.main.map((item, i) => {
                  const current = pathname === item.href;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      aria-current={current ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      style={rowStyle(i)}
                      className={cn(
                        rowClass,
                        "group flex items-baseline gap-4 border-b border-border py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg-dim focus-visible:ring-offset-2 focus-visible:ring-offset-page-bg",
                      )}
                    >
                      <span className="font-mono text-[10px] tracking-[0.2em] text-fg-dim">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "font-display text-[2rem] leading-tight tracking-[-0.015em]",
                          current ? "text-accent-tone" : "text-fg",
                        )}
                      >
                        {item.label}
                      </span>
                    </a>
                  );
                })}
                <div className="mt-6 flex flex-col gap-1">
                  {NAV.company
                    .filter((item) => !NAV.main.some((m) => m.href === item.href))
                    .map((item, i) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      style={rowStyle(NAV.main.length + i)}
                      className={cn(
                        rowClass,
                        "py-3 text-sm font-mono uppercase tracking-[0.2em] text-fg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg-dim focus-visible:ring-offset-2 focus-visible:ring-offset-page-bg",
                      )}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>

                {/* Primary CTAs — mirror the desktop navbar so mobile users can reach
                    the same conversion + login actions instead of a degraded header. */}
                <div
                  style={rowStyle(NAV.main.length + NAV.company.length)}
                  className={cn(rowClass, "mt-auto flex flex-col gap-3 pt-8")}
                >
                  <a
                    href={copy.nav.ctaPrimary.href}
                    onClick={() => setOpen(false)}
                    className="btn-premium btn-premium-primary rounded-btn inline-flex items-center justify-center px-7 py-4 border border-accent bg-accent text-accent-fg font-mono text-xs uppercase tracking-[0.18em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tone focus-visible:ring-offset-2 focus-visible:ring-offset-page-bg"
                  >
                    {copy.nav.ctaPrimary.label}
                  </a>
                  <a
                    href={copy.nav.ctaSecondary.href}
                    onClick={() => setOpen(false)}
                    className="btn-premium btn-premium-secondary rounded-btn inline-flex items-center justify-center px-7 py-4 border border-border-strong text-fg-muted font-mono text-xs uppercase tracking-[0.18em] hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tone focus-visible:ring-offset-2 focus-visible:ring-offset-page-bg"
                  >
                    {copy.nav.ctaSecondary.label}
                  </a>
                </div>
              </nav>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
