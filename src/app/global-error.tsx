"use client";

import { useEffect } from "react";
import { reportError } from "@/lib/observability/error-reporter";

/**
 * Last-resort boundary (root layout crashed, so no i18n provider is available).
 * Bilingual static text is intentional here.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => reportError(error, { digest: error.digest, global: true }), [error]);
  return (
    <html lang="am-ET" suppressHydrationWarning>
      <body
        style={{ fontFamily: "system-ui, sans-serif", padding: "2rem" }}
        suppressHydrationWarning
      >
        <h1>አንድ ችግር ተፈጥሯል · Something went wrong</h1>
        <button type="button" onClick={reset}>
          እንደገና ሞክር · Try again
        </button>
      </body>
    </html>
  );
}
