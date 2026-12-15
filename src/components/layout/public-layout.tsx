import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { HELP_LINES, toTelHref } from "@/config/help-lines";
import { academicYearForDate, todayInEthiopia } from "@/lib/date";
import { buttonClasses } from "@/components/ui/button";
import { BrandMark } from "./brand-mark";
import { LanguageSwitch } from "./language-switch";
import { ThemeSwitch } from "./theme-switch";
import { MobileMenu, MobileMenuToggle, PublicNav } from "./public-nav";

/** Header + nav + footer for the public site (Figma 114:2). */
export async function PublicLayout({
  children,
  surface,
}: {
  children: ReactNode;
  surface?: "hymns";
}) {
  const t = await getTranslations();
  const year = academicYearForDate(todayInEthiopia());
  return (
    <div className="flex min-h-dvh flex-col" data-surface={surface}>
      <header
        className="sticky top-0 z-[var(--z-header)] border-b-2 border-chrome-accent/50 bg-chrome text-on-chrome shadow-sm"
        data-print="hide"
      >
        <div className="container-page flex min-h-[var(--layout-header)] items-center justify-between gap-4 py-3">
          <Link
            href="/"
            aria-label={t("app.homeLink")}
            className="flex shrink-0 items-center gap-3 no-underline"
          >
            <BrandMark size={48} />
            {/* Mirrors the logo lockup: big "ፍኖተ ሎዛ", small "ሰንበት ትምህርት ቤት" beneath. */}
            <span className="flex flex-col gap-1 whitespace-nowrap">
              <span className="font-serif text-xl leading-none font-bold text-on-chrome">
                {t("app.shortName")}
              </span>
              <span className="text-xs leading-none font-medium tracking-wide text-chrome-accent">
                {t("app.tagline")}
              </span>
            </span>
          </Link>
          <PublicNav className="hidden lg:block" />
          <div className="flex items-center gap-2.5">
            <ThemeSwitch className="max-md:hidden" />
            <LanguageSwitch />
            <Link
              href="/login"
              className={buttonClasses({
                variant: "inverse",
                className: "rounded-full max-md:hidden",
              })}
            >
              {t("publicNav.login")}
            </Link>
            <Link
              href="/register"
              className={buttonClasses({
                variant: "highlight",
                className: "rounded-full shadow-none max-md:hidden",
              })}
            >
              {t("publicNav.register")}
            </Link>
            <MobileMenuToggle />
          </div>
        </div>
        <MobileMenu>
          <div className="flex flex-col gap-3 border-t border-on-chrome/20 pt-4 md:hidden">
            <ThemeSwitch className="self-start" />
            <Link
              href="/login"
              className={buttonClasses({
                variant: "inverse",
                fullWidth: true,
                className: "rounded-full",
              })}
            >
              {t("publicNav.login")}
            </Link>
            <Link
              href="/register"
              className={buttonClasses({
                variant: "highlight",
                fullWidth: true,
                className: "rounded-full shadow-none",
              })}
            >
              {t("publicNav.register")}
            </Link>
          </div>
        </MobileMenu>
      </header>
      <main id="main" className="flex-1">
        {children}
      </main>
      <footer
        className="border-t-2 border-chrome-accent/50 bg-chrome py-6 text-on-chrome"
        data-print="hide"
      >
        <div className="container-page flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <Image
              src="/brand/logo-white.png"
              alt={t("app.name")}
              width={54}
              height={64}
              className="h-16 w-auto"
            />
            <p className="text-sm text-on-chrome-muted">{t("footer.copyright", { year })}</p>
          </div>
          <p className="text-sm font-semibold text-chrome-accent">
            <span className="sr-only">{t("footer.helpLines")}: </span>
            {HELP_LINES.map((n, i) => (
              <span key={n}>
                {i > 0 ? " · " : null}
                <a href={toTelHref(n)} className="no-underline hover:underline">
                  {n}
                </a>
              </span>
            ))}
          </p>
        </div>
      </footer>
    </div>
  );
}
