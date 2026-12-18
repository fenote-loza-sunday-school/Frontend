"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/cn";
import { Icon } from "@/components/ui/icon";
import { Badge } from "@/components/ui/badge";
import { type NavGroup, isNavItemActive } from "@/lib/auth/nav-config";
import { ROLE_LABEL_KEYS, primaryRole } from "@/lib/auth/roles";
import { useRequiredSession } from "@/stores/session";
import { SignOutButton } from "./sign-out-button";

/**
 * ONE sidebar for every staff role, driven by nav-config (Figma 42:123).
 * Sits under the full-width top bar. Desktop: shown unless `collapsed`; mobile: a drawer
 * while `drawerOpen`. Scrolls with no visible scrollbar.
 * Do not fork this per role — change NAV_BY_ROLE instead.
 */
export function Sidebar({
  id,
  groups,
  title,
  subtitle,
  drawerOpen,
  collapsed,
  onNavigate,
}: {
  id: string;
  groups: NavGroup[];
  title: string;
  subtitle: string;
  drawerOpen: boolean;
  collapsed: boolean;
  onNavigate: () => void;
}) {
  const t = useTranslations();
  const pathname = usePathname();
  const session = useRequiredSession();
  const role = primaryRole(session.roles);
  const fullName = `${session.firstName} ${session.lastName}`.trim();

  return (
    <aside
      id={id}
      className={cn(
        "fixed start-0 top-[var(--layout-header)] bottom-0 z-[var(--z-overlay)] w-[var(--layout-sidebar)] max-w-[85vw] flex-col justify-between border-e border-border bg-surface md:z-[var(--z-sticky)]",
        drawerOpen ? "flex" : "hidden",
        collapsed ? "md:hidden" : "md:flex",
      )}
      data-print="hide"
    >
      <div className="border-b border-border p-4">
        <p className="text-sm font-bold text-text">{title}</p>
        <p className="text-xs text-text-muted">{subtitle}</p>
      </div>
      <nav
        aria-label={t("nav.label")}
        className="scrollbar-none flex flex-1 flex-col gap-3 overflow-y-auto p-3"
      >
        {groups.map((group, gi) => (
          <div key={group.labelKey ?? `group-${gi}`} className="flex flex-col gap-0.5">
            {group.labelKey ? (
              <p className="px-3 py-1 text-xs font-bold text-nav-group">{t(group.labelKey)}</p>
            ) : null}
            <ul className="flex flex-col gap-0.5">
              {group.items.map((item) => {
                const active = isNavItemActive(item.href, pathname);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href as Route}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-touch items-center gap-2.5 rounded-sm p-3 text-sm no-underline transition-colors transition-standard",
                        active
                          ? "bg-nav-active font-semibold text-on-nav-active"
                          : "font-medium text-text hover:bg-nav-hover",
                      )}
                    >
                      <Icon name={item.icon} size={18} />
                      {t(item.labelKey)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="flex flex-col gap-2.5 border-t border-border bg-surface-muted p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-sm font-bold text-text">{fullName || "—"}</span>
          {role ? <Badge tone="neutral">{t(ROLE_LABEL_KEYS[role])}</Badge> : null}
        </div>
        <SignOutButton />
      </div>
    </aside>
  );
}
