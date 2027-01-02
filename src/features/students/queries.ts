"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { ENDPOINTS } from "@/lib/api/endpoints";
import { apiFetch } from "@/lib/api/http";
import { createQueryKeys } from "@/lib/api/query-keys";
import { studentListResponseSchema, studentSchema } from "./schemas";
import type { StudentListParams } from "./types";

/** Query-key factory for the students feature. */
export const studentKeys = createQueryKeys("students");

/** Paginated student list (GET /students). The backend decides which students this user may see. */
export function useStudents(params: StudentListParams, { enabled = true } = {}) {
  return useQuery({
    enabled,
    queryKey: studentKeys.list(params),
    queryFn: ({ signal }) =>
      apiFetch(ENDPOINTS.students.list, {
        signal,
        schema: studentListResponseSchema,
        query: {
          page: params.page,
          pageSize: params.pageSize,
          search: params.search || undefined,
          class: params.classCode,
          year: params.year,
          sort: params.sort?.key,
          order: params.sort?.direction,
        },
      }),
    placeholderData: keepPreviousData,
  });
}

/** One student (GET /students/{id}). Pass null while there is no id to load. */
export function useStudent(id: string | null) {
  return useQuery({
    queryKey: studentKeys.detail(id ?? ""),
    queryFn: ({ signal }) =>
      apiFetch(ENDPOINTS.students.detail(id ?? ""), { signal, schema: studentSchema }),
    enabled: id !== null,
  });
}
