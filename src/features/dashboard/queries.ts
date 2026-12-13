"use client";

import { useQuery } from "@tanstack/react-query";
import { ENDPOINTS } from "@/lib/api/endpoints";
import { apiFetch } from "@/lib/api/http";
import { createQueryKeys } from "@/lib/api/query-keys";
import { adminSummarySchema } from "./schemas";

export const dashboardKeys = createQueryKeys("dashboard");

export function useAdminSummary() {
  return useQuery({
    queryKey: [...dashboardKeys.all, "admin"],
    queryFn: ({ signal }) =>
      apiFetch(ENDPOINTS.dashboard.admin, { signal, schema: adminSummarySchema }),
  });
}
