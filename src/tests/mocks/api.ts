import { http, type HttpResponseResolver } from "msw";
import { MOCK_API_BASE_URL } from "@/config/env";

/**
 * Register a mock for a backend path (as written in ENDPOINTS) on BOTH routes it is reached by:
 *   browser: /api{path} (same-origin rewrite)   server: {API_BASE_URL}{path} (serverFetch)
 */
const SERVER_BASE = (process.env.API_BASE_URL || MOCK_API_BASE_URL).replace(/\/+$/, "");

function both(method: keyof typeof http) {
  return (path: string, resolver: HttpResponseResolver) => [
    http[method](`*/api${path}`, resolver),
    http[method](`${SERVER_BASE}${path}`, resolver),
  ];
}

export const mockApi = {
  get: both("get"),
  post: both("post"),
  put: both("put"),
  patch: both("patch"),
  delete: both("delete"),
};

/** Same default as the proxy (SESSION_COOKIE_NAME). */
export const MOCK_SESSION_COOKIE = process.env.SESSION_COOKIE_NAME || "fl_session";
