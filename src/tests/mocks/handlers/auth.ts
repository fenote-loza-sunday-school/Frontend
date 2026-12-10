import { HttpResponse } from "msw";
import { ENDPOINTS } from "@/lib/api/endpoints";
import sessions from "@/tests/fixtures/sessions.json";
import { MOCK_SESSION_COOKIE, mockApi } from "../api";

/**
 * Mock auth. Logging in sets a mock session cookie whose value is the role, so the
 * proxy, layouts and /auth/me behave like the real flow. Mock accounts (README):
 *   staff:  <role>@mock.local (admin | super_admin | coordinator | teacher), any 8+ char password
 *   parent: any phone + password · student: any ID + password · password "wrong-password" → 401
 */
type MockRole = keyof typeof sessions;
const isMockRole = (value: unknown): value is MockRole =>
  typeof value === "string" && value in sessions;

const invalid = () =>
  HttpResponse.json(
    {
      error: {
        kind: "unauthorized",
        code: "invalid_credentials",
        messageKey: "errors.invalid_credentials",
      },
    },
    { status: 401 },
  );

function signIn(role: MockRole) {
  return HttpResponse.json(sessions[role], {
    headers: { "Set-Cookie": `${MOCK_SESSION_COOKIE}=${role}; Path=/; SameSite=Lax` },
  });
}

export const authHandlers = [
  ...mockApi.get(ENDPOINTS.auth.me, ({ cookies }) => {
    const role = cookies[MOCK_SESSION_COOKIE];
    return isMockRole(role)
      ? HttpResponse.json(sessions[role])
      : HttpResponse.json(
          { error: { kind: "unauthorized", messageKey: "errors.unauthorized" } },
          { status: 401 },
        );
  }),
  ...mockApi.post(ENDPOINTS.auth.staffLogin, async ({ request }) => {
    const body = (await request.json()) as { email?: string; password?: string };
    if (body.password === "wrong-password") return invalid();
    const role = body.email?.split("@")[0];
    return signIn(isMockRole(role) && !["parent", "student"].includes(role) ? role : "admin");
  }),
  ...mockApi.post(ENDPOINTS.auth.parentLogin, async ({ request }) => {
    const body = (await request.json()) as { password?: string };
    return body.password === "wrong-password" ? invalid() : signIn("parent");
  }),
  ...mockApi.post(ENDPOINTS.auth.parentRegister, () => signIn("parent")),
  ...mockApi.post(ENDPOINTS.auth.studentLogin, async ({ request }) => {
    const body = (await request.json()) as { password?: string };
    return body.password === "wrong-password" ? invalid() : signIn("student");
  }),
  ...mockApi.post(
    ENDPOINTS.auth.logout,
    () =>
      new HttpResponse(null, {
        status: 204,
        headers: { "Set-Cookie": `${MOCK_SESSION_COOKIE}=; Path=/; Max-Age=0` },
      }),
  ),
];
