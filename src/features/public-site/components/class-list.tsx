import { getTranslations } from "next-intl/server";
import { CLASSES } from "@/config/classes";

/** Figma 114:219 — the six classes with their age ranges. */
export async function ClassList() {
  const t = await getTranslations();
  return (
    <section aria-labelledby="classes-title" className="container-page space-y-6 py-12">
      <header className="space-y-1">
        <p className="text-xs font-medium tracking-wide text-eyebrow">{t("home.classesEyebrow")}</p>
        <h2 id="classes-title" className="font-serif text-2xl font-bold text-heading md:text-3xl">
          {t("home.classesTitle")}
        </h2>
      </header>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CLASSES.map((c) => (
          <li
            key={c.code}
            className="flex items-center gap-4 rounded-md border border-border bg-surface p-4"
          >
            <span className="inline-flex min-w-12 justify-center rounded-full bg-brand px-3 py-1 text-xs font-bold text-on-brand">
              {c.code}
            </span>
            <div>
              <p className="font-serif font-bold text-heading">{t(c.labelKey)}</p>
              <p className="text-xs font-medium text-text-muted">
                {t("classes.age", {
                  range:
                    c.maxAge === null
                      ? `${c.minAge}+`
                      : c.minAge === c.maxAge
                        ? `${c.minAge}`
                        : `${c.minAge}–${c.maxAge}`,
                })}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
