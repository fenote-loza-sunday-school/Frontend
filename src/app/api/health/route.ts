import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/**
 * Frontend liveness for the host's health checks. Served by Next itself (route handlers
 * win over the /api → backend rewrite). Echoes no configuration.
 */
export function GET() {
  return NextResponse.json(
    { ok: true, app: "fenote-loza-v2", time: new Date().toISOString() },
    { headers: { "Cache-Control": "no-store" } },
  );
}
