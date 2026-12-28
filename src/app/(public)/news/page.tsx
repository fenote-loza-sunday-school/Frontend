import { getTranslations } from "next-intl/server";
import { screenMetadata } from "@/components/layout/screen-placeholder";
import { EmptyState } from "@/components/ui/states";
import { ANNOUNCEMENTS, NewsCard, PageBanner } from "@/features/public-site";

export const generateMetadata = screenMetadata("public.newsList");

export default async function NewsPage() {
  const t = await getTranslations();
  return (
    <>
      <PageBanner title={t("news.title")} lead={t("news.lead")} />
      <section aria-labelledby="news-list-title" className="container-page py-14">
        <h2 id="news-list-title" className="sr-only">
          {t("news.back")}
        </h2>
        {ANNOUNCEMENTS.length > 0 ? (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ANNOUNCEMENTS.map((item) => (
              <li key={item.id}>
                <NewsCard item={item} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            title={t("home.newsEvents.emptyTitle")}
            body={t("home.newsEvents.emptyBody")}
          />
        )}
      </section>
    </>
  );
}
