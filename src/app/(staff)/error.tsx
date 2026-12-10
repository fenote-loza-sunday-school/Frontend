"use client";

import { useEffect } from "react";
import { ErrorState } from "@/components/ui/states";
import { reportError } from "@/lib/observability/error-reporter";

/** Route-level error boundary: localised message, retry, no raw server text. */
export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => reportError(error, { digest: error.digest }), [error]);
  return (
    <div className="container-page py-10">
      <ErrorState onRetry={reset} />
    </div>
  );
}
