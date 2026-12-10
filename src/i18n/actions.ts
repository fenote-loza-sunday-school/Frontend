"use server";

import { cookies } from "next/headers";
import { LOCALE_COOKIE } from "@/config/constants";
import { isLocale } from "./config";

/** Persists the language choice for a year. The client calls router.refresh() after. */
export async function setLocale(locale: string) {
  if (!isLocale(locale)) return;
  (await cookies()).set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
}
