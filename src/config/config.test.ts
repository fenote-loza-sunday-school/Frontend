import { afterEach, describe, expect, it, vi } from "vitest";
import { devAuthBypassEnabled, devAuthRoles, devSession } from "./dev-auth";
import { parseThemePreference, resolveTheme } from "./theme";

describe("theme preference", () => {
  it("falls back to light for missing or unknown values", () => {
    expect(parseThemePreference(undefined)).toBe("light");
    expect(parseThemePreference("purple")).toBe("light");
    expect(parseThemePreference("dark")).toBe("dark");
  });
  it("resolves system from the browser's last hint", () => {
    expect(resolveTheme("system", "dark")).toBe("dark");
    expect(resolveTheme("system", undefined)).toBe("light");
    expect(resolveTheme("dark", "light")).toBe("dark");
  });
});

describe("dev login bypass", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("is only active under next dev", () => {
    vi.stubEnv("DEV_AUTH_BYPASS", "true");
    vi.stubEnv("NODE_ENV", "production");
    expect(devAuthBypassEnabled()).toBe(false);
    vi.stubEnv("NODE_ENV", "development");
    expect(devAuthBypassEnabled()).toBe(true);
  });

  it("gives all roles by default, or only the valid ones requested", () => {
    expect(devAuthRoles()).toHaveLength(6);
    vi.stubEnv("DEV_AUTH_ROLES", "teacher, wizard ,parent");
    expect(devAuthRoles()).toEqual(["teacher", "parent"]);
    expect(devSession().studentId).toBeNull();
  });
});
