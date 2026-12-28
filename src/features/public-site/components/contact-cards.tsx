import type { ReactNode } from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { buttonClasses } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";
import { HELP_LINES, toTelHref } from "@/config/help-lines";
import { CONTACT, type LocalText } from "../content/contact";

const SEASONS = ["bega", "kiremt"] as const;

/** Contact: address, hours and phone (Figma 12:1677). */
export async function ContactCards() {
  const [t, locale] = await Promise.all([getTranslations("contact"), getLocale()]);
  const show = (text: LocalText | null) => text?.[locale === "en" ? "en" : "am"] ?? t("pending");
  const [mainPhone, ...otherPhones] = HELP_LINES;
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <ContactCard
        icon="mapPin"
        title={t("address.title")}
        footer={
          <CardNote>
            {t("address.office")}: {show(CONTACT.office)}
          </CardNote>
        }
      >
        {CONTACT.church ? (
          <p className="font-semibold text-heading">{show(CONTACT.church)}</p>
        ) : null}
        <p>{show(CONTACT.address)}</p>
        <p>
          {t("address.email")}:{" "}
          {CONTACT.email ? (
            <a href={`mailto:${CONTACT.email}`} className="break-all text-link">
              {CONTACT.email}
            </a>
          ) : (
            t("pending")
          )}
        </p>
      </ContactCard>

      <ContactCard
        icon="clock"
        title={t("hours.title")}
        footer={
          <CardNote>
            {t("hours.office")}: {show(CONTACT.hours.office)}
          </CardNote>
        }
      >
        <dl className="space-y-3">
          {SEASONS.map((season) => (
            <div key={season} className="rounded-md border border-border bg-surface-muted p-4">
              <dt className="font-semibold text-heading">{t(`hours.${season}`)}</dt>
              <dd>{show(CONTACT.hours[season])}</dd>
            </div>
          ))}
        </dl>
      </ContactCard>

      <ContactCard
        icon="phone"
        title={t("phone.title")}
        footer={
          <a href={toTelHref(mainPhone)} className={buttonClasses({ size: "lg", fullWidth: true })}>
            <Icon name="phone" />
            {t("phone.call")}
            <span className="sr-only">{mainPhone}</span>
          </a>
        }
      >
        <p className="text-lg font-bold text-heading">{mainPhone}</p>
        {otherPhones.map((phone) => (
          <p key={phone}>
            {t("phone.other")}:{" "}
            <a
              href={toTelHref(phone)}
              className="inline-flex min-touch items-center font-semibold text-link"
            >
              {phone}
            </a>
          </p>
        ))}
        <p>{t("phone.note")}</p>
      </ContactCard>
    </div>
  );
}

function ContactCard({
  icon,
  title,
  footer,
  children,
}: {
  icon: IconName;
  title: string;
  footer: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-6 md:p-8">
      <span className="inline-flex size-12 items-center justify-center rounded-md border border-border bg-surface-muted text-heading">
        <Icon name={icon} size={26} />
      </span>
      <h2 className="text-xl">{title}</h2>
      <div className="space-y-2 text-text-muted">{children}</div>
      <div className="mt-auto pt-2">{footer}</div>
    </section>
  );
}

function CardNote({ children }: { children: ReactNode }) {
  return <p className="border-t border-border pt-4 text-sm text-text-muted">{children}</p>;
}
