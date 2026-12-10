import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import jsxA11y from "eslint-plugin-jsx-a11y";
import prettier from "eslint-config-prettier/flat";

/** Hex/rgb/hsl colour literals are only allowed in src/styles (tokens are the single source of truth). */
const NO_RAW_COLOURS = {
  selector: "Literal[value=/#[0-9a-fA-F]{3,8}\\b|\\brgba?\\(|\\bhsla?\\(/]",
  message:
    "Use a semantic token (e.g. bg-surface, text-muted, var(--color-text)), not a raw colour.",
};
const NO_RAW_COLOURS_TEMPLATE = {
  selector: "TemplateElement[value.raw=/#[0-9a-fA-F]{3,8}\\b|\\brgba?\\(|\\bhsla?\\(/]",
  message: NO_RAW_COLOURS.message,
};

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    name: "v2/a11y",
    rules: { ...jsxA11y.flatConfigs.recommended.rules },
  },
  {
    name: "v2/conventions",
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": ["error", NO_RAW_COLOURS, NO_RAW_COLOURS_TEMPLATE],
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@sunday-school/*", "**/apps/*", "**/packages/*"],
              message: "v2 must not import v1 code. Copy and modernise instead.",
            },
            { group: ["../../*"], message: "Use the @/ alias for cross-folder imports." },
            {
              group: [
                "@supabase/*",
                "firebase",
                "firebase/*",
                "pg",
                "@prisma/*",
                "drizzle-orm",
                "drizzle-orm/*",
              ],
              message:
                "The frontend never talks to a database/BaaS directly. Call the backend REST API via apiFetch/serverFetch + ENDPOINTS.",
            },
          ],
        },
      ],
      "react/no-danger": "error",
      "no-console": ["error", { allow: ["warn", "error"] }],
      "@typescript-eslint/consistent-type-imports": ["error", { fixStyle: "inline-type-imports" }],
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
  },
  {
    name: "v2/tests",
    files: ["**/*.test.{ts,tsx}", "src/tests/**", "e2e/**"],
    rules: { "no-restricted-syntax": "off", "no-console": "off" },
  },
  {
    name: "v2/logger",
    files: ["src/lib/observability/logger.ts"],
    rules: { "no-console": "off" },
  },
  prettier,
  globalIgnores([
    ".next/**",
    "out/**",
    "coverage/**",
    "playwright-report/**",
    "test-results/**",
    "next-env.d.ts",
    "design/**",
    "docs/**",
    "public/mockServiceWorker.js",
    "src/lib/api/generated/**",
  ]),
]);
