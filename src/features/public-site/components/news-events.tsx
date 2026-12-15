import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { Icon } from "@/components/ui/icon";
import {
  daysUntil,
  ethiopianMonthName,
  formatEthiopianDate,
  formatIsoAsEthiopian,
  todayInEthiopia,
  toEthiopian,
  upcomingEvents,
} from "@/lib/date";
import { cn } from "@/lib/utils/cn";
import { ANNOUNCEMENTS } from "../content/announcements";

/**
 * Home "News & events": the next feast as a featured countdown card, the following
 * dates as a timeline, and school announcements (a slim strip while there are none).
 */
export async function NewsEvents() {
  const [t, locale] = await Promise.all([getTranslations("home.newsEvents"), getLocale()]);
  const lang = locale === "en" ? "en" : "am";
  const today = todayInEthiopia();
  const [next, ...later] = upcomingEvents(today, 5);
  const announcements = ANNOUNCEMENTS.slice(0, 3);
  if (!next) return null;

  const countdown = (days: number) =>
    days === 0 ? t("today") : days === 1 ? t("tomorrow") : t("inDays", { days });
  const nextDays = daysUntil(today, next.date);

  return (
    <section aria-labelledby="news-events-title" className="border-t border-border bg-surface">
      <div className="container-page space-y-8 py-14">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium tracking-wide text-eyebrow">{t("eyebrow")}</p>
            <h2
              id="news-events-title"
              className="font-serif text-2xl font-bold text-heading md:text-3xl"
            >
              {t("title")}
            </h2>
          </div>
          <Link
            href="/news-events"
            className="inline-flex items-center gap-1 text-sm font-semibold text-link"
          >
            {t("seeAll")}
            <Icon name="arrowRight" size={16} />
          </Link>
        </header>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Featured: the next feast or school date */}
          <article
            aria-labelledby="next-event-title"
            className="relative isolate flex min-h-80 flex-col justify-between overflow-hidden rounded-xl border-b-4 border-highlight bg-scrim p-6 text-on-brand shadow-lg sm:p-8 lg:col-span-5"
          >
            {/* The church photo, treated like the hero: full bleed under a dark overlay. */}
            <Image
              src="/images/home-church.png"
              alt=""
              aria-hidden
              fill
              sizes="(min-width: 80rem) 40vw, 100vw"
              className="-z-20 object-cover object-[center_30%]"
            />
            <div aria-hidden className="absolute inset-0 -z-10 bg-scrim/50" />
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-gradient-to-t from-scrim/60 via-transparent to-transparent"
            />
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-full bg-highlight px-3 py-1 text-xs font-semibold text-on-highlight">
                {t("next")}
              </span>
              <span className="text-xs text-on-chrome-muted">{t(`kind.${next.kind}`)}</span>
            </div>

            <div className="mt-8">
              {nextDays > 1 ? (
                <p className="flex items-baseline gap-2">
                  <span className="font-serif text-6xl leading-none font-bold text-highlight">
                    {nextDays}
                  </span>
                  <span className="text-lg text-on-chrome-muted">{t("daysToGo")}</span>
                </p>
              ) : (
                <p className="font-serif text-4xl leading-none font-bold text-highlight">
                  {countdown(nextDays)}
                </p>
              )}
              <h3
                id="next-event-title"
                className="mt-4 font-serif text-2xl leading-snug font-bold text-on-brand md:text-3xl"
              >
                {t(`events.${next.key}`)}
              </h3>
              <p className="mt-2 flex items-center gap-2 text-sm text-on-chrome-muted">
                <Icon name="calendar" size={16} />
                {formatEthiopianDate(next.date, { locale: lang })}
              </p>
            </div>
          </article>

          {/* Timeline of the following dates */}
          <div className="rounded-xl border border-border bg-surface-muted p-6 lg:col-span-7">
            <h3 className="font-serif text-lg font-semibold text-heading">{t("upcoming")}</h3>
            <ol className="relative mt-5 space-y-1 md:before:absolute md:before:inset-y-3 md:before:start-[4.75rem] md:before:w-px md:before:bg-highlight/40">
              {later.map((event, i) => {
                const et = toEthiopian(event.date);
                return (
                  <li
                    key={`${event.key}-${et.year}`}
                    className="relative flex items-center gap-3 rounded-lg py-2 md:gap-5 md:p-2"
                  >
                    <div className="w-12 shrink-0 text-center md:w-14">
                      <p className="font-serif text-2xl leading-none font-bold text-heading">
                        {et.day}
                      </p>
                      <p className="mt-1 text-xs text-text-muted">
                        {ethiopianMonthName(et.month, lang)}
                      </p>
                    </div>
                    <span
                      aria-hidden
                      className={cn(
                        "relative z-10 hidden size-3 shrink-0 rounded-full border-2 border-highlight md:block",
                        i === 0 ? "bg-highlight" : "bg-surface-muted",
                      )}
                    />
                    <div className="min-w-0 flex-1 rounded-lg border border-border bg-surface px-4 py-3">
                      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                        <p className="font-serif font-bold text-heading">
                          {t(`events.${event.key}`)}
                        </p>
                        <span className="text-xs font-semibold text-eyebrow">
                          {countdown(daysUntil(today, event.date))}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-text-muted">
                        {formatEthiopianDate(event.date, { locale: lang, era: false })} ·{" "}
                        {t(`kind.${event.kind}`)}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Announcements */}
        {announcements.length > 0 ? (
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-heading">{t("announcements")}</h3>
            <ul className="grid gap-5 md:grid-cols-3">
              {announcements.map((a) => (
                <li
                  key={a.id}
                  className="flex flex-col rounded-xl border border-border bg-surface p-5 shadow-xs"
                >
                  <p className="text-xs font-medium text-eyebrow">
                    {formatIsoAsEthiopian(a.date, { locale: lang, weekday: false })}
                  </p>
                  <p className="mt-2 font-serif text-lg font-bold text-heading">{a.title[lang]}</p>
                  <p className="mt-1 flex-1 text-sm text-text-muted">{a.body[lang]}</p>
                  {a.href ? (
                    <Link
                      href={a.href as Route}
                      className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-link"
                    >
                      {t("readMore")}
                      <Icon name="arrowRight" size={16} />
                    </Link>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="flex items-center gap-4 rounded-xl border border-highlight/40 bg-callout px-5 py-4">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-brand text-brand-mark">
              <Icon name="mail" size={20} />
            </span>
            <p className="text-sm text-text">
              <span className="font-semibold text-heading">{t("emptyTitle")}</span>{" "}
              <span className="text-text-muted">{t("emptyBody")}</span>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
