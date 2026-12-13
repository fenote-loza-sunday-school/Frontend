import Image from "next/image";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { buttonClasses } from "@/components/ui/button";
import { formatEthiopianDate, todayInEthiopia } from "@/lib/date/ethiopian";
import { SEASON_LABEL_KEYS, seasonForDate } from "@/lib/date/season";
import { cn } from "@/lib/utils/cn";

/** Figma 114:40 — navy gradient hero with date chip, headline, CTAs and photo card. */
export async function HomeHero() {
  const [t, tAll, locale] = await Promise.all([
    getTranslations("home"),
    getTranslations(),
    getLocale(),
  ]);
  const today = todayInEthiopia();
  const date = formatEthiopianDate(today, { locale: locale === "en" ? "en" : "am" });
  return (
    <section className="relative overflow-hidden border-b-4 border-highlight bg-gradient-to-br from-brand to-[var(--palette-accent-600)] text-on-brand">
      <div
        aria-hidden
        className="pointer-events-none absolute -end-32 -top-32 size-96 rounded-full bg-highlight/15 blur-3xl"
      />
      <div className="relative container-page grid items-center gap-8 py-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <p className="inline-flex rounded-full border border-highlight/40 bg-on-brand/10 px-3 py-1 text-xs">
            {t("dateChip", { date, season: tAll(SEASON_LABEL_KEYS[seasonForDate(today)]) })}
          </p>
          <h1 className="font-serif text-3xl leading-tight font-bold text-on-brand md:text-4xl">
            {t("heroTitle")}
          </h1>
          <p className="max-w-prose text-base leading-relaxed text-on-chrome-muted">
            {t("heroLead")}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/register" className={buttonClasses({ variant: "highlight", size: "lg" })}>
              {t("ctaRegister")}
            </Link>
            <Link href="/login" className={buttonClasses({ variant: "inverse", size: "lg" })}>
              {t("ctaSignIn")}
            </Link>
          </div>
        </div>
        <figure className="relative overflow-hidden rounded-lg border-2 border-highlight/50 shadow-lg lg:col-span-5">
          <Image
            src="/images/home-hero.png"
            alt={t("heroImageAlt")}
            width={400}
            height={223}
            priority
            className="h-72 w-full object-cover lg:h-[340px]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-brand/90 via-brand/40 to-brand/10"
          />
          <figcaption
            className={cn(
              "absolute inset-x-4 bottom-4 rounded-md border border-highlight/40 bg-brand/90 p-3 font-serif text-sm text-on-brand",
            )}
          >
            {t("verse")}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
