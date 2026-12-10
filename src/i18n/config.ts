import { DEFAULT_LOCALE, type Locale, SUPPORTED_LOCALES } from "@/config/constants";

export { DEFAULT_LOCALE, SUPPORTED_LOCALES, type Locale };

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

/** BCP-47 tags used for <html lang> and Intl APIs. */
export const LOCALE_TAGS: Record<Locale, string> = { am: "am-ET", en: "en" };
