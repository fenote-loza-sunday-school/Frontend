import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { findGroup, registerHref } from "@/config/groups";
import { PageBanner, programsFor } from "@/features/public-site";

interface Props {
  params: Promise<{ group: string }>;
}

async function load(params: Props["params"]) {
  const group = findGroup((await params).group);
  if (!group?.hasPrograms) notFound();
  return group;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [group, t] = await Promise.all([load(params), getTranslations()]);
  return { title: `${t(`groups.${group.key}.title`)} · ${t("screens.public.programs")}` };
}

/** Programmes of one group (youth, adults), each with its availability tag and registration. */
export default async function ProgramsPage({ params }: Props) {
  const [group, t, locale] = await Promise.all([load(params), getTranslations(), getLocale()]);
  const lang = locale === "en" ? "en" : "am";
  return (
    <>
      <PageBanner
        eyebrow={t("programs.eyebrow")}
        title={t(`groups.${group.key}.title`)}
        lead={t(`groups.${group.key}.body`)}
      />
      <section aria-labelledby="programs-title" className="container-page space-y-6 py-14">
        <h2 id="programs-title" className="text-xl">
          {t("programs.lead")}
        </h2>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programsFor(group.key).map((program) => (
            <li key={program.id}>
              <Card padding="lg" className="flex h-full flex-col gap-4 shadow-md!">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex size-12 items-center justify-center rounded-md bg-brand text-brand-mark">
                    <Icon name={program.icon} size={24} />
                  </span>
                  <Badge tone={program.available ? "success" : "danger"}>
                    {t(program.available ? "programs.available" : "programs.unavailable")}
                  </Badge>
                </div>
                <h3 className="text-lg">{program.title[lang]}</h3>
                <p className="flex-1 text-sm text-text-muted">{program.body[lang]}</p>
                {program.available ? (
                  <Link
                    href={registerHref(group.key, program.id)}
                    aria-label={`${t("programs.register")} – ${program.title[lang]}`}
                    className={buttonClasses({ fullWidth: true })}
                  >
                    {t("programs.register")}
                  </Link>
                ) : (
                  <Button variant="secondary" fullWidth disabled>
                    {t("programs.closed")}
                  </Button>
                )}
              </Card>
            </li>
          ))}
        </ul>
        <Link
          href="/#classes"
          className="inline-flex min-touch items-center gap-1 text-sm font-semibold text-link"
        >
          <Icon name="chevronLeft" size={16} />
          {t("programs.back")}
        </Link>
      </section>
    </>
  );
}
