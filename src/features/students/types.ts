import type { z } from "zod";
import type { SortOrder } from "@/lib/api/schemas";
import type { studentSchema } from "./schemas";

/** A student as the backend returns it (camelCase). Derived from the zod schema — one source of truth. */
export type Student = z.infer<typeof studentSchema>;

/** Sortable fields the list endpoint accepts. TODO(backend): confirm. */
export type StudentSortKey = "studentNumber" | "firstName" | "dateOfBirth" | "createdAt";

export interface StudentListParams {
  page: number;
  pageSize: number;
  search?: string;
  sort?: { key: StudentSortKey; direction: SortOrder };
}
