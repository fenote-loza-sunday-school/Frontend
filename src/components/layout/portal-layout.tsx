import Link from "next/link";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import type { Session } from "@/lib/auth/schemas";
import { mobileNavFor } from "@/lib/auth/nav-config";
import { SessionProvider } from "@/stores/session";
import { BottomNav } from "./bottom-nav";
import { BrandMark } from "./brand-mark";
import { LanguageSwitch } from "./language-switch";
import { ThemeSwitch } from "./theme-switch";
import { SignOutButton } from "./sign-out-button";

/** Family / student portal (original deep-blue palette → data-surface="portal"). */
export async function PortalLayout({
  session,
  children,
}: {
  session: Session;
  children: ReactNode;
}) {
  const t = await getTranslations("app");
  return (
    <SessionProvider session={session}>
      <div data-surface="portal" className="flex min-h-dvh flex-col bg-bg text-text">
        <header
          className="sticky top-0 z-[var(--z-header)] bg-chrome text-on-chrome shadow-sm"
          data-print="hide"
        >
          <div className="container-page flex min-h-[var(--layout-header)] items-center justify-between gap-3 py-3">
            <Link
              href="/family"
              aria-label={t("homeLink")}
              className="flex items-center gap-3 no-underline"
            >
              <BrandMark size={40} />
              <span className="font-serif text-base font-semibold">{t("name")}</span>
            </Link>
            <div className="flex items-center gap-2">
              <ThemeSwitch className="hidden sm:inline-flex" />
              <LanguageSwitch />
              <div className="hidden w-32 sm:block">
                <SignOutButton />
              </div>
            </div>
          </div>
        </header>
        <main
          id="main"
          className="container-page flex-1 pt-6 pb-[calc(var(--layout-bottom-nav)+1.5rem)] md:pb-10"
        >
          {children}
        </main>
        <BottomNav items={mobileNavFor(session.roles)} />
      </div>
    </SessionProvider>
  );
}
