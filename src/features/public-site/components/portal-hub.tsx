import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { buttonClasses } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon, type IconName } from "@/components/ui/icon";

/**
 * Registration groups of the Sunday school, in age order as given by the school.
 * Only "kids" has a registration flow today; the others pass `?group=` so the
 * register form can pick it up once the backend supports those groups.
 */
const GROUPS: ReadonlyArray<{
  key: "kids" | "maekelawiyan" | "tadagi" | "wetat";
  icon: IconName;
  /** Age range from the school; max omitted = no upper limit. */
  ages?: { min: number; max?: number };
}> = [
  { key: "kids", icon: "personAdd" },
  { key: "maekelawiyan", icon: "class", ages: { min: 4, max: 15 } },
  { key: "tadagi", icon: "star", ages: { min: 16, max: 17 } },
  { key: "wetat", icon: "students", ages: { min: 18 } },
];

/** Figma 114:80 layout — four registration cards, one per group. */
export async function PortalHub() {
  const t = await getTranslations("home");
  return (
    <section aria-labelledby="hub-title" className="container-page space-y-6 py-12">
      <header className="space-y-1">
        <p className="text-xs font-medium tracking-wide text-eyebrow">{t("hubEyebrow")}</p>
        <h2 id="hub-title" className="font-serif text-2xl font-bold text-heading md:text-3xl">
          {t("hubTitle")}
        </h2>
      </header>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {GROUPS.map(({ key, icon, ages }) => (
          <li key={key}>
            <Card padding="lg" className="flex h-full flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex size-12 items-center justify-center rounded-md bg-brand text-brand-mark">
                  <Icon name={icon} size={24} />
                </span>
                {ages ? (
                  <span className="rounded-full border border-highlight/50 bg-callout px-3 py-1 text-xs font-semibold text-eyebrow">
                    {ages.max === undefined
                      ? t("hubAgesFrom", { min: ages.min })
                      : t("hubAgesRange", { min: ages.min, max: ages.max })}
                  </span>
                ) : null}
              </div>
              <h3 className="font-serif text-lg font-semibold text-heading">
                {t(`hubGroups.${key}.title`)}
              </h3>
              <p className="flex-1 text-sm text-text-muted">{t(`hubGroups.${key}.body`)}</p>
              <Link
                href={
                  key === "kids" ? "/register" : { pathname: "/register", query: { group: key } }
                }
                className={buttonClasses({ variant: "primary", fullWidth: true })}
              >
                {t(`hubGroups.${key}.cta`)}
              </Link>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
