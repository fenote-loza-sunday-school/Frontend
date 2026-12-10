"use client";

import { ENDPOINTS } from "@/lib/api/endpoints";
import { AppError } from "@/lib/api/errors";
import { type UploadOptions, uploadForm } from "@/lib/api/upload";
import { registrationResultSchema } from "./schemas";

/**
 * Registers a child for the signed-in parent: multipart (form fields + photo) with
 * progress + cancellation. Validate fields with registrationFieldsSchema and the photo
 * with validateFile() first; the response is validated at the boundary.
 */
export async function registerStudent(form: FormData, options?: UploadOptions) {
  const body = await uploadForm(ENDPOINTS.registrations.create, form, options);
  const parsed = registrationResultSchema.safeParse(body);
  if (!parsed.success)
    throw new AppError({
      kind: "contract",
      code: ENDPOINTS.registrations.create,
      cause: parsed.error,
    });
  return parsed.data;
}
