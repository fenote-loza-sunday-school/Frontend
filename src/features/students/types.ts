import type { z } from "zod";
import type { ClassCode } from "@/config/classes";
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
  // TODO(backend): the two filters are proposed for the admin student list (issue #17), not agreed yet.
  /** Only students who are in this class now */
  classCode?: ClassCode;
  /** Only students enrolled in this Ethiopian school year, e.g. 2019 */
  year?: number;
  sort?: { key: StudentSortKey; direction: SortOrder };
}
