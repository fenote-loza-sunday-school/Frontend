import { z } from "zod";

/**
 * Typed, validated environment. Public vars MUST be referenced as literal
 * `process.env.NEXT_PUBLIC_*` so Next.js can inline them into the client bundle.
 * Validation runs at server startup (src/instrumentation.ts) and lazily on first use.
 */
const booleanFlag = z
  .enum(["true", "false", "1", "0", ""])
  .optional()
  .transform((value) => value === "true" || value === "1");

const publicSchema = z.object({
  NEXT_PUBLIC_APP_ENV: z
    .enum(["development", "staging", "production", "test"])
    .default("development"),
  NEXT_PUBLIC_APP_URL: z.url().default("http://localhost:3100"),
  NEXT_PUBLIC_USE_MOCKS: booleanFlag,
  NEXT_PUBLIC_SENTRY_DSN: z.union([z.url(), z.literal("")]).optional(),
  NEXT_PUBLIC_ENABLE_WEB_VITALS: booleanFlag,
  NEXT_PUBLIC_ENABLE_STYLEGUIDE: booleanFlag,
});

/**
 * Mock mode: MSW answers every backend call (browser + server) until the backend is live.
 * Works in dev, preview/staging builds and E2E — never when NEXT_PUBLIC_APP_ENV=production
 * (startup fails if both are set). Literal process.env reads so Next inlines them in the client.
 */
export function mocksEnabled() {
  return (
    process.env.NEXT_PUBLIC_USE_MOCKS === "true" && process.env.NEXT_PUBLIC_APP_ENV !== "production"
  );
}

/** Base URL the mocks answer on (server side) when NEXT_PUBLIC_USE_MOCKS=true and no API_BASE_URL is set. */
export const MOCK_API_BASE_URL = "http://api.mock.local";

const serverSchema = z.object({
  /**
   * The backend REST API (origin + base path, no trailing slash), e.g. https://api.example.org/v1.
   * Server-only: the browser reaches it through the /api rewrite, so it is never exposed.
   */
  API_BASE_URL: z
    .url()
    .transform((url) => url.replace(/\/+$/, ""))
    .optional(),
  /** Name of the backend's httpOnly session cookie (the proxy only checks it exists). TODO(backend): confirm. */
  SESSION_COOKIE_NAME: z.string().min(1).default("fl_session"),
  API_TIMEOUT_MS: z.coerce.number().int().positive().default(15_000),
});

export type PublicEnv = z.infer<typeof publicSchema>;
export type ServerEnv = z.infer<typeof serverSchema>;

function formatIssues(error: z.ZodError) {
  return error.issues.map((issue) => `  - ${issue.path.join(".")}: ${issue.message}`).join("\n");
}

let cachedPublic: PublicEnv | undefined;
export function publicEnv(): PublicEnv {
  if (cachedPublic) return cachedPublic;
  const parsed = publicSchema.safeParse({
    NEXT_PUBLIC_APP_ENV: process.env.NEXT_PUBLIC_APP_ENV,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_USE_MOCKS: process.env.NEXT_PUBLIC_USE_MOCKS,
    NEXT_PUBLIC_SENTRY_DSN: process.env.NEXT_PUBLIC_SENTRY_DSN,
    NEXT_PUBLIC_ENABLE_WEB_VITALS: process.env.NEXT_PUBLIC_ENABLE_WEB_VITALS,
    NEXT_PUBLIC_ENABLE_STYLEGUIDE: process.env.NEXT_PUBLIC_ENABLE_STYLEGUIDE,
  });
  if (!parsed.success) {
    throw new Error(
      `Invalid public environment variables:\n${formatIssues(parsed.error)}\nCopy .env.example to .env.local and fill it in.`,
    );
  }
  cachedPublic = parsed.data;
  return cachedPublic;
}

let cachedServer: ServerEnv | undefined;
/** Server-only variables. Throws if called in the browser. */
export function serverEnv(): ServerEnv {
  if (typeof window !== "undefined")
    throw new Error("serverEnv() must not be called in the browser");
  if (cachedServer) return cachedServer;
  const parsed = serverSchema.safeParse({
    API_BASE_URL:
      process.env.API_BASE_URL ||
      (process.env.NEXT_PUBLIC_USE_MOCKS === "true" ? MOCK_API_BASE_URL : undefined),
    SESSION_COOKIE_NAME: process.env.SESSION_COOKIE_NAME || undefined,
    API_TIMEOUT_MS: process.env.API_TIMEOUT_MS,
  });
  if (!parsed.success) {
    throw new Error(`Invalid server environment variables:\n${formatIssues(parsed.error)}`);
  }
  cachedServer = parsed.data;
  return cachedServer;
}

/** Called once at startup by instrumentation.ts so a bad deploy fails immediately. */
export function validateEnvAtStartup() {
  const env = publicEnv();
  if (env.NEXT_PUBLIC_APP_ENV === "production" && env.NEXT_PUBLIC_USE_MOCKS) {
    throw new Error(
      "NEXT_PUBLIC_USE_MOCKS=true is not allowed when NEXT_PUBLIC_APP_ENV=production.",
    );
  }
  const server = serverEnv();
  if (!server.API_BASE_URL) {
    console.warn(
      "[env] API_BASE_URL is not set: backend calls will fail. Set it, or NEXT_PUBLIC_USE_MOCKS=true to use mocks until the backend is live.",
    );
  }
}

/** Test helper: forget cached values. */
export function resetEnvCacheForTests() {
  cachedPublic = undefined;
  cachedServer = undefined;
}
