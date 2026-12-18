"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/cn";
import { Icon } from "@/components/ui/icon";
import { SUPPORTED_LOCALES } from "@/i18n/config";
import { useLocaleSwitch } from "@/stores/locale";

/** "pill" = public header segmented control (Figma 114:27); "button" = staff header toggle (42:10). */
export function LanguageSwitch({ variant = "pill" }: { variant?: "pill" | "button" }) {
  const t = useTranslations("language");
  const { locale, change, pending } = useLocaleSwitch();

  if (variant === "button") {
    const next = locale === "am" ? "en" : "am";
    return (
      <button
        type="button"
        onClick={() => change(next)}
        disabled={pending}
        aria-label={t("switch")}
        className="inline-flex min-touch shrink-0 items-center gap-1.5 rounded-sm border border-border bg-surface-muted px-3 text-xs font-bold whitespace-nowrap text-text"
      >
        <Icon name="language" size={16} className="hidden sm:block" />
        <span>
          {t("am")} / {t("en")}
        </span>
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label={t("label")}
      className="inline-flex items-center rounded-full border border-on-chrome/20 bg-chrome p-1"
    >
      {SUPPORTED_LOCALES.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={locale === code}
          aria-label={code === "am" ? t("amFull") : t("enFull")}
          disabled={pending}
          onClick={() => change(code)}
          className={cn(
            "min-h-9 rounded-full px-3 text-xs font-bold transition-colors transition-standard",
            locale === code
              ? "bg-highlight text-on-highlight"
              : "text-on-chrome hover:bg-on-chrome/10",
          )}
        >
          {t(code)}
        </button>
      ))}
    </div>
  );
}
