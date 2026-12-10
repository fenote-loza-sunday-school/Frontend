"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/cn";
import { Icon } from "@/components/ui/icon";
import { type NavItem, isNavItemActive } from "@/lib/auth/nav-config";

/** Mobile (<768px) bottom navigation, from the same nav config as the Sidebar. */
export function BottomNav({ items }: { items: NavItem[] }) {
  const t = useTranslations();
  const pathname = usePathname();
  if (items.length === 0) return null;
  return (
    <nav
      aria-label={t("nav.mobileLabel")}
      className="fixed inset-x-0 bottom-0 z-[var(--z-sticky)] border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
      data-print="hide"
    >
      <ul
        className="grid h-[var(--layout-bottom-nav)]"
        style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
      >
        {items.map((item) => {
          const active = isNavItemActive(item.href, pathname);
          return (
            <li key={item.href}>
              <Link
                href={item.href as Route}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-full flex-col items-center justify-center gap-0.5 text-[0.6875rem] leading-tight no-underline",
                  active ? "font-bold text-nav-active" : "text-text-muted",
                )}
              >
                <Icon name={item.icon} size={22} />
                <span className="line-clamp-1 px-1">{t(item.labelKey)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
