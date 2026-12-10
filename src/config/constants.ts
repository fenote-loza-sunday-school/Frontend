/** App-wide constants. Anything user-facing is an i18n key, not text. */

export const APP_NAME_KEY = "app.name" as const;
export const LOCALE_COOKIE = "NEXT_LOCALE" as const;
/** Theme preference (light | dark | system) and, for "system", the last resolved value (avoids a flash on reload). */
export const THEME_COOKIE = "fl_theme" as const;
export const THEME_SYSTEM_COOKIE = "fl_theme_system" as const;
export const SUPPORTED_LOCALES = ["am", "en"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "am";

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 128;

/** Upload limits mirror the `student-private-photos` bucket (migration 011). */
export const PHOTO_MAX_BYTES = 10 * 1024 * 1024;
export const REGISTRATION_MAX_REQUEST_BYTES = 22 * 1024 * 1024;
export const PHOTO_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
export type PhotoMimeType = (typeof PHOTO_MIME_TYPES)[number];
export const STORAGE_BUCKETS = { studentPhotos: "student-private-photos" } as const;

export const DEFAULT_PAGE_SIZE = 25;
export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100] as const;

/** Synthetic auth e-mail domains used by v1 (must stay identical for existing accounts). */
export const PARENT_AUTH_EMAIL_DOMAIN = "parents.invalid";
export const STUDENT_AUTH_EMAIL_DOMAIN = "students.invalid";
