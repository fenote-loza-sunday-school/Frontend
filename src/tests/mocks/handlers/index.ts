import { attendanceHandlers } from "./attendance";
import { authHandlers } from "./auth";
import { classHandlers } from "./classes";
import { dashboardHandlers } from "./dashboard";
import { familyHandlers } from "./family";
import { studentHandlers } from "./students";

/** Mocks of the PROPOSED backend contract. Add one file per feature in this folder and spread it here. */
export const handlers = [
  ...authHandlers,
  ...studentHandlers,
  ...classHandlers,
  ...attendanceHandlers,
  ...familyHandlers,
  ...dashboardHandlers,
];
