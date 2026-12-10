import type { z } from "zod";
import { AppError, isErrorBody, kindFromStatus, toAppError } from "./errors";
import type { ApiPath } from "./endpoints";
import { REQUEST_ID_HEADER, createRequestId } from "./request-id";

/**
 * The ONE way the frontend calls the backend REST API.
 *
 * - `apiFetch(path)` — browser/client components. Calls same-origin `/api{path}`, which
 *   Next rewrites to the backend (next.config.ts). The backend's httpOnly session cookie
 *   rides along automatically; no tokens are ever handled in JS.
 * - `serverFetch(path)` — Server Components / server code (src/lib/api/server-fetch.ts).
 *
 * Both share `sendRequest`: timeout + cancellation, x-request-id, every failure → AppError,
 * optional zod schema validating the response (contract safety).
 * Paths come from ENDPOINTS (src/lib/api/endpoints.ts) — never hard-code them.
 */
export interface ApiRequestOptions<TSchema extends z.ZodType> extends Omit<RequestInit, "body"> {
  body?: unknown;
  schema?: TSchema;
  timeoutMs?: number;
  /** Query-string parameters; undefined values are skipped. */
  query?: Record<string, string | number | boolean | undefined>;
}

export const SESSION_EXPIRED_EVENT = "fenote:session-expired";
const DEFAULT_TIMEOUT_MS = 15_000;

export function withQuery(url: string, query?: ApiRequestOptions<z.ZodType>["query"]) {
  if (!query) return url;
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query))
    if (value !== undefined) params.set(key, String(value));
  const qs = params.toString();
  return qs ? `${url}${url.includes("?") ? "&" : "?"}${qs}` : url;
}

/** Shared request core. `label` (the API path) is used in contract errors. */
export async function sendRequest<TSchema extends z.ZodType = z.ZodUnknown>(
  url: string,
  label: string,
  {
    body,
    schema,
    timeoutMs = DEFAULT_TIMEOUT_MS,
    signal,
    headers,
    query,
    ...init
  }: ApiRequestOptions<TSchema> = {},
): Promise<z.infer<TSchema>> {
  const requestId = createRequestId();
  const timeout = AbortSignal.timeout(timeoutMs);
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;
  const isForm = typeof FormData !== "undefined" && body instanceof FormData;

  let response: Response;
  try {
    response = await fetch(withQuery(url, query), {
      ...init,
      signal: combined,
      headers: {
        Accept: "application/json",
        ...(body !== undefined && !isForm ? { "Content-Type": "application/json" } : {}),
        [REQUEST_ID_HEADER]: requestId,
        ...headers,
      },
      body: body === undefined ? undefined : isForm ? (body as FormData) : JSON.stringify(body),
    });
  } catch (error) {
    if (timeout.aborted && !signal?.aborted)
      throw new AppError({ kind: "timeout", requestId, cause: error });
    throw toAppError(error);
  }

  const payload: unknown = response.status === 204 ? null : await response.json().catch(() => null);

  if (!response.ok) {
    if (isErrorBody(payload)) {
      throw new AppError({
        ...payload.error,
        status: response.status,
        requestId: payload.error.requestId ?? requestId,
      });
    }
    throw new AppError({
      kind: kindFromStatus(response.status),
      status: response.status,
      requestId,
    });
  }

  if (!schema) return payload as z.infer<TSchema>;
  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    throw new AppError({ kind: "contract", code: label, requestId, cause: parsed.error });
  }
  return parsed.data;
}

/** Browser-side call to the backend via the same-origin /api rewrite. */
export async function apiFetch<TSchema extends z.ZodType = z.ZodUnknown>(
  path: ApiPath,
  options: ApiRequestOptions<TSchema> = {},
): Promise<z.infer<TSchema>> {
  try {
    return await sendRequest(`/api${path}`, path, { credentials: "same-origin", ...options });
  } catch (error) {
    // 401 on a normal call = the session ended → SessionExpiryListener sends the user to /login.
    if (
      error instanceof AppError &&
      error.kind === "unauthorized" &&
      typeof window !== "undefined" &&
      !path.startsWith("/auth/")
    ) {
      window.dispatchEvent(new CustomEvent(SESSION_EXPIRED_EVENT));
    }
    throw error;
  }
}
