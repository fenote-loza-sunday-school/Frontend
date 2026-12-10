import { AppError, isErrorBody, kindFromStatus } from "./errors";
import type { ApiPath } from "./endpoints";
import { REQUEST_ID_HEADER, createRequestId } from "./request-id";
import { sniffImageType } from "./image-sniff";
import { PHOTO_MAX_BYTES, PHOTO_MIME_TYPES } from "@/config/constants";

export interface FileRules {
  accept: readonly string[];
  maxBytes: number;
}

export const PHOTO_RULES: FileRules = { accept: PHOTO_MIME_TYPES, maxBytes: PHOTO_MAX_BYTES };

/**
 * Client-side checks before upload (the server re-checks everything).
 * Returns an AppError with an i18n key, or null when the file is acceptable.
 */
export async function validateFile(
  file: File,
  rules: FileRules = PHOTO_RULES,
): Promise<AppError | null> {
  if (file.size === 0) return new AppError({ kind: "validation", messageKey: "upload.empty" });
  if (file.size > rules.maxBytes)
    return new AppError({ kind: "validation", messageKey: "upload.tooLarge" });
  if (!rules.accept.includes(file.type))
    return new AppError({ kind: "validation", messageKey: "upload.badType" });
  if (rules.accept.every((t) => t.startsWith("image/"))) {
    const head = new Uint8Array(await file.slice(0, 16).arrayBuffer());
    if (sniffImageType(head) !== file.type)
      return new AppError({ kind: "validation", messageKey: "upload.badType" });
  }
  return null;
}

export interface UploadOptions {
  signal?: AbortSignal;
  onProgress?: (fraction: number) => void;
  method?: "POST" | "PUT";
}

/**
 * Multipart upload to the backend (via the same-origin /api rewrite) with progress + cancellation.
 * `path` comes from ENDPOINTS.
 * (fetch() has no upload progress, so this uses XMLHttpRequest.)
 */
export function uploadForm<T = unknown>(
  path: ApiPath,
  form: FormData,
  { signal, onProgress, method = "POST" }: UploadOptions = {},
): Promise<T> {
  const requestId = createRequestId();
  return new Promise<T>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open(method, `/api${path}`);
    xhr.withCredentials = true;
    xhr.responseType = "json";
    xhr.setRequestHeader(REQUEST_ID_HEADER, requestId);
    xhr.setRequestHeader("Accept", "application/json");
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress?.(event.loaded / event.total);
    };
    xhr.onload = () => {
      const body: unknown = xhr.response;
      if (xhr.status >= 200 && xhr.status < 300) {
        onProgress?.(1);
        resolve(body as T);
      } else if (isErrorBody(body)) {
        reject(new AppError({ ...body.error, status: xhr.status }));
      } else {
        reject(new AppError({ kind: kindFromStatus(xhr.status), status: xhr.status, requestId }));
      }
    };
    xhr.onerror = () => reject(new AppError({ kind: "network", requestId }));
    xhr.onabort = () => reject(new AppError({ kind: "aborted", requestId }));
    signal?.addEventListener("abort", () => xhr.abort(), { once: true });
    xhr.send(form);
  });
}
