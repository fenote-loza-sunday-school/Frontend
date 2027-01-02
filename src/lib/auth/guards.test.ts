import { describe, expect, it } from "vitest";
import { decideAccess, homeFor, requiredRolesFor, safeNextPath } from "./guards";
import { isNavItemActive, mobileNavFor, navFor } from "./nav-config";
import { SCREENS, findScreenByPath, href } from "@/config/routes";

describe("route guards", () => {
  it("leaves public pages open", () => {
    expect(decideAccess("/", null)).toEqual({ allow: true });
    expect(decideAccess("/news/some-article", null)).toEqual({ allow: true });
    expect(decideAccess("/login", null)).toEqual({ allow: true });
  });

  it("sends anonymous users to login", () => {
    expect(decideAccess("/admin", null)).toMatchObject({
      allow: false,
      redirect: "/login",
      reason: "unauthenticated",
    });
  });

  it("enforces role lists", () => {
    expect(decideAccess("/admin/finance", ["teacher"])).toMatchObject({
      allow: false,
      redirect: "/unauthorized",
    });
    expect(decideAccess("/admin/finance", ["admin"])).toEqual({ allow: true });
    expect(decideAccess("/admin/students", ["admin"])).toEqual({ allow: true });
    expect(decideAccess("/admin/students", ["super_admin"])).toEqual({ allow: true });
    for (const role of ["teacher", "coordinator", "parent", "student"] as const)
      expect(decideAccess("/admin/students", [role]), role).toMatchObject({ allow: false });
    expect(decideAccess("/super-admin/settings", ["admin"])).toMatchObject({ allow: false });
    expect(decideAccess("/family", ["parent"])).toEqual({ allow: true });
    expect(decideAccess("/family", ["student"])).toEqual({ allow: true });
    expect(decideAccess("/family", ["admin"])).toMatchObject({ allow: false });
    expect(decideAccess("/students/abc/id-card", ["student"])).toEqual({ allow: true });
    expect(decideAccess("/family/children/new", ["student"])).toMatchObject({ allow: false });
    expect(decideAccess("/family/children/new", ["parent"])).toEqual({ allow: true });
    expect(decideAccess("/family/children/new", ["admin"])).toMatchObject({ allow: false });
    expect(decideAccess("/students/abc", ["parent"])).toEqual({ allow: true });
    expect(decideAccess("/students/abc", ["student"])).toEqual({ allow: true });
    expect(decideAccess("/students/abc", ["teacher"])).toMatchObject({ allow: false });
    expect(decideAccess("/account", null)).toMatchObject({ redirect: "/login" });
    expect(decideAccess("/account", ["parent"])).toMatchObject({ allow: false });
    expect(decideAccess("/family/account", ["student"])).toEqual({ allow: true });
  });

  it("protects unknown sub-pages under protected prefixes", () => {
    expect(requiredRolesFor("/admin/some-future-page")).toEqual(["admin", "super_admin"]);
  });

  it("every non-public screen declares roles", () => {
    for (const s of SCREENS) {
      if (s.group === "portal" || s.group === "staff")
        expect("roles" in s && s.roles.length > 0, s.id).toBe(true);
    }
  });

  it("homes and safe redirects", () => {
    expect(homeFor(["teacher", "admin"])).toBe("/admin");
    expect(homeFor(["parent"])).toBe("/family");
    expect(homeFor([])).toBe("/unauthorized");
    expect(safeNextPath("/admin/students")).toBe("/admin/students");
    expect(safeNextPath("//evil.example")).toBeNull();
    expect(safeNextPath("https://evil.example")).toBeNull();
  });
});

describe("route registry", () => {
  it("matches dynamic routes and builds hrefs", () => {
    expect(findScreenByPath("/students/123/id-card")?.id).toBe("family.idCard");
    expect(href("/students/[studentId]", { studentId: "a b" })).toBe("/students/a%20b");
  });
  it("has unique ids and paths", () => {
    expect(new Set(SCREENS.map((s) => s.id)).size).toBe(SCREENS.length);
    expect(new Set(SCREENS.map((s) => s.path)).size).toBe(SCREENS.length);
  });
});

describe("navigation config", () => {
  it("uses the Figma admin groups", () => {
    expect(navFor(["admin"]).map((g) => g.labelKey)).toEqual([
      null,
      "nav.groups.studentsClasses",
      "nav.groups.education",
      "nav.groups.administration",
      "nav.groups.communication",
    ]);
  });
  it("every nav link points to a registered screen the role can open", () => {
    for (const role of [
      "super_admin",
      "admin",
      "coordinator",
      "teacher",
      "parent",
      "student",
    ] as const) {
      for (const item of navFor([role]).flatMap((g) => g.items)) {
        expect(findScreenByPath(item.href), item.href).toBeDefined();
        expect(decideAccess(item.href, [role]), `${role} → ${item.href}`).toEqual({ allow: true });
      }
    }
  });
  it("limits the bottom nav to 5 items", () => {
    expect(mobileNavFor(["super_admin"]).length).toBeLessThanOrEqual(5);
  });
  it("marks nested pages active but not the dashboard root", () => {
    expect(isNavItemActive("/admin/students", "/admin/students/list")).toBe(true);
    expect(isNavItemActive("/admin", "/admin/students")).toBe(false);
  });
});
