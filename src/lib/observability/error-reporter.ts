/**
 * Error-reporting hook. Disabled unless NEXT_PUBLIC_SENTRY_DSN is set AND a
 * reporter is registered (e.g. Sentry's captureException in instrumentation).
 * Keeping this as an interface avoids shipping an SDK nobody configured.
 */
export type ErrorReporter = (error: unknown, context?: Record<string, unknown>) => void;

let reporter: ErrorReporter | null = null;

export function setErrorReporter(next: ErrorReporter | null) {
  reporter = next;
}

export function isErrorReportingEnabled() {
  return Boolean(process.env.NEXT_PUBLIC_SENTRY_DSN) && reporter !== null;
}

export function reportError(error: unknown, context?: Record<string, unknown>) {
  if (!process.env.NEXT_PUBLIC_SENTRY_DSN || !reporter) return;
  try {
    reporter(error, context);
  } catch {
    // never let reporting break the app
  }
}
