export const THEME_PREFERENCES = ["light", "dark", "system"] as const;
export type ThemePreference = (typeof THEME_PREFERENCES)[number];
export type ResolvedTheme = "light" | "dark";

/** Light is the approved default palette; dark is opt-in per user. */
export const DEFAULT_THEME: ThemePreference = "light";

export function parseThemePreference(value: string | undefined | null): ThemePreference {
  return (THEME_PREFERENCES as readonly string[]).includes(value ?? "")
    ? (value as ThemePreference)
    : DEFAULT_THEME;
}

/** What to render on the server: the preference, or for "system" the last value the browser reported. */
export function resolveTheme(
  preference: ThemePreference,
  systemHint: string | undefined | null,
): ResolvedTheme {
  if (preference !== "system") return preference;
  return systemHint === "dark" ? "dark" : "light";
}
