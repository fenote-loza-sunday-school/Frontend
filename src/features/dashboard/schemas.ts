import { z } from "zod";

/** GET /dashboard/admin (PROPOSED contract — docs/INTEGRATION.md). */
export const adminSummarySchema = z.object({
  students: z.object({
    total: z.number().int().nonnegative(),
    newThisWeek: z.number().int().nonnegative(),
  }),
  /** Last Sunday; null when no attendance has been taken yet. */
  attendance: z
    .object({ present: z.number().int().nonnegative(), total: z.number().int().nonnegative() })
    .nullable(),
  pendingRegistrations: z.number().int().nonnegative(),
  upcomingEvents: z.number().int().nonnegative(),
});
export type AdminSummary = z.infer<typeof adminSummarySchema>;
