import type { Route } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { buttonClasses } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon, type IconName } from "@/components/ui/icon";
import { cn } from "@/lib/utils/cn";

const CARDS: ReadonlyArray<{
  key: "Register" | "Family" | "Staff" | "Hymns";
  href: Route;
  icon: IconName;
  featured?: boolean;
}> = [
  { key: "Register", href: "/register", icon: "personAdd", featured: true },
  { key: "Family", href: "/family", icon: "home" },
  { key: "Staff", href: "/login", icon: "teacher" },
  { key: "Hymns", href: "/hymns", icon: "church" },
];

/** Figma 114:80 — four entry cards; the first is "featured" (gold border, navy button). */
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
        {CARDS.map(({ key, href, icon, featured }) => (
          <li key={key}>
            <Card featured={featured} padding="lg" className="flex h-full flex-col gap-4">
              <span
                className={cn(
                  "inline-flex size-12 items-center justify-center rounded-md",
                  featured
                    ? "bg-brand text-brand-mark"
                    : "border border-highlight/40 bg-surface-muted text-heading",
                )}
              >
                <Icon name={icon} size={24} />
              </span>
              <h3 className="font-serif text-lg font-semibold text-heading">
                {t(`hub${key}Title`)}
              </h3>
              <p className="flex-1 text-sm text-text-muted">{t(`hub${key}Body`)}</p>
              <Link
                href={href}
                className={buttonClasses({
                  variant: featured ? "primary" : "secondary",
                  fullWidth: true,
                })}
              >
                {t(`hub${key}Cta`)}
              </Link>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
