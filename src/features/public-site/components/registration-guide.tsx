import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Icon } from "@/components/ui/icon";
import { Tabs } from "@/components/ui/tabs";
import { HELP_LINES } from "@/config/help-lines";

const STEPS = ["1", "2", "3", "4", "5"] as const;

/** Figma 114:147 — five-step registration guide in tabs, with the church photo and help lines. */
export async function RegistrationGuide() {
  const t = await getTranslations("home");
  return (
    <section aria-labelledby="guide-title" className="border-y border-border bg-surface py-12">
      <div className="container-page space-y-6">
        <header className="space-y-1">
          <p className="text-xs font-medium tracking-wide text-eyebrow">{t("guideEyebrow")}</p>
          <h2 id="guide-title" className="font-serif text-2xl font-bold text-heading md:text-3xl">
            {t("guideTitle")}
          </h2>
        </header>
        <Tabs
          label={t("guideTabsLabel")}
          items={STEPS.map((step) => ({
            id: `step-${step}`,
            label: `${step}. ${t(`steps.${step}.tab`)}`,
            content: (
              <div className="grid gap-6 rounded-lg border border-border bg-surface-muted p-6 md:grid-cols-[1fr_auto] md:p-8">
                <div className="space-y-4">
                  <p className="text-sm font-semibold text-eyebrow">
                    {t(`steps.${step}.subtitle`)}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-heading">
                    {t(`steps.${step}.title`)}
                  </h3>
                  <ul className="space-y-2">
                    {[t(`steps.${step}.item1`), t(`steps.${step}.item2`)].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 rounded-md border border-border bg-surface p-3 text-text"
                      >
                        <Icon
                          name="checkCircle"
                          size={18}
                          className="mt-0.5 shrink-0 text-success"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm text-text-muted">
                    {t("guideHelp", { phones: HELP_LINES.join(" · ") })}
                  </p>
                </div>
                <Image
                  src="/images/home-church.png"
                  alt={t("guideImageAlt")}
                  width={299}
                  height={400}
                  className="hidden h-64 w-48 rounded-lg object-cover md:block"
                />
              </div>
            ),
          }))}
        />
      </div>
    </section>
  );
}
