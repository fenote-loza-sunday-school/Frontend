"use client";

import type { ReactNode } from "react";
import { NetworkStatus } from "@/components/feedback/network-status";
import { ToastProvider } from "@/components/ui/toast";
import type { ThemePreference } from "@/config/theme";
import { UiProvider } from "@/stores/ui";
import { AppListeners } from "./app-listeners";
import { MockGate } from "./mock-gate";
import { QueryProvider } from "./query-provider";
import { ThemeProvider } from "./theme-provider";

/**
 * Every app-wide client provider, in ONE place, mounted once by src/app/layout.tsx
 * (i18n's NextIntlClientProvider wraps this from the server layout).
 *
 * Order matters — a provider can only use the ones outside it:
 *   ThemeProvider   light/dark/system (no dependencies)
 *   MockGate        waits for MSW while the backend is not live, before anything fetches
 *   UiProvider      tiny global UI state (mobile menu)
 *   ToastProvider   toasts
 *   QueryProvider   TanStack Query; uses toasts for failed mutations
 *
 * To add a provider: create src/providers/<name>-provider.tsx exporting the provider and a
 * use<Name>() hook that throws outside it, then add it here at the right depth.
 * Feature-specific state does NOT belong here — keep it in the feature or a route layout.
 */
export function AppProviders({ theme, children }: { theme: ThemePreference; children: ReactNode }) {
  return (
    <ThemeProvider initialPreference={theme}>
      <MockGate>
        <UiProvider>
          <ToastProvider>
            <QueryProvider>
              <AppListeners />
              <NetworkStatus />
              {children}
            </QueryProvider>
          </ToastProvider>
        </UiProvider>
      </MockGate>
    </ThemeProvider>
  );
}

export { useTheme } from "./theme-provider";
