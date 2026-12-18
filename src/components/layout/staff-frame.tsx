"use client";

import { type ReactNode, useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Icon } from "@/components/ui/icon";
import type { NavGroup } from "@/lib/auth/nav-config";
import { cn } from "@/lib/utils/cn";
import { BrandMark } from "./brand-mark";
import { Sidebar } from "./sidebar";

/* Desktop "sidebar hidden" preference, remembered per browser. */
const COLLAPSED_KEY = "fl.sidebar-collapsed";
const listeners = new Set<() => void>();
function subscribeCollapsed(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}
function readCollapsed() {
  try {
    return localStorage.getItem(COLLAPSED_KEY) === "1";
  } catch {
    return false;
  }
}
function writeCollapsed(value: boolean) {
  try {
    localStorage.setItem(COLLAPSED_KEY, value ? "1" : "0");
  } catch {
    /* private mode: keep it for this page only */
  }
  listeners.forEach((listener) => listener());
}

const DESKTOP = "(min-width: 48rem)"; // = --breakpoint-md

const iconButton =
  "min-touch items-center justify-center rounded-sm text-on-chrome transition-colors transition-standard hover:bg-nav-hover";

export function StaffFrame({
  groups,
  homeHref,
  title,
  subtitle,
  dateline,
  actions,
  children,
}: {
  groups: NavGroup[];
  homeHref: Route;
  title: string;
  subtitle: string;
  dateline: string;
  actions: ReactNode;
  children: ReactNode;
}) {
  const t = useTranslations();
  const router = useRouter();
  const collapsed = useSyncExternalStore(subscribeCollapsed, readCollapsed, () => false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleMenu = () => {
    if (window.matchMedia(DESKTOP).matches) writeCollapsed(!collapsed);
    else setDrawerOpen((open) => !open);
  };
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && closeDrawer();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen, closeDrawer]);

  return (
    <div data-surface="staff" className="min-h-dvh bg-bg text-text">
      <header
        className="fixed inset-x-0 top-0 z-[var(--z-header)] flex h-[var(--layout-header)] items-center justify-between gap-3 border-b border-border bg-chrome px-2 md:px-4"
        data-print="hide"
      >
        <div className="flex min-w-0 items-center gap-1">
          <button
            type="button"
            className={cn(iconButton, "inline-flex")}
            onClick={toggleMenu}
            aria-label={t("nav.toggleMenu")}
            aria-controls="staff-sidebar"
            aria-expanded={drawerOpen || !collapsed}
          >
            <Icon name="menu" size={22} />
          </button>
          <button
            type="button"
            className={cn(iconButton, "hidden md:inline-flex")}
            onClick={() => router.back()}
            aria-label={t("nav.back")}
          >
            <Icon name="chevronLeft" size={22} />
          </button>
          <Link
            href={homeHref}
            className="ms-1 flex min-w-0 items-center gap-2.5 rounded-sm no-underline md:ms-3"
          >
            <BrandMark size={36} />
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate text-sm font-bold text-on-chrome">
                {t("app.shortName")}
              </span>
              <span className="truncate text-xs text-on-chrome-muted">{t("app.tagline")}</span>
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <p className="hidden text-xs text-on-chrome-muted lg:block">{dateline}</p>
          {actions}
        </div>
      </header>

      {drawerOpen ? (
        <button
          type="button"
          aria-label={t("nav.closeMenu")}
          className="fixed inset-x-0 top-[var(--layout-header)] bottom-0 z-[var(--z-header)] bg-overlay md:hidden"
          onClick={closeDrawer}
        />
      ) : null}
      <Sidebar
        id="staff-sidebar"
        groups={groups}
        title={title}
        subtitle={subtitle}
        drawerOpen={drawerOpen}
        collapsed={collapsed}
        onNavigate={closeDrawer}
      />

      <main
        id="main"
        className={cn(
          "w-full px-4 pt-[calc(var(--layout-header)+1.5rem)] pb-[calc(var(--layout-bottom-nav)+1.5rem)] md:px-8 md:pt-[calc(var(--layout-header)+2rem)] md:pb-8",
          !collapsed && "md:ps-[calc(var(--layout-sidebar)+2rem)]",
        )}
      >
        {children}
      </main>
    </div>
  );
}
