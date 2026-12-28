import { getLocale, getTranslations } from "next-intl/server";
import { buttonClasses } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { CONTACT } from "../content/contact";

/**
 * Contact: where the school is (Figma 12:1677), on an embedded Google map. The map loads only when
 * the visitor scrolls near it, so the page stays light on slow connections.
 */
export async function ContactMap() {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);
  const { map } = CONTACT;
  return (
    <section
      aria-labelledby="map-title"
      className="space-y-5 rounded-lg border border-border bg-surface p-6 md:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="map-title" className="text-2xl">
          {t("contact.map.title")}
        </h2>
        {map ? (
          <a
            href={map.url}
            target="_blank"
            rel="noreferrer"
            className={buttonClasses({ variant: "secondary" })}
          >
            <Icon name="externalLink" />
            {t("contact.map.open")}
            <span className="sr-only">({t("contact.newTab")})</span>
          </a>
        ) : null}
      </div>
      {map ? (
        <iframe
          src={map.embedUrl(locale === "en" ? "en" : "am")}
          title={t("contact.map.frame")}
          loading="lazy"
          allowFullScreen
          className="h-96 w-full rounded-lg border border-border bg-surface-muted"
        />
      ) : (
        <div className="flex min-h-64 flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border bg-surface-muted p-6 text-center">
          <span className="inline-flex size-12 items-center justify-center rounded-full border border-border bg-surface text-heading">
            <Icon name="map" size={26} />
          </span>
          <p className="font-semibold text-heading">{t("app.name")}</p>
          <p className="text-sm text-text-muted">{t("contact.map.pending")}</p>
        </div>
      )}
    </section>
  );
}
