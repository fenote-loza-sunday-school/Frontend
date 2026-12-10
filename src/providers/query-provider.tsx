"use client";

import { type ReactNode, useEffect, useState } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useToast } from "@/components/ui/toast";
import { toAppError } from "@/lib/api/errors";
import { createQueryClient } from "@/lib/api/query-client";
import { reportError } from "@/lib/observability/error-reporter";

declare module "@tanstack/react-query" {
  interface Register {
    mutationMeta: {
      /** false = the caller shows its own error UI (e.g. form field errors), so skip the global toast. */
      errorToast?: boolean;
    };
  }
}

/**
 * TanStack Query, one client per browser tab. Failed MUTATIONS show a translated toast
 * automatically (opt out with `meta: { errorToast: false }`). Failed QUERIES render
 * <ErrorState> where the data was supposed to be, so they are not toasted.
 */
export function QueryProvider({ children }: { children: ReactNode }) {
  const toast = useToast();
  const t = useTranslations();
  const [client] = useState(() => createQueryClient());

  useEffect(
    () =>
      client.getMutationCache().subscribe((event) => {
        if (event.type !== "updated" || event.action.type !== "error") return;
        const appError = toAppError(event.action.error);
        if (appError.kind !== "validation") reportError(appError);
        if (event.mutation.options.meta?.errorToast === false || appError.kind === "aborted")
          return;
        toast({ tone: "danger", message: t(appError.messageKey as "errors.unknown") });
      }),
    [client, toast, t],
  );

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
