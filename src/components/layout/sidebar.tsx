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
import { BrandMark } from "./brand-mark";
import { SignOutButton } from "./sign-out-button";

/**
 * ONE sidebar for every staff role, driven by nav-config (Figma 42:123).
 * Do not fork this per role — change NAV_BY_ROLE instead.
 */
export function Sidebar({ groups, subtitle }: { groups: NavGroup[]; subtitle: string }) {
  const t = useTranslations();
  const pathname = usePathname();
  const session = useRequiredSession();
  const role = primaryRole(session.roles);
  const fullName = `${session.firstName} ${session.lastName}`.trim();

  return (
    <aside
      className="fixed inset-y-0 start-0 z-[var(--z-sticky)] hidden w-[var(--layout-sidebar)] flex-col justify-between overflow-y-auto border-e border-border bg-surface md:flex"
      data-print="hide"
    >
      <div>
        <div className="flex items-center gap-3 border-b border-border p-4">
          <BrandMark size={40} />
          <div className="flex flex-col">
            <span className="text-sm font-bold text-text">{t("app.shortName")}</span>
            <span className="text-xs text-text-muted">{subtitle}</span>
          </div>
        </div>
        <nav aria-label={t("nav.label")} className="flex flex-col gap-3 p-3">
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
      </div>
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
