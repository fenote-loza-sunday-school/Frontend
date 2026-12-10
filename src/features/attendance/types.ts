/** TODO(backend): confirm status strings. */
export const ATTENDANCE_STATUSES = ["present", "absent", "late", "excused"] as const;
export type AttendanceStatus = (typeof ATTENDANCE_STATUSES)[number];

export interface AttendanceMark {
  classId: string;
  studentId: string;
  /** Gregorian YYYY-MM-DD; display with formatIsoAsEthiopian */
  sessionDate: string;
  status: AttendanceStatus;
  notes?: string | null;
}
