import { z } from "zod";

/**
 * Shared response shapes (PROPOSED contract — docs/INTEGRATION.md).
 * List endpoints return { items, total, page, pageSize }; page is 1-based.
 */
export const paginated = <T extends z.ZodType>(item: T) =>
  z.object({
    items: z.array(item),
    total: z.number().int().nonnegative(),
    page: z.number().int().positive(),
    pageSize: z.number().int().positive(),
  });

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export type SortOrder = "asc" | "desc";
