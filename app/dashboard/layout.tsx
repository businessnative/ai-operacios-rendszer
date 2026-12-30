"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, RotateCcw, Search, X } from "lucide-react";
import { ThemeToggle } from "../../components/ui/theme-toggle";
import { createClient } from "../../lib/supabase/client";
import { supabaseConfigured } from "../../lib/supabase/config";
import { clearDemoCookie } from "../../lib/demo";
import { useWorkspaceUser, type WorkspaceUser } from "../../lib/use-workspace-user";
import { CommandPalette, type PaletteItem } from "../../components/dashboard/command-palette";
import { AGENTS } from "../../components/dashboard/data";
import {
  AccountsIcon,
  AgentsIcon,
  BillingIcon,
  HomeIcon,
  LogoutIcon,
  ProfilesIcon,
  SettingsIcon,
} from "../../components/dashboard/icons";
import { DashboardProvider, useDashboard } from "../../components/dashboard/store";
import { ToastProvider, useToast } from "../../components/dashboard/toast";
import { EASE, SPRING, Ticker } from "../../components/dashboard/ui";

const platformNav = [
  { href: "/dashboard", label: "Áttekintés", icon: HomeIcon },
  { href: "/dashboard/ugynokok", label: "Ügynökök", icon: AgentsIcon },
  { href: "/dashboard/profilok", label: "Profilok", icon: ProfilesIcon },
  { href: "/dashboard/fiokok", label: "Kapcsolt fiókok", icon: AccountsIcon },
];

const accountNav = [
  { href: "/dashboard/szamlazes", label: "Számlázás", icon: BillingIcon },
  { href: "/dashboard/beallitasok", label: "Beállítások", icon: SettingsIcon },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = useWorkspaceUser();

  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <DashboardProvider user={user}>
          <Shell user={user}>{children}</Shell>
        </DashboardProvider>
      </ToastProvider>
    </MotionConfig>
  );
}

