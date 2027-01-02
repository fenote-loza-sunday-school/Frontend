"use client";

import { useQuery } from "@tanstack/react-query";
import { ENDPOINTS } from "@/lib/api/endpoints";
import { apiFetch } from "@/lib/api/http";
import { studentKeys } from "./queries";
import { studentAnnouncementsResponseSchema } from "./schemas";

/** Announcements for one student and their class (GET /students/{id}/announcements). */
export function useStudentAnnouncements(id: string) {
  return useQuery({
    queryKey: [...studentKeys.detail(id), "announcements"],
    queryFn: ({ signal }) =>
      apiFetch(ENDPOINTS.students.announcements(id), {
        signal,
        schema: studentAnnouncementsResponseSchema,
      }),
  });
}
