import { z } from "zod";
import { paginated } from "@/lib/api/schemas";
import { CLASS_CODES } from "@/config/classes";
import { STUDENT_ID_PATTERN } from "@/lib/utils/student-id";

/**
 * Boundary schemas for the students API (PROPOSED contract — docs/INTEGRATION.md).
 * Responses are parsed through these; a mismatch becomes AppError("contract").
 */
export const ENROLLMENT_STATUSES = ["active", "inactive", "graduated", "withdrawn"] as const;

export const studentSchema = z.object({
  id: z.string().min(1),
  /** CLASS-YEAR-SEQ, e.g. G2-2019-0001; never changes when the student changes class */
  studentNumber: z.string().regex(STUDENT_ID_PATTERN).nullable(),
  firstName: z.string(),
  lastName: z.string(),
  amharicName: z.string(),
  baptismName: z.string(),
  gender: z.enum(["male", "female"]).nullable(),
  /** Gregorian YYYY-MM-DD; display with formatIsoAsEthiopian */
  dateOfBirth: z.iso.date(),
  /**
   * The class the student is in now. Never derive it from studentNumber, which keeps the first class.
   * TODO(backend): proposed field (issue #13), not agreed yet; the UI hides the class when it is missing.
   */
  currentClass: z.enum(CLASS_CODES).nullish(),
  enrollmentStatus: z.enum(ENROLLMENT_STATUSES),
  /** Absolute or /api-relative URL served by the backend, or null */
  photoUrl: z.string().nullable(),
  // TODO(backend): proposed for the student page (issue #15), not agreed yet. Shown as "not added yet" when missing.
  guardianName: z.string().nullish(),
  teacherName: z.string().nullish(),
  /** Free text, e.g. "Sunday, 8:00–10:00" */
  classTime: z.string().nullish(),
});

/** GET /students/{id}/announcements item. TODO(backend): proposed for issue #15, not agreed yet. */
export const studentAnnouncementSchema = z.object({
  id: z.string().min(1),
  /** Gregorian YYYY-MM-DD */
  date: z.iso.date(),
  title: z.string(),
  body: z.string(),
});
export const studentAnnouncementsResponseSchema = z.array(studentAnnouncementSchema);

export const studentListResponseSchema = paginated(studentSchema);
