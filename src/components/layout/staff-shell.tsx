import type { ReactNode } from "react";
import { getLocale, getTranslations } from "next-intl/server";
import type { Session } from "@/lib/auth/schemas";
import { homeFor } from "@/lib/auth/guards";
import { mobileNavFor, navFor } from "@/lib/auth/nav-config";
import { ROLE_LABEL_KEYS, primaryRole } from "@/lib/auth/roles";
import {
  SEASON_LABEL_KEYS,
  academicYearForDate,
  formatEthiopianDate,
  seasonForDate,
  todayInEthiopia,
} from "@/lib/date";
import { SessionProvider } from "@/stores/session";
import { BottomNav } from "./bottom-nav";
import { StaffFrame } from "./staff-frame";

/**
 * Staff ERP shell: full-width top bar (menu, back, logo · date), a collapsible
 * left panel (title, filter, nav cards) and the page. Layout and state live in StaffFrame.
 * Language and theme are on the account page (/account), not in the top bar.
 */
export async function StaffShell({ session, children }: { session: Session; children: ReactNode }) {
  const t = await getTranslations();
  const locale = (await getLocale()) === "en" ? "en" : "am";
  const today = todayInEthiopia();
  const season = t(SEASON_LABEL_KEYS[seasonForDate(today)]);
  const role = primaryRole(session.roles);
  const year = academicYearForDate(today);

  return (
    <SessionProvider session={session}>
      <StaffFrame
        groups={navFor(session.roles)}
        homeHref={homeFor(session.roles)}
        title={role ? t(ROLE_LABEL_KEYS[role]) : t("nav.dashboard")}
        subtitle={`${t("app.academicYear", { year })} · ${season}`}
        dateline={`${formatEthiopianDate(today, { locale, weekday: false })} · ${season}`}
      >
        {children}
      </StaffFrame>
      <BottomNav items={mobileNavFor(session.roles)} />
    </SessionProvider>
  );
}
