import { z } from "zod";
import { ATTENDANCE_STATUSES } from "./types";

/** PUT /attendance body and GET /attendance item (PROPOSED contract — docs/INTEGRATION.md). */
export const attendanceMarkSchema = z.object({
  classId: z.string().min(1),
  studentId: z.string().min(1),
  sessionDate: z.iso.date(),
  status: z.enum(ATTENDANCE_STATUSES),
  notes: z.string().max(500).nullable().optional(),
});
export const attendanceListSchema = z.array(attendanceMarkSchema);
