"use client";

import { useQuery } from "@tanstack/react-query";
import { ENDPOINTS } from "@/lib/api/endpoints";
import { apiFetch } from "@/lib/api/http";
import { createQueryKeys } from "@/lib/api/query-keys";
import { classListResponseSchema } from "./schemas";

export const classKeys = createQueryKeys("classes");

/** All classes visible to the user (GET /classes). Rarely changes → long staleTime. */
export function useClasses() {
  return useQuery({
    queryKey: classKeys.all,
    queryFn: ({ signal }) =>
      apiFetch(ENDPOINTS.classes.list, { signal, schema: classListResponseSchema }),
    staleTime: 10 * 60_000,
  });
}
