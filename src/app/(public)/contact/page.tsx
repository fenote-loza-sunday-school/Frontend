import { getLocale, getTranslations } from "next-intl/server";
import { screenMetadata } from "@/components/layout/screen-placeholder";
import { Icon } from "@/components/ui/icon";
import { SOCIAL_LINKS } from "@/config/social-links";
import { ContactCards, ContactMap, PageBanner } from "@/features/public-site";
import { academicYearForDate, todayInEthiopia } from "@/lib/date";

export const generateMetadata = screenMetadata("public.contact");

const CARD = "flex items-center gap-4 rounded-lg border border-border bg-surface p-5 shadow-md";
const ICON =
  "inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-brand text-brand-mark";

/** Contact us (Figma 12:1677). Header and footer come from the (public) layout. */
export default async function ContactPage() {
  const [t, locale] = await Promise.all([getTranslations("contact"), getLocale()]);
  const lang = locale === "en" ? "en" : "am";
  const year = academicYearForDate(todayInEthiopia());
  return (
    <>
      <PageBanner eyebrow={t("eyebrow", { year })} title={t("title")} lead={t("lead")} />
      <div className="container-page space-y-12 py-14">
        <ContactCards />
        <ContactMap />
        <section aria-labelledby="social-title" className="space-y-5">
          <h2 id="social-title" className="text-2xl">
            {t("socialTitle")}
          </h2>
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {SOCIAL_LINKS.map(({ id, icon, name, url }) => {
              const body = (
                <>
                  <span className={ICON}>
                    <Icon name={icon} size={24} />
                  </span>
                  <span>
                    <span className="block font-bold text-heading">{name[lang]}</span>
                    {url ? (
                      <span className="sr-only">({t("newTab")})</span>
                    ) : (
                      <span className="block text-xs text-text-muted">{t("comingSoon")}</span>
                    )}
                  </span>
                </>
              );
              return (
                <li key={id}>
                  {url ? (
                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className={`${CARD} no-underline transition-shadow hover:shadow-lg`}
                    >
                      {body}
                    </a>
                  ) : (
                    <div className={CARD}>{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </>
  );
}
