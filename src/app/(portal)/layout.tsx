import type { ReactNode } from "react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { PORTAL_ROLES } from "@/lib/auth/roles";
import { requireSession } from "@/lib/auth/session";

/** Signed-in check via the backend (GET /auth/me). Per-route roles: requireScreenAccess() in each page. */
export default async function Layout({ children }: { children: ReactNode }) {
  const session = await requireSession(PORTAL_ROLES);
  return <PortalLayout session={session}>{children}</PortalLayout>;
}
