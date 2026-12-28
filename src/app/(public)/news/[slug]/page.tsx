import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Icon } from "@/components/ui/icon";
import { DEFAULT_NEWS_IMAGE, findAnnouncement } from "@/features/public-site";
import { formatIsoAsEthiopian } from "@/lib/date";

interface Props {
  params: Promise<{ slug: string }>;
}

async function load(params: Props["params"]) {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const item = findAnnouncement(slug);
  if (!item) notFound();
  return { item, lang: locale === "en" ? ("en" as const) : ("am" as const) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { item, lang } = await load(params);
  return { title: item.title[lang], description: item.summary[lang] };
}

/** Every news item uses this layout; the text comes from content/announcements.ts. */
export default async function NewsArticlePage({ params }: Props) {
  const [{ item, lang }, t] = await Promise.all([load(params), getTranslations("news")]);
  return (
    <article className="mx-auto w-full max-w-3xl space-y-6 px-6 py-12">
      <Link
        href="/news"
        className="inline-flex min-touch items-center gap-1 text-sm font-semibold text-link"
      >
        <Icon name="chevronLeft" size={16} />
        {t("back")}
      </Link>
      <header className="space-y-2">
        <p className="text-sm font-medium text-eyebrow">
          <time dateTime={item.date}>{formatIsoAsEthiopian(item.date, { locale: lang })}</time>
        </p>
        <h1 className="text-3xl md:text-4xl">{item.title[lang]}</h1>
        <p className="text-lg text-text-muted">{item.summary[lang]}</p>
      </header>
      <div className="relative aspect-video overflow-hidden rounded-lg bg-surface-muted shadow-lg">
        <Image
          src={item.image ?? DEFAULT_NEWS_IMAGE}
          alt=""
          fill
          preload
          sizes="(min-width: 48rem) 48rem, 100vw"
          className="object-cover object-[center_30%]"
        />
      </div>
      <div className="space-y-4">
        {item.body[lang].map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
