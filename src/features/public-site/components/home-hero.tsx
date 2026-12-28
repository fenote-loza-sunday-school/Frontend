import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { buttonClasses } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { PhotoBackdrop } from "@/components/ui/photo-backdrop";
import { formatEthiopianDate, todayInEthiopia } from "@/lib/date/ethiopian";
import { SEASON_LABEL_KEYS, seasonForDate } from "@/lib/date/season";
import { cn } from "@/lib/utils/cn";
import { isAdEffectActive } from "../content/advertisement";

/** Registration steps, shared with the "Five simple steps" section (home.steps). */
const STEP_KEYS = ["1", "2", "3", "4", "5"] as const;
const PROMO_KEYS = ["point1", "point2", "point3"] as const;

/**
 * Landing section: the church photo with the headline and the advertisement on transparent panels
 * (Bega: promo, Kiremt: how to register). The card moves only on the dates in
 * content/advertisement.ts.
 */
export async function HomeHero() {
  const [t, tAll, locale] = await Promise.all([
    getTranslations("home"),
    getTranslations(),
    getLocale(),
  ]);
  const today = todayInEthiopia();
  const season = seasonForDate(today);
  const adEffect = isAdEffectActive(today);
  const seasonLabel = tAll(SEASON_LABEL_KEYS[season]);
  const date = formatEthiopianDate(today, { locale: locale === "en" ? "en" : "am" });

  return (
    <section className="photo-frame border-b-4 border-highlight">
      <PhotoBackdrop src="/images/home-church.png" position="center 15%" sizes="100vw" preload />

      <div className="container-page grid items-end gap-6 pt-64 pb-10 lg:min-h-[46rem] lg:grid-cols-2 lg:gap-10">
        <div className="space-y-5 photo-panel">
          <p className="inline-flex rounded-full border border-border px-3 py-1 text-xs">
            {t("dateChip", { date, season: seasonLabel })}
          </p>
          <h1 className="font-serif text-3xl leading-snug font-bold text-heading md:text-4xl">
            {t("heroTitle")}
          </h1>
          <p className="max-w-prose text-base leading-relaxed md:text-lg">{t("heroLead")}</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/register" className={buttonClasses({ variant: "highlight", size: "lg" })}>
              {t("ctaRegister")}
            </Link>
            <Link href="/login" className={buttonClasses({ variant: "inverse", size: "lg" })}>
              {t("ctaSignIn")}
            </Link>
          </div>
          <p className="font-serif text-sm text-text-muted italic">{t("verse")}</p>
        </div>

        {/* Season card: Bega shows a promo for the Sunday school, Kiremt shows how to register. */}
        <aside
          aria-labelledby="home-season-title"
          className={cn(
            "relative rounded-lg border p-6 photo-panel md:p-8",
            adEffect ? "ad-effect" : "border-border",
          )}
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
            <span className="rounded-full border border-border-strong px-3 py-1 text-xs text-text-muted">
              {seasonLabel}
            </span>
          </div>

          {season === "kiremt" ? (
            <>
              <h2
                id="home-season-title"
                className="mt-4 font-serif text-2xl leading-snug font-bold text-heading"
              >
                {t("registration.title")}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                {t("registration.body")}
              </p>
              <ol className="mt-4 space-y-2">
                {STEP_KEYS.map((n) => (
                  <li key={n} className="flex items-center gap-3 text-sm text-text">
                    <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-highlight-border text-xs font-bold text-eyebrow">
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
                className="mt-4 font-serif text-2xl leading-snug font-bold text-heading"
              >
                {t("promo.title")}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">{t("promo.body")}</p>
              <ul className="mt-4 space-y-2">
                {PROMO_KEYS.map((k) => (
                  <li key={k} className="flex items-center gap-3 text-sm text-text">
                    <Icon name="checkCircle" size={20} className="shrink-0 text-eyebrow" />
                    {t(`promo.${k}`)}
                  </li>
                ))}
              </ul>
              <Link
                href="/#classes"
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
