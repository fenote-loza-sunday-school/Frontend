import { HttpResponse } from "msw";
import { ENDPOINTS } from "@/lib/api/endpoints";
import list from "@/tests/fixtures/student-list.json";
import { mockApi } from "../api";

export const studentHandlers = [
  ...mockApi.get(ENDPOINTS.students.list, ({ request }) => {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get("page") ?? 1);
    const pageSize = Number(url.searchParams.get("pageSize") ?? 25);
    const search = url.searchParams.get("search")?.toLowerCase();
    const items = search
      ? list.items.filter((s) =>
          `${s.firstName} ${s.lastName} ${s.amharicName} ${s.studentNumber}`
            .toLowerCase()
            .includes(search),
        )
      : list.items;
    return HttpResponse.json({ items, total: items.length, page, pageSize });
  }),
  ...mockApi.get(ENDPOINTS.students.detail(":id"), ({ params }) => {
    const student = list.items.find((s) => s.id === params.id);
    return student
      ? HttpResponse.json(student)
      : HttpResponse.json(
          { error: { kind: "not_found", messageKey: "errors.not_found" } },
          { status: 404 },
        );
  }),
];
