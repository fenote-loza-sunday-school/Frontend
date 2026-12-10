import { HttpResponse } from "msw";
import { ENDPOINTS } from "@/lib/api/endpoints";
import registration from "@/tests/fixtures/registration-result.json";
import { mockApi } from "../api";

export const familyHandlers = [
  ...mockApi.post(ENDPOINTS.registrations.create, () =>
    HttpResponse.json(registration, { status: 201 }),
  ),
];
