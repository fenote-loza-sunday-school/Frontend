/**
 * One error type for every failure the UI can see. Never render `cause` or raw
 * server text: render `t(error.messageKey)`.
 */
export type AppErrorKind =
  | "network"
  | "timeout"
  | "aborted"
  | "unauthorized"
  | "forbidden"
  | "not_found"
  | "conflict"
  | "validation"
  | "payload_too_large"
  | "rate_limited"
  | "server"
  | "unavailable"
  | "contract"
  | "unknown";

export type FieldErrors = Record<string, string[]>;

export interface AppErrorInit {
  kind: AppErrorKind;
  status?: number;
  /** machine code from the backend, e.g. "invalid_credentials" */
  code?: string;
  /** i18n key; defaults to errors.<kind> */
  messageKey?: string;
  /** field name → i18n keys, for 422s mapped onto form fields */
  fieldErrors?: FieldErrors;
  requestId?: string;
  cause?: unknown;
}

export class AppError extends Error {
  readonly kind: AppErrorKind;
  readonly status?: number;
  readonly code?: string;
  readonly messageKey: string;
  readonly fieldErrors?: FieldErrors;
  readonly requestId?: string;

  constructor(init: AppErrorInit) {
    super(init.code ? `${init.kind}:${init.code}` : init.kind, { cause: init.cause });
    this.name = "AppError";
    this.kind = init.kind;
    this.status = init.status;
    this.code = init.code;
    this.messageKey = init.messageKey ?? `errors.${init.kind}`;
    this.fieldErrors = init.fieldErrors;
    this.requestId = init.requestId;
  }

  /** Safe to retry automatically (transient + idempotent request). */
  get isRetryable() {
    return ["network", "timeout", "server", "unavailable", "rate_limited"].includes(this.kind);
  }

  toJSON(): ErrorBody {
    return {
      error: {
        kind: this.kind,
        code: this.code,
        messageKey: this.messageKey,
        fieldErrors: this.fieldErrors,
        requestId: this.requestId,
      },
    };
  }
}

/**
 * Wire format the frontend expects for every backend error (PROPOSED contract —
 * see docs/INTEGRATION.md). Unknown bodies fall back to kindFromStatus().
 */
export interface ErrorBody {
  error: {
    kind: AppErrorKind;
    code?: string;
    messageKey: string;
    fieldErrors?: FieldErrors;
    requestId?: string;
  };
}

export function kindFromStatus(status: number): AppErrorKind {
  if (status === 401) return "unauthorized";
  if (status === 403) return "forbidden";
  if (status === 404) return "not_found";
  if (status === 408) return "timeout";
  if (status === 409) return "conflict";
  if (status === 413) return "payload_too_large";
  if (status === 400 || status === 422) return "validation";
  if (status === 429) return "rate_limited";
  if (status === 503) return "unavailable";
  if (status >= 500) return "server";
  return "unknown";
}

export function isErrorBody(value: unknown): value is ErrorBody {
  return (
    typeof value === "object" &&
    value !== null &&
    "error" in value &&
    typeof (value as ErrorBody).error === "object" &&
    typeof (value as ErrorBody).error?.kind === "string"
  );
}

export function toAppError(error: unknown): AppError {
  if (error instanceof AppError) return error;
  if (error instanceof DOMException && error.name === "AbortError")
    return new AppError({ kind: "aborted", cause: error });
  if (error instanceof DOMException && error.name === "TimeoutError")
    return new AppError({ kind: "timeout", cause: error });
  if (error instanceof TypeError) return new AppError({ kind: "network", cause: error });
  return new AppError({ kind: "unknown", cause: error });
}
