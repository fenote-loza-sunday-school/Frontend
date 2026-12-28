import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { buttonClasses } from "@/components/ui/button";
import { PhotoBackdrop } from "@/components/ui/photo-backdrop";
import { GROUPS, groupHref } from "@/config/groups";

/** Home cards, one per group: full-cover photo with the text on a transparent panel, register + student sign-in. */
export async function ClassCards() {
  const t = await getTranslations();
  return (
    <section
      id="classes"
      aria-labelledby="hub-title"
      className="container-page scroll-mt-24 space-y-8 py-16"
    >
      <header className="space-y-1 text-center">
        <p className="text-xs font-medium tracking-wide text-eyebrow">{t("home.hubEyebrow")}</p>
        <h2 id="hub-title" className="font-serif text-2xl font-bold text-heading md:text-4xl">
          {t("home.hubTitle")}
        </h2>
      </header>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {GROUPS.map((group) => {
          const { key, image, imagePosition, ages, hasPrograms } = group;
          const title = t(`groups.${key}.title`);
          return (
            <li
              key={key}
              className="group photo-frame flex min-h-[32rem] flex-col justify-end rounded-lg p-3 shadow-lg transition-transform duration-300 hover:-translate-y-1.5"
            >
              <PhotoBackdrop
                src={image}
                position={imagePosition}
                sizes="(min-width: 80rem) 25vw, (min-width: 48rem) 50vw, 100vw"
                className="transition-transform duration-500 group-hover:scale-105"
              />
              {ages ? (
                <span className="absolute end-3 top-3 rounded-full border border-border px-3 py-1 text-xs font-semibold photo-panel">
                  {ages.max === undefined
                    ? t("groups.agesFrom", { min: ages.min })
                    : t("groups.agesRange", { min: ages.min, max: ages.max })}
                </span>
              ) : null}
              <div className="p-3 photo-panel">
                <h3 className="font-serif text-2xl font-bold text-heading">{title}</h3>
                <p className="mt-2 text-sm">{t(`groups.${key}.body`)}</p>
                <div className="mt-5 space-y-2.5">
                  <Link
                    href={groupHref(group)}
                    aria-label={`${t(hasPrograms ? "groups.viewPrograms" : "groups.register")} – ${title}`}
                    className={buttonClasses({ variant: "highlight", fullWidth: true })}
                  >
                    {t(hasPrograms ? "groups.viewPrograms" : "groups.register")}
                  </Link>
                  <Link
                    href="/login"
                    aria-label={`${t("groups.studentLogin")} – ${title}`}
                    className={buttonClasses({
                      variant: "inverse",
                      fullWidth: true,
                    })}
                  >
                    {t("groups.studentLogin")}
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
