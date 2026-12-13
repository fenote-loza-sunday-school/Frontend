import { z } from "zod";
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from "@/config/constants";
import { isValidPhoneNumber } from "@/lib/utils/phone";
import { isValidStudentId } from "@/lib/utils/student-id";
import { ROLES } from "./roles";

/**
 * Auth/session boundary schemas (PROPOSED contract — docs/INTEGRATION.md).
 * The backend owns authentication; the frontend only reads who is signed in.
 */
export const roleSchema = z.enum(ROLES);

/** GET /auth/me and every login response. Contains no tokens. */
export const sessionSchema = z.object({
  userId: z.string().min(1),
  firstName: z.string(),
  lastName: z.string(),
  roles: z.array(roleSchema),
  /** set when the account is a student's own login */
  studentId: z.string().min(1).nullable(),
});
export type Session = z.infer<typeof sessionSchema>;

const password = z.string().min(PASSWORD_MIN_LENGTH).max(PASSWORD_MAX_LENGTH);

/** Request bodies — also used for client-side form validation before submitting. */
export const staffLoginRequestSchema = z.object({ email: z.email("validation.email"), password });
/** Messages are i18n keys (see useZodForm). */
const phone = z
  .string()
  .trim()
  .min(1, "validation.required")
  .refine(isValidPhoneNumber, "validation.phone");
export const parentLoginRequestSchema = z.object({ phone, password });
export const parentRegisterRequestSchema = parentLoginRequestSchema.extend({
  parentName: z.string().trim().min(2, "validation.required").max(200),
});
export const studentLoginRequestSchema = z.object({
  studentId: z
    .string()
    .trim()
    .toUpperCase()
    .min(1, "validation.required")
    .refine(isValidStudentId, "validation.studentId"),
  password: z.string().min(1, "validation.required").max(128),
});

export type StaffLoginRequest = z.infer<typeof staffLoginRequestSchema>;
export type ParentLoginRequest = z.infer<typeof parentLoginRequestSchema>;
export type ParentRegisterRequest = z.infer<typeof parentRegisterRequestSchema>;
export type StudentLoginRequest = z.infer<typeof studentLoginRequestSchema>;
