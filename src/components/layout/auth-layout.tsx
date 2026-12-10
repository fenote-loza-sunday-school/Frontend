import Link from "next/link";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { BrandMark } from "./brand-mark";
import { LanguageSwitch } from "./language-switch";
import { ThemeSwitch } from "./theme-switch";

/** Centered card layout for login / register / recovery screens. */
export async function AuthLayout({ children }: { children: ReactNode }) {
  const t = await getTranslations("app");
  return (
    <div className="flex min-h-dvh flex-col bg-bg">
      <header className="bg-chrome text-on-chrome">
        <div className="container-page flex min-h-[var(--layout-header)] items-center justify-between gap-4 py-3">
          <Link
            href="/"
            aria-label={t("homeLink")}
            className="flex items-center gap-3 no-underline"
          >
            <BrandMark size={40} />
            <span className="font-serif text-base font-semibold">{t("name")}</span>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeSwitch className="hidden sm:inline-flex" />
            <LanguageSwitch />
          </div>
        </div>
      </header>
      <main id="main" className="flex flex-1 items-start justify-center px-4 py-10 md:items-center">
        {/* Pages set their own width: max-w-lg for sign-in forms, wider for registration. */}
        <div className="w-full max-w-3xl">{children}</div>
      </main>
    </div>
  );
}
