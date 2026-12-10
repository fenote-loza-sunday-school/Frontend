import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { LOCALE_TAGS, isLocale } from "@/i18n/config";
import { cn } from "@/lib/utils/cn";
import { notoSansEthiopic, notoSerifEthiopic } from "./fonts";
import { cookies } from "next/headers";
import { DevAuthBanner } from "@/components/layout/dev-auth-banner";
import { THEME_COOKIE, THEME_SYSTEM_COOKIE } from "@/config/constants";
import { parseThemePreference, resolveTheme } from "@/config/theme";
import { AppProviders } from "@/providers";
import "@/styles/globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("app");
  return {
    title: { default: t("name"), template: `%s · ${t("shortName")}` },
    applicationName: t("shortName"),
    icons: { icon: "/logo.svg" },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // eslint-disable-next-line no-restricted-syntax -- browser chrome colour must be a literal; equals --palette-primary-800
  themeColor: "#062b55",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [locale, t, cookieStore] = await Promise.all([
    getLocale(),
    getTranslations("app"),
    cookies(),
  ]);
  const theme = parseThemePreference(cookieStore.get(THEME_COOKIE)?.value);
  const resolvedTheme = resolveTheme(theme, cookieStore.get(THEME_SYSTEM_COOKIE)?.value);
  return (
    // suppressHydrationWarning: browser extensions (e.g. Grammarly) add attributes to <html>/<body>
    // before React hydrates. It only silences attribute diffs on these two tags, one level deep.
    <html
      lang={isLocale(locale) ? LOCALE_TAGS[locale] : "am-ET"}
      className={cn(notoSansEthiopic.variable, notoSerifEthiopic.variable)}
      data-theme={resolvedTheme}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[var(--z-tooltip)] focus:rounded-md focus:bg-surface focus:p-3 focus:text-text"
        >
          {t("skipToContent")}
        </a>
        <NextIntlClientProvider>
          <DevAuthBanner />
          <AppProviders theme={theme}>{children}</AppProviders>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