function Shell({ user, children }: { user: WorkspaceUser | null; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mac, setMac] = useState(true);
  const demo = user?.demo ?? false;
  const store = useDashboard();
  const toast = useToast();

  const mainRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const firstPaint = useRef(true);

  // Close the mobile drawer whenever the route changes, and start the new page
  // at the top of the dashboard's own scroll container.
  useEffect(() => {
    setSidebarOpen(false);
    mainRef.current?.scrollTo({ top: 0 });
  }, [pathname]);

  useEffect(() => {
    firstPaint.current = false;
    setMac(/Mac|iPhone|iPad/.test(navigator.platform));
  }, []);

  // ⌘K / Ctrl+K toggles the quick switcher from anywhere in the dashboard.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSidebarOpen(false);
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const closeDrawer = useCallback(() => setSidebarOpen(false), []);
  useFocusTrap(drawerRef, sidebarOpen, closeDrawer);

  async function handleSignOut() {
    clearDemoCookie();
    if (supabaseConfigured) await createClient().auth.signOut();
    router.push("/bejelentkezes");
    router.refresh();
  }

  const openPalette = useCallback(() => {
    setSidebarOpen(false);
    setPaletteOpen(true);
  }, []);

  const { reset } = store;
  const paletteItems = useMemo<PaletteItem[]>(() => {
    const pages: PaletteItem[] = [...platformNav, ...accountNav].map((item) => ({
      id: item.href,
      group: "Oldalak",
      label: item.label,
      icon: <item.icon />,
      current: pathname === item.href,
      run: () => router.push(item.href),
    }));
    const actions: PaletteItem[] = [
      ...(demo
        ? [
            {
              id: "reset",
              group: "Műveletek",
              label: "Mintaadatok visszaállítása",
              keywords: "reset újra demó",
              icon: <RotateCcw className="h-4 w-4" aria-hidden="true" />,
              run: () => {
                reset();
                toast({ title: "A mintaadatok visszaálltak", description: "Minden oldal az induló állapotot mutatja." });
              },
            },
          ]
        : []),
      {
        id: "contact",
        group: "Műveletek",
        label: "Saját rendszert kérek",
        keywords: "kapcsolat ajánlat",
        icon: <ArrowUpRight className="h-4 w-4" aria-hidden="true" />,
        run: () => router.push("/kapcsolat"),
      },
      {
        id: "site",
        group: "Műveletek",
        label: "Vissza a weboldalra",
        keywords: "főoldal kezdőlap",
        icon: <ArrowUpRight className="h-4 w-4" aria-hidden="true" />,
        run: () => router.push("/"),
      },
      {
        id: "signout",
        group: "Műveletek",
        label: "Kijelentkezés",
        keywords: "kilépés",
        icon: <LogoutIcon />,
        run: () => void handleSignOut(),
      },
    ];
    return [...pages, ...actions];
    // handleSignOut only closes over stable router + module helpers.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, demo, reset, toast, router]);

  // Scroll position of the dashboard's own scroller (the site-wide progress
  // line follows the window, which does not scroll here). Re-measured when the
  // page content changes height, e.g. when the first-paint skeleton resolves.
  const scrollProgress = useMotionValue(0);
  const progress = useSpring(scrollProgress, { stiffness: 220, damping: 40, mass: 0.6 });
  useEffect(() => {
    const el = mainRef.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollHeight - el.clientHeight;
      scrollProgress.set(max > 40 ? Math.min(1, Math.max(0, el.scrollTop / max)) : 0);
    };
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    update();
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [pathname, scrollProgress]);

  const activeAgents = AGENTS.length - store.paused.length;
  const waiting = store.approvals.length;
  const shortcut = mac ? "⌘K" : "Ctrl K";

  const sidebar = (instance: "desk" | "drawer") => (
    <SidebarBody
      instance={instance}
      pathname={pathname}
      user={user}
      waiting={demo && store.ready ? waiting : 0}
      shortcut={shortcut}
      onOpenPalette={openPalette}
      onSignOut={handleSignOut}
      onClose={instance === "drawer" ? closeDrawer : undefined}
    />
  );

  return (
    <div className="dash fixed inset-0 z-[100] flex bg-page-bg">
      {/* Desktop sidebar */}
      <aside className="relative hidden h-full w-[260px] shrink-0 flex-col border-r border-border bg-surface md:flex">
        {sidebar("desk")}
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {sidebarOpen ? (
          <>
            <motion.div
              key="scrim"
              className="fixed inset-0 z-[101] bg-[color-mix(in_oklch,var(--color-page-bg)_72%,transparent)] backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              onClick={closeDrawer}
              aria-hidden="true"
            />
            <motion.aside
              key="drawer"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Navigáció"
              className="fixed left-0 top-0 z-[102] flex h-full w-[min(300px,86vw)] flex-col rounded-r-md border-r border-border bg-surface md:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%", transition: { duration: 0.24, ease: EASE } }}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
            >
              {sidebar("drawer")}
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>

      {/* Main column */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        {/* Mobile header */}
        <div className="flex h-14 shrink-0 items-center gap-1 border-b border-border bg-surface px-2 md:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-btn text-fg-muted transition-colors hover:bg-surface-hover hover:text-fg"
            aria-label="Menü megnyitása"
            aria-expanded={sidebarOpen}
          >
            <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
          <span className="ml-1 flex-1 font-display text-lg leading-none text-fg">Orma Studio</span>
          <button
            type="button"
            onClick={openPalette}
            className="flex h-11 w-11 items-center justify-center rounded-btn text-fg-muted transition-colors hover:bg-surface-hover hover:text-fg"
            aria-label="Gyors ugrás megnyitása"
          >
            <Search className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
        </div>

        {/* Desktop top bar: live status on the left, demo label + switcher on the right */}
        <div className="relative hidden h-14 shrink-0 items-center gap-5 border-b border-border bg-page-bg px-6 md:flex lg:px-10">
          <div className="flex min-w-0 flex-1 items-center gap-5 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-dim">
            {demo && store.ready ? (
              <>
                <Link href="/dashboard/ugynokok" className="inline-flex items-center gap-2.5 whitespace-nowrap transition-colors hover:text-fg">
                  <span
                    className={
                      activeAgents > 0
                        ? "fx-live block h-1.5 w-1.5 rounded-full bg-accent-tone text-accent-tone"
                        : "block h-1.5 w-1.5 rounded-full bg-fg-faint"
                    }
                    aria-hidden="true"
                  />
                  <span>
                    <Ticker value={activeAgents} className="text-fg" /> ügynök dolgozik
                  </span>
                </Link>
                <Link href="/dashboard" className="hidden items-center gap-2.5 whitespace-nowrap transition-colors hover:text-fg lg:inline-flex">
                  <span className="block h-1.5 w-1.5 rounded-full border dash-b-accent" aria-hidden="true" />
                  <span>
                    <Ticker value={waiting} className="text-fg" /> jóváhagyásra vár
                  </span>
                </Link>
              </>
            ) : (
              <span className="text-fg-faint">Munkaterület</span>
            )}
          </div>

          {demo ? (
            <div className="flex items-center gap-4">
              <span
                className="inline-flex h-7 items-center gap-2 rounded-sm border border-border-strong px-2.5 font-mono text-[10px] uppercase tracking-[0.15em] text-fg"
                title="Mintaadatokat látsz, semmi nem mentődik el."
              >
                <span className="fx-live block h-1.5 w-1.5 rounded-full bg-accent-tone text-accent-tone" aria-hidden="true" />
                Demó mód
              </span>
              <span className="hidden text-xs text-fg-dim xl:inline">Mintaadatokat látsz, semmi nem mentődik el.</span>
              <Link
                href="/kapcsolat"
                className="group hidden whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.15em] text-fg transition-colors hover:text-accent-tone lg:inline"
              >
                Saját rendszert kérek <span className="fx-arrow-x inline-block">&rarr;</span>
              </Link>
            </div>
          ) : null}

          <button
            type="button"
            onClick={openPalette}
            className="inline-flex h-9 items-center gap-2.5 rounded-btn border border-border-strong pl-3 pr-2 text-fg-dim transition-colors dash-hb hover:text-fg"
            aria-label={`Gyors ugrás megnyitása (${shortcut})`}
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.15em]">Ugrás</span>
            <kbd className="rounded-sm border border-border px-1.5 py-0.5 font-mono text-[10px] text-fg-dim">{shortcut}</kbd>
          </button>

          {/* Scroll position of the dashboard's own scroller */}
          <motion.div
            aria-hidden="true"
            className="absolute inset-x-0 -bottom-px h-px origin-left bg-accent-tone"
            style={{ scaleX: progress }}
          />
        </div>

        {/* Mobile demo strip */}
        {demo ? (
          <div className="flex h-11 shrink-0 items-center gap-2.5 border-b border-border bg-page-bg pl-4 md:hidden">
            <span className="fx-live block h-1.5 w-1.5 shrink-0 rounded-full bg-accent-tone text-accent-tone" aria-hidden="true" />
            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.15em] text-fg">Demó mód</span>
            <span className="min-w-0 flex-1 truncate text-xs text-fg-dim">Mintaadatok, mentés nélkül.</span>
            <Link
              href="/kapcsolat"
              className="flex h-11 shrink-0 items-center px-4 font-mono text-[10px] uppercase tracking-[0.15em] text-fg"
              aria-label="Saját rendszert kérek"
            >
              Kérem &rarr;
            </Link>
          </div>
        ) : null}

        {/* Scrollable content */}
        <motion.main ref={mainRef} layoutScroll className="flex-1 overflow-y-auto overflow-x-hidden bg-page-bg bg-grid">
          <motion.div
            key={pathname}
            initial={firstPaint.current ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="mx-auto max-w-5xl px-6 py-10 md:px-10 md:py-14"
          >
            {children}
          </motion.div>
        </motion.main>
      </div>

      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} items={paletteItems} />
    </div>
  );
}

/* ---- Sidebar ---- */

function SidebarBody({
  instance,
  pathname,
  user,
  waiting,
  shortcut,
  onOpenPalette,
  onSignOut,
  onClose,
}: {
  instance: "desk" | "drawer";
  pathname: string;
  user: WorkspaceUser | null;
  waiting: number;
  shortcut: string;
  onOpenPalette: () => void;
  onSignOut: () => void;
  onClose?: () => void;
}) {
  const renderItem = (item: (typeof platformNav)[number]) => {
    const active = pathname === item.href;
    const badge = item.href === "/dashboard" && waiting > 0;
    return (
      <li key={item.href}>
        <Link
          href={item.href}
          aria-current={active ? "page" : undefined}
          className={`dash-nav group relative flex h-11 items-center gap-3 rounded-btn px-3 text-sm transition-colors duration-300 ${
            active ? "font-medium text-fg" : "text-fg-muted hover:text-fg"
          }`}
        >
          {active ? (
            <motion.span
              layoutId={`${instance}-nav-active`}
              transition={SPRING}
              className="absolute inset-0 rounded-[inherit] border-l-2 dash-b-accent bg-[color-mix(in_oklch,var(--color-fg)_6%,transparent)]"
              aria-hidden="true"
            />
          ) : (
            <span
              className="absolute inset-0 rounded-[inherit] bg-[color-mix(in_oklch,var(--color-fg)_4%,transparent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              aria-hidden="true"
            />
          )}
          <span className="relative z-[1] flex items-center">
            <item.icon active={active} />
          </span>
          <span className="relative z-[1] flex-1">{item.label}</span>
          {badge ? (
            <span
              className="relative z-[1] inline-flex h-5 min-w-5 items-center justify-center rounded-full border dash-b-accent px-1.5 font-mono text-[10px] text-accent-tone"
              aria-label={`${waiting} tétel vár jóváhagyásra`}
            >
              <Ticker value={waiting} />
            </span>
          ) : null}
        </Link>
      </li>
    );
  };

  return (
    <>
      {/* Logo + close */}
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-border pl-5 pr-2 md:pr-5">
        <Link href="/dashboard" className="font-display text-2xl leading-none tracking-tight text-fg">
          Orma Studio
        </Link>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 items-center justify-center rounded-btn text-fg-muted transition-colors hover:bg-surface-hover hover:text-fg"
            aria-label="Oldalsáv bezárása"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {/* Quick switcher */}
      <div className="px-3 pt-4">
        <button
          type="button"
          onClick={onOpenPalette}
          className="group flex h-11 w-full items-center gap-3 rounded-btn border border-border px-3 text-sm text-fg-dim transition-colors duration-300 dash-hb hover:text-fg md:h-10"
        >
          <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="flex-1 text-left">Gyors ugrás</span>
          <kbd className="hidden rounded-sm border border-border px-1.5 py-0.5 font-mono text-[10px] text-fg-dim md:block">{shortcut}</kbd>
        </button>
      </div>

      {/* Navigation */}
      <motion.nav layoutScroll aria-label="Vezérlőpult" className="flex-1 overflow-y-auto px-3 pt-6">
        <div className="mb-2 px-3 font-mono text-[10px] uppercase tracking-[0.15em] text-fg-faint">Platform</div>
        <ul className="flex flex-col gap-0.5">{platformNav.map(renderItem)}</ul>

        <div className="mb-2 mt-8 px-3 font-mono text-[10px] uppercase tracking-[0.15em] text-fg-faint">Fiók</div>
        <ul className="flex flex-col gap-0.5">{accountNav.map(renderItem)}</ul>
      </motion.nav>

      {/* Bottom section */}
      <div className="flex flex-col gap-2 border-t border-border px-3 pb-4 pt-4">
        {user && (
          <div className="flex items-center gap-3 px-3 pb-1">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border-strong font-display text-base text-fg"
            >
              {user.name.charAt(0).toUpperCase()}
            </span>
            <div className="min-w-0">
              <div className="truncate text-sm leading-tight text-fg">{user.name}</div>
              <div className="truncate text-xs text-fg-dim">{user.email}</div>
            </div>
          </div>
        )}
        <div className="flex items-center gap-3 px-3">
          <ThemeToggle />
        </div>
        <button
          type="button"
          onClick={onSignOut}
          className="dash-nav flex h-11 w-full items-center gap-3 rounded-btn px-3 text-left text-sm text-fg-muted transition-colors hover:bg-surface-hover hover:text-fg"
        >
          <LogoutIcon />
          <span>Kijelentkezés</span>
        </button>
      </div>
    </>
  );
}

/* ---- Focus trap for the mobile drawer ---- */

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function useFocusTrap(ref: React.RefObject<HTMLElement | null>, active: boolean, onEscape: () => void) {
  useEffect(() => {
    if (!active) return;
    const el = ref.current;
    if (!el) return;
    const previous = document.activeElement as HTMLElement | null;
    const focusables = () =>
      Array.from(el.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((n) => n.getClientRects().length > 0);
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onEscape();
        return;
      }
      if (e.key !== "Tab") return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      const current = document.activeElement;
      if (!el.contains(current)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && current === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && current === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      if (previous && document.contains(previous)) previous.focus();
    };
  }, [ref, active, onEscape]);
}
