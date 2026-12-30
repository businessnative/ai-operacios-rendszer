"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { NAV } from "../../lib/nav";
import { copy } from "../../lib/copy";
import { BRAND } from "../../lib/brand";
import { Button } from "../ui/button";
import { cn } from "../ui/cn";
import { MobileMenu } from "./mobile-menu";
import { ThemeToggle } from "../ui/theme-toggle";

/**
 * Floating navbar. It stays with the visitor: sticks to the top, tightens once
 * the page has scrolled, steps aside while scrolling down and returns on the
 * first scroll up. The current page keeps its underline (aria-current).
 */
export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);

  React.useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < 160) setHidden(false);
      else if (y > lastY + 6) setHidden(true);
      else if (y < lastY - 6) setHidden(false);
      lastY = y;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // A new page always starts with the bar in view.
  React.useEffect(() => {
    setHidden(false);
  }, [pathname]);

  return (
    <header
      aria-label="Webhely fejléc"
      className={cn(
        "sticky top-0 z-50 w-full px-4 md:px-6",
        "transition-[transform,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "focus-within:translate-y-0",
        scrolled ? "pt-2 md:pt-3" : "pt-4 md:pt-6",
        hidden ? "-translate-y-[120%]" : "translate-y-0",
      )}
    >
      <div
        className={cn(
          "animate-navbar-in mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-md border px-5 backdrop-blur-xl backdrop-saturate-150 md:px-7",
          "transition-[background-color,border-color,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-border-hover",
          scrolled
            ? "border-border-strong bg-page-bg/85 py-2.5"
            : "border-border-strong bg-page-bg/65 py-3.5",
        )}
      >
        <a href="/" aria-label={`${BRAND.name} — kezdőoldal`} className="group flex items-center">
          <span className="font-display text-2xl tracking-tight text-fg transition-colors duration-300 group-hover:text-accent-tone">
            {BRAND.name}
          </span>
        </a>

        <nav aria-label="Főnavigáció" className="hidden md:flex items-center gap-7">
          {NAV.main.map((item) => {
            const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
                className="nav-link font-mono text-[11px] uppercase tracking-[0.22em] text-fg-muted hover:text-fg transition-colors duration-300 focus-visible:outline-none focus-visible:text-fg"
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button asChild variant="ghost" size="md">
            <a href={copy.nav.ctaSecondary.href}>{copy.nav.ctaSecondary.label}</a>
          </Button>
          <Button asChild variant="primary" size="md" className="px-5 py-3">
            <a href={copy.nav.ctaPrimary.href}>{copy.nav.ctaPrimary.label}</a>
          </Button>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
