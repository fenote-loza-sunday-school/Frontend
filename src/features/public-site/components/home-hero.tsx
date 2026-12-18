import Image from "next/image";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { buttonClasses } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { formatEthiopianDate, todayInEthiopia } from "@/lib/date/ethiopian";
import { SEASON_LABEL_KEYS, seasonForDate } from "@/lib/date/season";

/** Registration steps, shared with the "Five simple steps" section (home.steps). */
const STEP_KEYS = ["1", "2", "3", "4", "5"] as const;
const PROMO_KEYS = ["point1", "point2", "point3"] as const;

/** Figma 114:40 — hero with the photo as a darkened backdrop and a season card (Bega: promo, Kiremt: how to register). */
export async function HomeHero() {
  const [t, tAll, locale] = await Promise.all([
    getTranslations("home"),
    getTranslations(),
    getLocale(),
  ]);
  const today = todayInEthiopia();
  const season = seasonForDate(today);
  const seasonLabel = tAll(SEASON_LABEL_KEYS[season]);
  const date = formatEthiopianDate(today, { locale: locale === "en" ? "en" : "am" });

  return (
    <section className="relative isolate overflow-hidden border-b-4 border-highlight bg-scrim text-on-brand">
      {/* Background photo darkened with a deep brand-blue overlay so the text stays readable. */}
      <Image
        src="/images/home-hero.png"
        alt=""
        aria-hidden
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-scrim/55" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-scrim/40 via-transparent to-brand/30"
      />

      <div className="container-page grid items-center gap-10 py-14 lg:grid-cols-12 lg:py-20">
        <div className="space-y-6 lg:col-span-7">
          <p className="inline-flex rounded-full border border-highlight/40 bg-on-brand/10 px-3 py-1 text-xs backdrop-blur-sm">
            {t("dateChip", { date, season: seasonLabel })}
          </p>
          <h1 className="font-serif text-3xl leading-tight font-bold text-on-brand drop-shadow-sm md:text-5xl">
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
          <p className="font-serif text-sm text-on-chrome-muted italic">{t("verse")}</p>
        </div>

        {/* Season card: Bega shows a promo for the Sunday school, Kiremt shows how to register. */}
        <aside
          aria-labelledby="home-season-title"
          className="relative rounded-xl border border-highlight/50 bg-scrim/70 p-6 shadow-2xl backdrop-blur-md lg:col-span-5"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-highlight px-3 py-1 text-xs font-semibold text-on-highlight">
              {season === "kiremt" ? (
                <span aria-hidden className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand/60 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-2 rounded-full bg-brand" />
                </span>
              ) : null}
              {season === "kiremt" ? t("registration.open") : t("promo.badge")}
            </span>
            <span className="rounded-full border border-on-brand/20 px-3 py-1 text-xs text-on-chrome-muted">
              {seasonLabel}
            </span>
          </div>

          {season === "kiremt" ? (
            <>
              <h2
                id="home-season-title"
                className="mt-4 font-serif text-2xl leading-snug font-bold text-on-brand"
              >
                {t("registration.title")}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-on-chrome-muted">
                {t("registration.body")}
              </p>
              <ol className="mt-4 space-y-2">
                {STEP_KEYS.map((n) => (
                  <li key={n} className="flex items-center gap-3 text-sm text-on-brand">
                    <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-highlight/60 text-xs font-bold text-highlight">
                      {n}
                    </span>
                    {t(`steps.${n}.title`)}
                  </li>
                ))}
              </ol>
              <Link
                href="/register"
                className={buttonClasses({
                  variant: "highlight",
                  size: "lg",
                  fullWidth: true,
                  className: "mt-6",
                })}
              >
                {t("registration.cta")}
              </Link>
            </>
          ) : (
            <>
              <h2
                id="home-season-title"
                className="mt-4 font-serif text-2xl leading-snug font-bold text-on-brand"
              >
                {t("promo.title")}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-on-chrome-muted">{t("promo.body")}</p>
              <ul className="mt-4 space-y-2">
                {PROMO_KEYS.map((k) => (
                  <li key={k} className="flex items-center gap-3 text-sm text-on-brand">
                    <Icon name="checkCircle" size={20} className="shrink-0 text-highlight" />
                    {t(`promo.${k}`)}
                  </li>
                ))}
              </ul>
              <Link
                href="/curriculum"
                className={buttonClasses({
                  variant: "highlight",
                  size: "lg",
                  fullWidth: true,
                  className: "mt-6",
                })}
              >
                {t("promo.cta")}
              </Link>
            </>
          )}
        </aside>
      </div>
    </section>
  );
}
