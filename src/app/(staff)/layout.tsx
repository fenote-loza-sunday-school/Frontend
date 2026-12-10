import type { ReactNode } from "react";
import { StaffShell } from "@/components/layout/staff-shell";
import { STAFF_ROLES } from "@/lib/auth/roles";
import { requireSession } from "@/lib/auth/session";

/** Signed-in check via the backend (GET /auth/me). Per-route roles: requireScreenAccess() in each page. */
export default async function Layout({ children }: { children: ReactNode }) {
  const session = await requireSession(STAFF_ROLES);
  return <StaffShell session={session}>{children}</StaffShell>;
}
