import { getTranslations } from "next-intl/server";
import { Icon } from "@/components/ui/icon";

const CARDS = [
  { key: "mission", icon: "flag" },
  { key: "vision", icon: "eye" },
] as const;

/** About: mission and vision (Figma 12:367). */
export async function MissionVision() {
  const t = await getTranslations("about.purpose");
  return (
    <section aria-labelledby="purpose-title" className="border-y border-border bg-surface">
      <div className="container-page space-y-6 py-14">
        <header className="space-y-1">
          <p className="text-xs font-medium tracking-wide text-eyebrow">{t("eyebrow")}</p>
          <h2 id="purpose-title" className="text-2xl md:text-3xl">
            {t("title")}
          </h2>
        </header>
        <div className="grid gap-6 md:grid-cols-2">
          {CARDS.map(({ key, icon }) => (
            <article
              key={key}
              className="space-y-3 rounded-lg border border-border bg-surface-muted p-6 md:p-8"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-md border border-border bg-surface text-heading">
                <Icon name={icon} size={26} />
              </span>
              <h3 className="text-xl">{t(`${key}.title`)}</h3>
              <p className="text-text-muted">{t(`${key}.body`)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
