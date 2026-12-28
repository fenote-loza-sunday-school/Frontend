"use client";

import { type ComponentProps, type ReactNode, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/cn";
import { GROUPS, groupHref } from "@/config/groups";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { useUi } from "@/stores/ui";

type NavEntry = { key: string; href: Route } | { key: "registration"; menu: true };

/** Public site nav, in the order the school asked for. Labels are i18n keys under publicNav. */
export const PUBLIC_NAV: ReadonlyArray<NavEntry> = [
  { key: "home", href: "/" },
  { key: "registration", menu: true },
  { key: "about", href: "/about" },
  { key: "news", href: "/news" },
  { key: "contact", href: "/contact" },
];

function isActive(href: string, pathname: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

const itemClasses = (active: boolean) =>
  cn(
    "inline-flex min-touch items-center gap-1 rounded-full px-3.5 text-sm whitespace-nowrap no-underline transition-colors transition-standard",
    active
      ? "bg-nav-active font-bold text-on-nav-active"
      : "font-medium text-on-chrome hover:bg-on-chrome/10",
  );

/** `stacked` = the vertical list inside the mobile menu. */
export function PublicNav({ className, stacked }: { className?: string; stacked?: boolean }) {
  const t = useTranslations("publicNav");
  const pathname = usePathname();
  const { setMobileMenuOpen } = useUi();
  return (
    <nav aria-label={t("label")} className={className}>
      <ul className={cn("flex gap-1", stacked ? "flex-col" : "items-center")}>
        {PUBLIC_NAV.map((item) => {
          if ("menu" in item) {
            return (
              <li key={item.key} className="relative">
                <RegistrationMenu stacked={stacked} active={isActive("/programs", pathname)} />
              </li>
            );
          }
          const active = isActive(item.href, pathname);
          return (
            <li key={item.key}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(itemClasses(active), stacked && "w-full")}
              >
                {t(item.key)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** "Registration" dropdown: one link per group. Closes on Escape, outside click and focus leaving. */
function RegistrationMenu({ stacked, active }: { stacked?: boolean; active: boolean }) {
  const t = useTranslations();
  const { setMobileMenuOpen } = useUi();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={root}
      onBlur={(e) => {
        // relatedTarget is null when a click lands on something unfocusable; pointerdown covers that.
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen(!open)}
        className={cn(itemClasses(active), stacked && "w-full")}
      >
        {t("publicNav.registration")}
        <Icon
          name="chevronDown"
          size={16}
          className={cn("transition-transform", open && "rotate-180")}
        />
      </button>
      <ul
        id={listId}
        hidden={!open}
        className={
          stacked
            ? "ms-4 border-s border-on-chrome/30 ps-2"
            : "absolute start-0 top-full z-[var(--z-dropdown)] mt-2 min-w-56 rounded-md border border-border bg-surface p-2 shadow-lg"
        }
      >
        {GROUPS.map((group) => (
          <li key={group.key}>
            <Link
              href={groupHref(group)}
              onClick={() => {
                setOpen(false);
                setMobileMenuOpen(false);
              }}
              className={cn(
                "flex min-touch items-center rounded-sm px-3 text-sm font-medium whitespace-nowrap no-underline",
                stacked ? "text-on-chrome hover:bg-on-chrome/10" : "text-text hover:bg-nav-hover",
              )}
            >
              {t(`groups.${group.key}.registration`)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MobileMenuToggle() {
  const t = useTranslations("publicNav");
  const { mobileMenuOpen, setMobileMenuOpen } = useUi();
  return (
    <IconButton
      icon={mobileMenuOpen ? "close" : "menu"}
      label={mobileMenuOpen ? t("closeMenu") : t("openMenu")}
      variant="inverse"
      aria-expanded={mobileMenuOpen}
      aria-controls="public-mobile-menu"
      onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      className="lg:hidden"
    />
  );
}

/** A link inside the mobile menu that also closes it. */
export function MobileMenuLink(props: ComponentProps<typeof Link>) {
  const { setMobileMenuOpen } = useUi();
  return <Link {...props} onClick={() => setMobileMenuOpen(false)} />;
}

/** Collapsed nav below lg. `children` holds header actions that are hidden on small screens. */
export function MobileMenu({ children }: { children?: ReactNode }) {
  const { mobileMenuOpen } = useUi();
  return (
    <div
      id="public-mobile-menu"
      hidden={!mobileMenuOpen}
      className="border-t border-on-chrome/20 px-4 pb-4 lg:hidden"
    >
      <PublicNav stacked className="pt-3" />
      {children}
    </div>
  );
}
