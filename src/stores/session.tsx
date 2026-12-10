"use client";

import { type ReactNode, createContext, useContext } from "react";
import type { Session } from "@/lib/auth/schemas";

/**
 * Global (client) session summary, provided by protected layouts from the
 * server-side session. Contains no tokens. Never trust it for authorization.
 */
const SessionContext = createContext<Session | null>(null);

export function SessionProvider({
  session,
  children,
}: {
  session: Session | null;
  children: ReactNode;
}) {
  return <SessionContext.Provider value={session}>{children}</SessionContext.Provider>;
}

export function useSession() {
  return useContext(SessionContext);
}

export function useRequiredSession(): Session {
  const session = useContext(SessionContext);
  if (!session) throw new Error("useRequiredSession used outside a protected layout");
  return session;
}
