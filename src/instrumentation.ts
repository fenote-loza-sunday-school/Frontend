/**
 * Server startup hook: validate env (fail fast on a bad deploy) and, while the backend
 * is not live, start MSW for server-side fetches when mocks are enabled (see mocksEnabled()).
 */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { mocksEnabled, validateEnvAtStartup } = await import("@/config/env");
  validateEnvAtStartup();

  const { devAuthBypassEnabled, devAuthRoles } = await import("@/config/dev-auth");
  if (devAuthBypassEnabled()) {
    console.warn(
      `[dev-auth] Login bypass ON: every page opens as a dev user with roles ${devAuthRoles().join(", ")}.`,
    );
  }

  if (mocksEnabled()) {
    const { server } = await import("@/tests/mocks/node");
    server.listen({ onUnhandledFrame: "bypass" });
    console.warn("[mocks] Backend calls are answered by MSW mocks (NEXT_PUBLIC_USE_MOCKS=true).");
  }
}
