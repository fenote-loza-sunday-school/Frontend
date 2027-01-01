import { z } from "zod";
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from "@/config/constants";
import { isValidPhoneNumber } from "@/lib/utils/phone";
import { STUDENT_ID_PATTERN } from "@/lib/utils/student-id";

/**
 * Registration form (ported from v1 validateRegistration) — client-side validation before
 * POST /registrations. The backend re-validates everything. Error messages are i18n keys.
 */
const NAME = /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u;
const NAME_LOOSE = /^[\p{L}\p{M} .'-]+$/u;

export const SECULAR_GRADES = [
  "KG ክፍል",
  "1ኛ ክፍል",
  "2ኛ ክፍል",
  "3ኛ ክፍል",
  "4ኛ ክፍል",
  "5ኛ ክፍል",
  "6ኛ ክፍል",
  "7ኛ ክፍል",
  "8ኛ ክፍል",
  "9ኛ ክፍል",
  "10ኛ ክፍል",
] as const;

const yesNo = z.enum(["yes", "no"], "validation.required");
/** Optional yes/no radio: "" until answered. */
const optionalYesNo = z.enum(["yes", "no", ""]);
/** Required text field; messages are i18n keys (see useZodForm). */
const text = (max: number) => z.string().trim().min(1, "validation.required").max(max);
/** Optional text field: empty, or within `max`. */
const optionalText = (max: number) => z.string().trim().max(max);

/**
 * Fields follow the school's kids form (issue #14). Everything the school marked * is required;
 * the English name, parent's occupation, health and previous-school questions are optional.
 * TODO(backend): these field changes are not agreed yet (docs/INTEGRATION.md → POST /registrations).
 */
export const registrationFieldsSchema = z.object({
  englishName: optionalText(200).refine((v) => v === "" || NAME.test(v), "validation.name"),
  amharicName: text(150).regex(NAME_LOOSE, "validation.name"),
  baptismName: text(100).regex(NAME_LOOSE, "validation.name"),
  gender: z.enum(["male", "female"], "validation.required"),
  dob: z.iso.date("validation.required"),
  secularGrade: z.enum(SECULAR_GRADES, "validation.required"),
  parentName: text(200).regex(NAME_LOOSE, "validation.name"),
  phone: text(20).refine(isValidPhoneNumber, "validation.phone"),
  address: text(500),
  confessorName: text(200).regex(NAME_LOOSE, "validation.name"),
  /** the school's transport service ("ሰርቪስ"), not church service */
  needsTransport: yesNo,
  parentOccupation: optionalText(200),
  hasHealthCondition: optionalYesNo,
  healthDetails: optionalText(500),
  attendedOtherSchool: optionalYesNo,
  otherSchoolName: optionalText(200),
  certificateSubmitted: optionalYesNo,
  studentPassword: z
    .string()
    .min(PASSWORD_MIN_LENGTH, "validation.passwordLength")
    .max(PASSWORD_MAX_LENGTH),
});
export type RegistrationFields = z.infer<typeof registrationFieldsSchema>;

/** POST /registrations response (PROPOSED contract — docs/INTEGRATION.md). */
export const registrationResultSchema = z.object({
  studentId: z.string().min(1),
  studentNumber: z.string().regex(STUDENT_ID_PATTERN),
  classId: z.string().min(1),
  className: z.string(),
  telegramUrl: z.string().startsWith("https://t.me/").nullable(),
});
export type RegistrationResult = z.infer<typeof registrationResultSchema>;
