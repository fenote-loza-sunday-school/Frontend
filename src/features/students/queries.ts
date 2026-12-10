"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { ENDPOINTS } from "@/lib/api/endpoints";
import { apiFetch } from "@/lib/api/http";
import { createQueryKeys } from "@/lib/api/query-keys";
import { studentListResponseSchema } from "./schemas";
import type { StudentListParams } from "./types";

/** Query-key factory for the students feature. */
export const studentKeys = createQueryKeys("students");

/** Paginated student list (GET /students). The backend decides which students this user may see. */
export function useStudents(params: StudentListParams) {
  return useQuery({
    queryKey: studentKeys.list(params),
    queryFn: ({ signal }) =>
      apiFetch(ENDPOINTS.students.list, {
        signal,
        schema: studentListResponseSchema,
        query: {
          page: params.page,
          pageSize: params.pageSize,
          search: params.search || undefined,
          sort: params.sort?.key,
          order: params.sort?.direction,
        },
      }),
    placeholderData: keepPreviousData,
  });
}
