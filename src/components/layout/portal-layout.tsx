import Link from "next/link";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import type { Session } from "@/lib/auth/schemas";
import { Icon } from "@/components/ui/icon";
import { mobileNavFor } from "@/lib/auth/nav-config";
import { SessionProvider } from "@/stores/session";
import { BottomNav } from "./bottom-nav";
import { BrandMark } from "./brand-mark";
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
  const tNav = await getTranslations("nav");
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
              {/* language and theme are on this page; phones reach it (and sign-out) from the bottom nav */}
              <Link
                href="/family/account"
                aria-label={tNav("account")}
                title={tNav("account")}
                className="hidden min-touch items-center justify-center rounded-full text-on-chrome hover:bg-on-chrome/10 md:inline-flex"
              >
                <Icon name="badge" size={20} />
              </Link>
              <div className="hidden w-32 md:block">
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
