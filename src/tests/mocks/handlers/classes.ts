import { HttpResponse } from "msw";
import { ENDPOINTS } from "@/lib/api/endpoints";
import classes from "@/tests/fixtures/classes.json";
import { mockApi } from "../api";

export const classHandlers = [
  ...mockApi.get(ENDPOINTS.classes.list, () => HttpResponse.json(classes)),
];
