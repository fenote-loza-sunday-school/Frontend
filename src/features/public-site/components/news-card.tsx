import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { Icon } from "@/components/ui/icon";
import { formatIsoAsEthiopian } from "@/lib/date";
import { type Announcement, DEFAULT_NEWS_IMAGE } from "../content/announcements";

/** The one news card, used on the home page and /news. The whole card is clickable. */
export async function NewsCard({ item }: { item: Announcement }) {
  const [t, locale] = await Promise.all([getTranslations("home.newsEvents"), getLocale()]);
  const lang = locale === "en" ? "en" : "am";
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-md transition-shadow hover:shadow-lg">
      <div className="relative aspect-video bg-surface-muted">
        <Image
          src={item.image ?? DEFAULT_NEWS_IMAGE}
          alt=""
          fill
          sizes="(min-width: 80rem) 33vw, (min-width: 48rem) 50vw, 100vw"
          className="object-cover object-[center_30%]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium text-eyebrow">
          <time dateTime={item.date}>
            {formatIsoAsEthiopian(item.date, { locale: lang, weekday: false })}
          </time>
        </p>
        <h3 className="mt-1 font-serif text-lg font-bold text-heading">
          <Link
            href={`/news/${item.id}` as Route}
            className="no-underline after:absolute after:inset-0"
          >
            {item.title[lang]}
          </Link>
        </h3>
        <p className="mt-1 flex-1 text-sm text-text-muted">{item.summary[lang]}</p>
        <p
          aria-hidden
          className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-link"
        >
          {t("readMore")}
          <Icon name="arrowRight" size={16} />
        </p>
      </div>
    </article>
  );
}
