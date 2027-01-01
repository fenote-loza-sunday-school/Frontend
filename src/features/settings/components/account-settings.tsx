"use client";

import { type ReactNode, useId } from "react";
import { useTranslations } from "next-intl";
import { SignOutButton } from "@/components/layout/sign-out-button";
import { Badge, Card, Radio } from "@/components/ui";
import { SUPPORTED_LOCALES } from "@/config/constants";
import { THEME_PREFERENCES } from "@/config/theme";
import { ROLE_LABEL_KEYS } from "@/lib/auth/roles";
import { useTheme } from "@/providers/theme-provider";
import { useLocaleSwitch } from "@/stores/locale";
import { useRequiredSession } from "@/stores/session";

/** "My account" for staff, families and students. Preferences are cookies, so they apply at once. */
export function AccountSettings() {
  const t = useTranslations();
  const session = useRequiredSession();
  const { locale, change, pending } = useLocaleSwitch();
  const { preference, setPreference } = useTheme();
  const fullName = `${session.firstName} ${session.lastName}`.trim();

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="font-serif text-3xl font-bold text-heading">{t("account.title")}</h1>
        <p className="text-sm text-text-muted">
          {t("account.subtitle")} {t("account.saved")}
        </p>
      </header>

      <div className="space-y-4">
        <Section title={t("account.profile")} help={t("account.profileHelp")}>
          <dl className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <dt className="text-xs font-semibold text-text-muted">{t("account.name")}</dt>
              <dd className="font-semibold text-text">{fullName || "—"}</dd>
            </div>
            <div className="space-y-1">
              <dt className="text-xs font-semibold text-text-muted">{t("account.role")}</dt>
              <dd className="flex flex-wrap gap-2">
                {session.roles.map((role) => (
                  <Badge key={role}>{t(ROLE_LABEL_KEYS[role])}</Badge>
                ))}
              </dd>
            </div>
          </dl>
        </Section>

        <Section title={t("language.label")} help={t("account.languageHelp")}>
          <div
            role="radiogroup"
            aria-label={t("language.label")}
            aria-busy={pending || undefined}
            className="flex flex-wrap gap-x-8"
          >
            {SUPPORTED_LOCALES.map((code) => (
              <Radio
                key={code}
                name="locale"
                value={code}
                lang={code}
                label={t(`language.${code}Full`)}
                checked={locale === code}
                onChange={() => change(code)}
              />
            ))}
          </div>
        </Section>

        <Section title={t("theme.label")} help={t("account.themeHelp")}>
          <div role="radiogroup" aria-label={t("theme.label")} className="flex flex-wrap gap-x-8">
            {THEME_PREFERENCES.map((option) => (
              <Radio
                key={option}
                name="theme"
                value={option}
                label={t(`theme.${option}`)}
                checked={preference === option}
                onChange={() => setPreference(option)}
              />
            ))}
          </div>
        </Section>

        <Section title={t("account.signOutTitle")} help={t("account.signOutBody")}>
          <SignOutButton fullWidth={false} />
        </Section>
      </div>
    </div>
  );
}

function Section({ title, help, children }: { title: string; help: string; children: ReactNode }) {
  const id = useId();
  return (
    <Card as="section" aria-labelledby={id} className="space-y-3">
      <div className="space-y-1">
        <h2 id={id} className="font-serif text-lg font-bold text-heading">
          {title}
        </h2>
        <p className="text-sm text-text-muted">{help}</p>
      </div>
      {children}
    </Card>
  );
}
