"use client";

import { ENDPOINTS } from "@/lib/api/endpoints";
import { apiFetch } from "@/lib/api/http";
import { homeFor } from "@/lib/auth/guards";
import {
  type ParentLoginRequest,
  type ParentRegisterRequest,
  type Session,
  type StaffLoginRequest,
  type StudentLoginRequest,
  sessionSchema,
} from "@/lib/auth/schemas";

/**
 * Client calls for the auth screens. The backend sets/clears its httpOnly session
 * cookie; nothing is stored in JS. Each login resolves to the session plus where to go next.
 */
function withHome(session: Session) {
  return { session, redirectTo: homeFor(session.roles) };
}

export const authApi = {
  loginStaff: (body: StaffLoginRequest) =>
    apiFetch(ENDPOINTS.auth.staffLogin, { method: "POST", body, schema: sessionSchema }).then(
      withHome,
    ),
  loginParent: (body: ParentLoginRequest) =>
    apiFetch(ENDPOINTS.auth.parentLogin, { method: "POST", body, schema: sessionSchema }).then(
      withHome,
    ),
  registerParent: (body: ParentRegisterRequest) =>
    apiFetch(ENDPOINTS.auth.parentRegister, { method: "POST", body, schema: sessionSchema }).then(
      withHome,
    ),
  loginStudent: (body: StudentLoginRequest) =>
    apiFetch(ENDPOINTS.auth.studentLogin, { method: "POST", body, schema: sessionSchema }).then(
      withHome,
    ),
  logout: () => apiFetch(ENDPOINTS.auth.logout, { method: "POST" }),
};
