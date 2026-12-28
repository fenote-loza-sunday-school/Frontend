import { getTranslations } from "next-intl/server";
import { Icon, type IconName } from "@/components/ui/icon";

const VALUES: ReadonlyArray<{ key: "faith" | "love" | "knowledge" | "service"; icon: IconName }> = [
  { key: "faith", icon: "church" },
  { key: "love", icon: "heart" },
  { key: "knowledge", icon: "class" },
  { key: "service", icon: "students" },
];

/** "የሰንበት ትምህርት ቤታችን እሴቶች": what the school lives by. */
export async function Values() {
  const t = await getTranslations("home.values");
  return (
    <section aria-labelledby="values-title" className="border-y border-border bg-surface">
      <div className="container-page space-y-10 py-16">
        <header className="space-y-1 text-center">
          <p className="text-xs font-medium tracking-wide text-eyebrow">{t("eyebrow")}</p>
          <h2 id="values-title" className="font-serif text-2xl font-bold text-heading md:text-4xl">
            {t("title")}
          </h2>
        </header>
        <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ key, icon }) => (
            <li key={key} className="flex flex-col items-center text-center">
              <span className="inline-flex size-16 items-center justify-center rounded-full bg-brand text-brand-mark shadow-md">
                <Icon name={icon} size={28} />
              </span>
              <h3 className="mt-4 font-serif text-xl font-bold text-heading">
                {t(`${key}.title`)}
              </h3>
              <p className="mt-1 max-w-64 text-sm text-text-muted">{t(`${key}.body`)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
