import "server-only";
import type { z } from "zod";
import { cookies, headers } from "next/headers";
import { serverEnv } from "@/config/env";
import { AppError } from "./errors";
import type { ApiPath } from "./endpoints";
import { type ApiRequestOptions, sendRequest } from "./http";
import { REQUEST_ID_HEADER } from "./request-id";

/**
 * Server Components / server code → backend REST API.
 * Forwards the user's cookies (so the backend sees its own session cookie) and the
 * request id set by src/proxy.ts. Never call the backend with any other credentials.
 */
export async function serverFetch<TSchema extends z.ZodType = z.ZodUnknown>(
  path: ApiPath,
  options: ApiRequestOptions<TSchema> = {},
): Promise<z.infer<TSchema>> {
  const { API_BASE_URL, API_TIMEOUT_MS } = serverEnv();
  if (!API_BASE_URL) throw new AppError({ kind: "unavailable", code: "api_base_url_missing" });

  const [cookieStore, incoming] = await Promise.all([cookies(), headers()]);
  const cookieHeader = cookieStore
    .getAll()
    .map(({ name, value }) => `${name}=${value}`)
    .join("; ");
  const requestId = incoming.get(REQUEST_ID_HEADER);

  return sendRequest(`${API_BASE_URL}${path}`, path, {
    timeoutMs: API_TIMEOUT_MS,
    cache: "no-store",
    ...options,
    headers: {
      ...(cookieHeader ? { Cookie: cookieHeader } : {}),
      ...(requestId ? { [REQUEST_ID_HEADER]: requestId } : {}),
      ...options.headers,
    },
  });
}
