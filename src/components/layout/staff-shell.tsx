import type { ReactNode } from "react";
import { getLocale, getTranslations } from "next-intl/server";
import type { Session } from "@/lib/auth/schemas";
import { mobileNavFor, navFor } from "@/lib/auth/nav-config";
import { ROLE_LABEL_KEYS, primaryRole } from "@/lib/auth/roles";
import {
  SEASON_LABEL_KEYS,
  academicYearForDate,
  formatEthiopianDate,
  seasonForDate,
  todayInEthiopia,
} from "@/lib/date";
import { Badge } from "@/components/ui/badge";
import { SessionProvider } from "@/stores/session";
import { BottomNav } from "./bottom-nav";
import { LanguageSwitch } from "./language-switch";
import { ThemeSwitch } from "./theme-switch";
import { Sidebar } from "./sidebar";

/** Staff ERP shell: 260px sidebar + header + main (Figma 42:2). */
export async function StaffShell({ session, children }: { session: Session; children: ReactNode }) {
  const t = await getTranslations();
  const locale = (await getLocale()) === "en" ? "en" : "am";
  const today = todayInEthiopia();
  const season = t(SEASON_LABEL_KEYS[seasonForDate(today)]);
  const role = primaryRole(session.roles);
  const year = academicYearForDate(today);

  return (
    <SessionProvider session={session}>
      <div data-surface="staff" className="min-h-dvh bg-bg text-text">
        <Sidebar
          groups={navFor(session.roles)}
          subtitle={`${t("app.academicYear", { year })} · ${season}`}
        />
        <div className="flex min-h-dvh flex-col md:ps-[var(--layout-sidebar)]">
          <header
            className="sticky top-0 z-[var(--z-header)] flex min-h-[var(--layout-header)] items-center justify-between gap-3 border-b border-border bg-chrome px-4 md:px-8"
            data-print="hide"
          >
            <p className="text-xs text-on-chrome-muted">
              {formatEthiopianDate(today, { locale, weekday: false })} · {season}
            </p>
            {role ? <Badge tone="neutral">{t(ROLE_LABEL_KEYS[role])}</Badge> : null}
            <ThemeSwitch variant="surface" />
            <LanguageSwitch variant="button" />
          </header>
          <main
            id="main"
            className="w-full max-w-[64rem] flex-1 px-4 pt-6 pb-[calc(var(--layout-bottom-nav)+1.5rem)] md:px-8 md:pt-8 md:pb-8"
          >
            {children}
          </main>
        </div>
        <BottomNav items={mobileNavFor(session.roles)} />
      </div>
    </SessionProvider>
  );
}
