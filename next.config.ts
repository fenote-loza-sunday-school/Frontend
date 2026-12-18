import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/**
 * Baseline security headers. A full Content-Security-Policy is applied at the
 * hosting layer (see README → "Security headers") because Next's inline
 * runtime scripts need nonces that depend on the deployment setup.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Hide the Next.js dev badge (errors still show). Dev-only; builds never render it.
  devIndicators: false,
  // v2 is its own app inside the v1 repo: stop Turbopack from treating the repo root (v1 lockfile) as the root.
  turbopack: { root: __dirname },
  typedRoutes: true,
  async rewrites() {
    // Browser → same-origin /api/* → backend REST API. Keeps the backend's session cookie
    // first-party, avoids CORS, and keeps API_BASE_URL out of the client bundle.
    // Evaluated at build time: set API_BASE_URL in the build environment. /api/health stays local.
    const apiBase = (
      process.env.API_BASE_URL ||
      (process.env.NEXT_PUBLIC_USE_MOCKS === "true" &&
      process.env.NEXT_PUBLIC_APP_ENV !== "production"
        ? "http://api.mock.local"
        : "")
    ).replace(/\/+$/, "");
    return apiBase ? [{ source: "/api/:path*", destination: `${apiBase}/:path*` }] : [];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default withNextIntl(nextConfig);
