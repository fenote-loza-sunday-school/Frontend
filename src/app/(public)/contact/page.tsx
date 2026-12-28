import { getLocale, getTranslations } from "next-intl/server";
import { screenMetadata } from "@/components/layout/screen-placeholder";
import { Icon } from "@/components/ui/icon";
import { HELP_LINES, toTelHref } from "@/config/help-lines";
import { SOCIAL_LINKS } from "@/config/social-links";
import { PageBanner } from "@/features/public-site";

export const generateMetadata = screenMetadata("public.contact");

const CARD = "flex items-center gap-4 rounded-lg border border-border bg-surface p-5 shadow-md";
const ICON =
  "inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-brand text-brand-mark";

export default async function ContactPage() {
  const [t, locale] = await Promise.all([getTranslations("contact"), getLocale()]);
  const lang = locale === "en" ? "en" : "am";
  return (
    <>
      <PageBanner title={t("title")} lead={t("lead")} />
      <div className="container-page space-y-12 py-14">
        <section aria-labelledby="phone-title" className="space-y-5">
          <h2 id="phone-title" className="text-2xl">
            {t("phoneTitle")}
          </h2>
          <ul className="grid gap-5 md:grid-cols-2">
            {HELP_LINES.map((phone) => (
              <li key={phone}>
                <a
                  href={toTelHref(phone)}
                  className={`${CARD} no-underline transition-shadow hover:shadow-lg`}
                >
                  <span className={ICON}>
                    <Icon name="phone" size={24} />
                  </span>
                  <span className="text-lg font-bold text-heading">{phone}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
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
