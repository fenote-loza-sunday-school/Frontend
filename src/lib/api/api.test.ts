import { describe, expect, it, vi } from "vitest";
import { http, HttpResponse, delay } from "msw";
import { z } from "zod";
import { server } from "@/tests/mocks/node";
import { sessionSchema } from "@/lib/auth/schemas";
import { ENDPOINTS } from "./endpoints";
import { AppError, kindFromStatus } from "./errors";
import { SESSION_EXPIRED_EVENT, apiFetch, withQuery } from "./http";

describe("AppError normalisation", () => {
  it.each([
    [401, "unauthorized"],
    [403, "forbidden"],
    [404, "not_found"],
    [409, "conflict"],
    [422, "validation"],
    [429, "rate_limited"],
    [500, "server"],
    [503, "unavailable"],
  ])("%i → %s", (status, kind) => expect(kindFromStatus(status)).toBe(kind));

  it("knows which errors are retryable", () => {
    expect(new AppError({ kind: "network" }).isRetryable).toBe(true);
    expect(new AppError({ kind: "validation" }).isRetryable).toBe(false);
  });
});

describe("apiFetch", () => {
  it("calls the backend through the same-origin /api prefix and validates the response", async () => {
    const data = await apiFetch(ENDPOINTS.auth.staffLogin, {
      method: "POST",
      body: { email: "teacher@mock.local", password: "password1" },
      schema: sessionSchema,
    });
    expect(data.roles).toEqual(["teacher"]);
  });

  it("builds query strings, skipping undefined values", () => {
    expect(withQuery("/api/students", { page: 2, search: undefined, order: "asc" })).toBe(
      "/api/students?page=2&order=asc",
    );
  });

  it("turns error bodies into AppError with the server's i18n key", async () => {
    await expect(
      apiFetch(ENDPOINTS.auth.staffLogin, {
        method: "POST",
        body: { email: "a@b.co", password: "wrong-password" },
      }),
    ).rejects.toMatchObject({
      kind: "unauthorized",
      status: 401,
      messageKey: "errors.invalid_credentials",
    });
  });

  it("maps field errors on 422", async () => {
    server.use(
      http.post("*/api/registrations", () =>
        HttpResponse.json(
          {
            error: {
              kind: "validation",
              messageKey: "errors.validation",
              fieldErrors: { phone: ["validation.phone"] },
            },
          },
          { status: 422 },
        ),
      ),
    );
    await expect(
      apiFetch(ENDPOINTS.registrations.create, { method: "POST", body: {} }),
    ).rejects.toMatchObject({
      kind: "validation",
      fieldErrors: { phone: ["validation.phone"] },
    });
  });

  it("fails loudly on contract drift", async () => {
    await expect(
      apiFetch(ENDPOINTS.classes.list, { schema: z.object({ somethingElse: z.string() }) }),
    ).rejects.toMatchObject({ kind: "contract" });
  });

  it("times out", async () => {
    server.use(
      http.get("*/api/slow", async () => {
        await delay(200);
        return HttpResponse.json({});
      }),
    );
    await expect(apiFetch("/slow", { timeoutMs: 20 })).rejects.toMatchObject({ kind: "timeout" });
  });

  it("maps a dead network to `network`", async () => {
    server.use(http.get("*/api/down", () => HttpResponse.error()));
    await expect(apiFetch("/down")).rejects.toMatchObject({ kind: "network" });
  });

  it("announces an expired session on 401 (but not for auth endpoints)", async () => {
    const onExpired = vi.fn();
    window.addEventListener(SESSION_EXPIRED_EVENT, onExpired);
    await expect(apiFetch(ENDPOINTS.auth.me)).rejects.toMatchObject({ kind: "unauthorized" });
    expect(onExpired).not.toHaveBeenCalled();
    server.use(http.get("*/api/students", () => HttpResponse.json({}, { status: 401 })));
    await expect(apiFetch(ENDPOINTS.students.list)).rejects.toMatchObject({ kind: "unauthorized" });
    expect(onExpired).toHaveBeenCalledOnce();
    window.removeEventListener(SESSION_EXPIRED_EVENT, onExpired);
  });
});
