import type { z } from "zod";
import type { schoolClassSchema } from "./schemas";

export type SchoolClass = z.infer<typeof schoolClassSchema>;
