import { HttpResponse } from "msw";
import { ENDPOINTS } from "@/lib/api/endpoints";
import announcements from "@/tests/fixtures/student-announcements.json";
import list from "@/tests/fixtures/student-list.json";
import { mockApi } from "../api";

/** The school year every student in the fixture is enrolled in. */
const FIXTURE_YEAR = "2019";

export const studentHandlers = [
  ...mockApi.get(ENDPOINTS.students.list, ({ request }) => {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get("page") ?? 1);
    const pageSize = Number(url.searchParams.get("pageSize") ?? 25);
    const search = url.searchParams.get("search")?.toLowerCase();
    const classCode = url.searchParams.get("class");
    const year = url.searchParams.get("year");
    const matches = list.items.filter(
      (s) =>
        (!search ||
          `${s.firstName} ${s.lastName} ${s.amharicName} ${s.studentNumber} ${s.guardianName ?? ""}`
            .toLowerCase()
            .includes(search)) &&
        (!classCode || s.currentClass === classCode) &&
        (!year || year === FIXTURE_YEAR),
    );
    const start = (page - 1) * pageSize;
    return HttpResponse.json({
      items: matches.slice(start, start + pageSize),
      total: matches.length,
      page,
      pageSize,
    });
  }),
  // detail() URL-encodes its argument, so the ":id" pattern has to be added to the list path.
  ...mockApi.get(`${ENDPOINTS.students.list}/:id`, ({ params }) => {
    const student = list.items.find((s) => s.id === params.id);
    return student
      ? HttpResponse.json(student)
      : HttpResponse.json(
          { error: { kind: "not_found", messageKey: "errors.not_found" } },
          { status: 404 },
        );
  }),
  ...mockApi.get(`${ENDPOINTS.students.list}/:id/announcements`, ({ params }) =>
    HttpResponse.json(params.id === "stu-0001" ? announcements : []),
  ),
];
