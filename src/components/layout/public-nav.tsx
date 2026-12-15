"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/cn";
import { IconButton } from "@/components/ui/icon-button";
import { useUi } from "@/stores/ui";

/** Public site nav (brief order). Labels are i18n keys under publicNav. */
export const PUBLIC_NAV: ReadonlyArray<{ key: string; href: Route }> = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "programs", href: "/curriculum" },
  { key: "events", href: "/news-events" },
  { key: "news", href: "/news" },
  { key: "gallery", href: "/gallery" },
  { key: "contact", href: "/contact" },
];

function isActive(href: string, pathname: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function PublicNav({ className }: { className?: string }) {
  const t = useTranslations("publicNav");
  const pathname = usePathname();
  return (
    <nav aria-label={t("label")} className={className}>
      <ul className="flex items-center gap-1">
        {PUBLIC_NAV.map((item) => {
          const active = isActive(item.href, pathname);
          return (
            <li key={item.key}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-touch items-center rounded-full px-3.5 text-sm whitespace-nowrap no-underline transition-colors transition-standard",
                  active
                    ? "bg-nav-active font-bold text-on-nav-active"
                    : "font-medium text-on-chrome hover:bg-on-chrome/10",
                )}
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

/** Collapsed nav below lg. `children` holds header actions that are hidden on small screens. */
export function MobileMenu({ children }: { children?: ReactNode }) {
  const { mobileMenuOpen } = useUi();
  return (
    <div
      id="public-mobile-menu"
      hidden={!mobileMenuOpen}
      className="border-t border-on-chrome/20 px-4 pb-4 lg:hidden"
    >
      <PublicNav className="pt-3 [&_ul]:flex-col [&_ul]:items-stretch" />
      {children}
    </div>
  );
}
