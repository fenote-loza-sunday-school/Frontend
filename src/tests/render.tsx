import type { ReactElement, ReactNode } from "react";
import { render, type RenderOptions } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { QueryClientProvider } from "@tanstack/react-query";
import { createQueryClient } from "@/lib/api/query-client";
import am from "@/i18n/locales/am.json";
import en from "@/i18n/locales/en.json";

/** Render with i18n + a fresh QueryClient. Default locale: Amharic (like the app). */
export function renderWithProviders(
  ui: ReactElement,
  { locale = "am", ...options }: RenderOptions & { locale?: "am" | "en" } = {},
) {
  const queryClient = createQueryClient();
  queryClient.setDefaultOptions({ queries: { retry: false } });
  function Wrapper({ children }: { children: ReactNode }) {
    return (
      <NextIntlClientProvider
        locale={locale}
        messages={locale === "am" ? am : en}
        timeZone="Africa/Addis_Ababa"
      >
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
      </NextIntlClientProvider>
    );
  }
  return { queryClient, ...render(ui, { wrapper: Wrapper, ...options }) };
}
