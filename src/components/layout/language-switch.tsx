"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/cn";
import { SUPPORTED_LOCALES } from "@/i18n/config";
import { useLocaleSwitch } from "@/stores/locale";

/** Segmented control in the public and sign-in headers (Figma 114:27). Signed-in users use the account page. */
export function LanguageSwitch() {
  const t = useTranslations("language");
  const { locale, change, pending } = useLocaleSwitch();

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
