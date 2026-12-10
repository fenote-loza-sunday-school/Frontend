"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { setLocale } from "@/i18n/actions";
import { type Locale, isLocale } from "@/i18n/config";

/** Current locale + a switcher that persists the choice (cookie) and re-renders. */
export function useLocaleSwitch() {
  const current = useLocale();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const locale: Locale = isLocale(current) ? current : "am";
  const change = (next: Locale) => {
    if (next === locale) return;
    startTransition(async () => {
      await setLocale(next);
      router.refresh();
    });
  };
  return { locale, change, pending };
}
