import { z } from "zod";

/** GET /classes item (PROPOSED contract — docs/INTEGRATION.md). */
export const schoolClassSchema = z.object({
  id: z.string().min(1),
  name: z.string(),
  ageGroupMin: z.number().int(),
  ageGroupMax: z.number().int(),
  telegramUrl: z.string().startsWith("https://t.me/").nullable(),
  academicYearId: z.string().min(1),
});
export const classListResponseSchema = z.array(schoolClassSchema);
