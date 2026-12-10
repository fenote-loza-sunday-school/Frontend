import { QueryClient, type QueryClientConfig } from "@tanstack/react-query";
import { toAppError } from "./errors";

/** Exponential backoff with jitter: ~1s, ~2s, ~4s … capped at 15s. */
export function retryDelay(attempt: number) {
  const base = Math.min(1000 * 2 ** attempt, 15_000);
  return base / 2 + Math.random() * (base / 2);
}

/** Defaults from ADR-0003. One client per browser tab (created in src/providers/query-provider.tsx). */
export function createQueryClient(config: Omit<QueryClientConfig, "defaultOptions"> = {}) {
  return new QueryClient({
    ...config,
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        gcTime: 5 * 60_000,
        refetchOnWindowFocus: true,
        // Retry only transient failures, at most twice. Queries are GETs (idempotent).
        retry: (failureCount, error) => failureCount < 2 && toAppError(error).isRetryable,
        retryDelay,
        // Offline: queries pause and resume when the connection returns (see NetworkStatus banner).
        networkMode: "online",
      },
      mutations: {
        // Never auto-retry writes: they may not be idempotent.
        retry: false,
      },
    },
  });
}

/** Long-lived reference data (classes, academic years). */
export const REFERENCE_STALE_TIME = 5 * 60_000;
