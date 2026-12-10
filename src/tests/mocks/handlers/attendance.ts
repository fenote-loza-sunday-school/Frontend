import { HttpResponse } from "msw";
import { ENDPOINTS } from "@/lib/api/endpoints";
import { mockApi } from "../api";

/** In-memory attendance so marking survives a refetch during a dev session. */
const marks = new Map<string, unknown>();

export const attendanceHandlers = [
  ...mockApi.get(ENDPOINTS.attendance.session, ({ request }) => {
    const url = new URL(request.url);
    const prefix = `${url.searchParams.get("classId")}|${url.searchParams.get("date")}|`;
    return HttpResponse.json(
      [...marks.entries()].filter(([key]) => key.startsWith(prefix)).map(([, mark]) => mark),
    );
  }),
  ...mockApi.put(ENDPOINTS.attendance.session, async ({ request }) => {
    const mark = (await request.json()) as {
      classId: string;
      sessionDate: string;
      studentId: string;
    };
    marks.set(`${mark.classId}|${mark.sessionDate}|${mark.studentId}`, mark);
    return new HttpResponse(null, { status: 204 });
  }),
];
