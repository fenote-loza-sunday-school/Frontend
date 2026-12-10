import { HttpResponse, delay } from "msw";
import { ENDPOINTS } from "@/lib/api/endpoints";
import summary from "@/tests/fixtures/admin-summary.json";
import { mockApi } from "../api";

export const dashboardHandlers = [
  ...mockApi.get(ENDPOINTS.dashboard.admin, async () => {
    await delay(400); // long enough to see the loading skeletons in dev
    return HttpResponse.json(summary);
  }),
];
