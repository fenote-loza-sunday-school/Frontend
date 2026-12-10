"use client";

import { useTranslations } from "next-intl";
import { Icon, type IconName } from "@/components/ui/icon";
import { THEME_PREFERENCES, type ThemePreference } from "@/config/theme";
import { cn } from "@/lib/utils/cn";
import { useTheme } from "@/providers/theme-provider";

const ICONS: Record<ThemePreference, IconName> = {
  light: "themeLight",
  dark: "themeDark",
  system: "themeSystem",
};

/** Light / dark / device theme picker. "chrome" = on the navy header (next to LanguageSwitch pill); "surface" = staff header. */
export function ThemeSwitch({
  variant = "chrome",
  className,
}: {
  variant?: "chrome" | "surface";
  className?: string;
}) {
  const chrome = variant === "chrome";
  const t = useTranslations("theme");
  const { preference, setPreference } = useTheme();
  return (
    <div
      role="group"
      aria-label={t("label")}
      className={cn(
        "inline-flex items-center rounded-full border p-0.5",
        chrome ? "border-on-chrome/20 bg-chrome" : "border-border bg-surface-muted",
        className,
      )}
    >
      {THEME_PREFERENCES.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={preference === option}
          aria-label={t(option)}
          title={t(option)}
          onClick={() => setPreference(option)}
          className={cn(
            "inline-flex size-8 items-center justify-center rounded-full transition-colors transition-standard",
            chrome
              ? preference === option
                ? "bg-highlight text-on-highlight"
                : "text-on-chrome-muted hover:bg-on-chrome/10 hover:text-on-chrome"
              : preference === option
                ? "bg-action text-on-action"
                : "text-text-muted hover:bg-nav-hover hover:text-text",
          )}
        >
          <Icon name={ICONS[option]} size={16} />
        </button>
      ))}
    </div>
  );
}
