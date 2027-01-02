import { describe, expect, it } from "vitest";
import { sessionSchema } from "@/lib/auth/schemas";
import {
  studentAnnouncementsResponseSchema,
  studentListResponseSchema,
} from "@/features/students/schemas";
import { classListResponseSchema } from "@/features/classes/schemas";
import { registrationResultSchema } from "@/features/family/schemas";
import { adminSummarySchema } from "@/features/dashboard/schemas";
import adminSummary from "@/tests/fixtures/admin-summary.json";
import sessions from "@/tests/fixtures/sessions.json";
import studentList from "@/tests/fixtures/student-list.json";
import studentAnnouncements from "@/tests/fixtures/student-announcements.json";
import classes from "@/tests/fixtures/classes.json";
import registration from "@/tests/fixtures/registration-result.json";

/**
 * Contract safety: the fixtures (what the mocks return) must satisfy the boundary schemas.
 * Today they encode the PROPOSED contract. When the backend ships an endpoint, replace the
 * fixture with a real recorded response AND update the schema in the same PR — CI fails until both agree.
 */
describe("API contracts", () => {
  it.each(Object.entries(sessions))("session (%s)", (_role, session) =>
    expect(sessionSchema.safeParse(session).success).toBe(true),
  );
  it("student list", () =>
    expect(studentListResponseSchema.safeParse(studentList).success).toBe(true));
  it("student announcements", () =>
    expect(studentAnnouncementsResponseSchema.safeParse(studentAnnouncements).success).toBe(true));
  it("class list", () => expect(classListResponseSchema.safeParse(classes).success).toBe(true));
  it("registration result", () =>
    expect(registrationResultSchema.safeParse(registration).success).toBe(true));
  it("admin summary", () => expect(adminSummarySchema.safeParse(adminSummary).success).toBe(true));
  it("rejects drift", () => {
    const [first] = studentList.items;
    expect(
      studentListResponseSchema.safeParse({
        ...studentList,
        items: [{ ...first, enrollmentStatus: "suspended" }],
      }).success,
    ).toBe(false);
  });
});
