"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useReportWebVitals } from "next/web-vitals";
import { SESSION_EXPIRED_EVENT } from "@/lib/api/http";
import { logger } from "@/lib/observability/logger";

/** App-wide side effects with no UI: session expiry → /login, and opt-in web-vitals logging. */
export function AppListeners() {
  const router = useRouter();
  useEffect(() => {
    const onExpired = () => router.replace("/login?reason=expired");
    window.addEventListener(SESSION_EXPIRED_EVENT, onExpired);
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, onExpired);
  }, [router]);

  useReportWebVitals((metric) => {
    if (process.env.NEXT_PUBLIC_ENABLE_WEB_VITALS !== "true") return;
    logger.info("web-vitals", { name: metric.name, value: metric.value, rating: metric.rating });
  });
  return null;
}
