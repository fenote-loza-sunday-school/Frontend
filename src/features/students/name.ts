import type { Student } from "./types";

/** The student's name in the page's language, or in the other one when that is missing. */
export function studentName(student: Student, locale: string): string {
  const latin = `${student.firstName} ${student.lastName}`.trim();
  return locale === "en" ? latin || student.amharicName : student.amharicName || latin;
}
