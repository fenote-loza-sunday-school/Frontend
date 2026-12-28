import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { buttonClasses } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import type { GroupDefinition } from "@/config/groups";
import { groupHref } from "@/config/groups";
import { HELP_LINES, toTelHref } from "@/config/help-lines";
import { findProgram } from "../content/programs";

/**
 * /register?group=… for every group except children. Only children have a registration
 * endpoint today, so this gives the phone numbers instead of a form that could not be sent.
 * TODO(backend): replace with each group's form once its fields and endpoint are agreed.
 */
export async function GroupRegistration({
  group,
  programId,
}: {
  group: GroupDefinition;
  programId: string | null;
}) {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);
  const program = findProgram(group.key, programId);
  const closed = program?.available === false;
  return (
    <Card padding="lg" className="mx-auto max-w-lg space-y-5 text-center shadow-md!">
      <header className="space-y-1">
        <h1 className="text-3xl">{t(`groups.${group.key}.registration`)}</h1>
        {program ? (
          <p className="text-text-muted">
            {t("register.groupProgram", { name: program.title[locale === "en" ? "en" : "am"] })}
          </p>
        ) : null}
      </header>
      {closed ? (
        <p>{t("register.groupClosed")}</p>
      ) : (
        <>
          <div className="space-y-1">
            <h2 className="text-lg">{t("register.groupSoonTitle")}</h2>
            <p className="text-sm text-text-muted">{t("register.groupSoonBody")}</p>
          </div>
          <ul className="space-y-3">
            {HELP_LINES.map((phone) => (
              <li key={phone}>
                <a
                  href={toTelHref(phone)}
                  className={buttonClasses({ size: "lg", fullWidth: true })}
                >
                  <Icon name="phone" />
                  {phone}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
      <Link
        href={group.hasPrograms ? groupHref(group) : "/#classes"}
        className="inline-flex min-touch items-center text-sm font-semibold text-link"
      >
        {t(group.hasPrograms ? "register.groupBack" : "programs.back")}
      </Link>
    </Card>
  );
}
