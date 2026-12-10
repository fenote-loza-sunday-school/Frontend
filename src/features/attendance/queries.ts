"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ENDPOINTS } from "@/lib/api/endpoints";
import { apiFetch } from "@/lib/api/http";
import { createQueryKeys } from "@/lib/api/query-keys";
import { attendanceListSchema, attendanceMarkSchema } from "./schemas";
import type { AttendanceMark } from "./types";

export const attendanceKeys = {
  ...createQueryKeys("attendance"),
  session: (classId: string, sessionDate: string) =>
    ["attendance", "session", classId, sessionDate] as const,
};

/** Marks for one class on one day (GET /attendance?classId&date). */
export function useSessionAttendance(classId: string, sessionDate: string) {
  return useQuery({
    queryKey: attendanceKeys.session(classId, sessionDate),
    queryFn: ({ signal }) =>
      apiFetch(ENDPOINTS.attendance.session, {
        signal,
        schema: attendanceListSchema,
        query: { classId, date: sessionDate },
      }),
  });
}

/**
 * Optimistic attendance marking (the one place the brief allows optimistic UI):
 * update the cached session immediately, roll back on error, re-sync after.
 */
export function useMarkAttendance() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (mark: AttendanceMark) =>
      apiFetch(ENDPOINTS.attendance.session, {
        method: "PUT",
        body: attendanceMarkSchema.parse(mark),
      }),
    onMutate: async (mark) => {
      const key = attendanceKeys.session(mark.classId, mark.sessionDate);
      await queryClient.cancelQueries({ queryKey: key });
      const previous = queryClient.getQueryData<AttendanceMark[]>(key);
      queryClient.setQueryData<AttendanceMark[]>(key, (old = []) => [
        ...old.filter((m) => m.studentId !== mark.studentId),
        mark,
      ]);
      return { key, previous };
    },
    onError: (_error, _mark, context) => {
      if (context) queryClient.setQueryData(context.key, context.previous);
    },
    onSettled: (_data, _error, mark) =>
      queryClient.invalidateQueries({
        queryKey: attendanceKeys.session(mark.classId, mark.sessionDate),
      }),
  });
}
