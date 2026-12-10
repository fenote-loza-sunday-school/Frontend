import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";
import { LOCALE_COOKIE } from "@/config/constants";
import { DEFAULT_LOCALE, isLocale } from "./config";

/** Locale lives in a cookie (no /en prefix in URLs) — see ADR-0006. */
export default getRequestConfig(async () => {
  const stored = (await cookies()).get(LOCALE_COOKIE)?.value;
  const locale = isLocale(stored) ? stored : DEFAULT_LOCALE;
  return {
    locale,
    timeZone: "Africa/Addis_Ababa",
    messages: (await import(`./locales/${locale}.json`)).default,
  };
});
