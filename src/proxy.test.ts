import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { proxy } from "./proxy";

const request = (path: string, cookie?: string) =>
  new NextRequest(new URL(path, "http://localhost:3100"), { headers: cookie ? { cookie } : {} });

describe("proxy", () => {
  it("lets public pages through and stamps a request id", () => {
    const response = proxy(request("/"));
    expect(response.headers.get("location")).toBeNull();
    expect(response.headers.get("x-request-id")).toBeTruthy();
  });

  it("sends a protected page without the session cookie to /login?next=…", () => {
    const location = proxy(request("/admin/students?page=2")).headers.get("location");
    expect(location).toBe("http://localhost:3100/login?next=%2Fadmin%2Fstudents%3Fpage%3D2");
  });

  it("lets a protected page through when the session cookie exists (roles are checked by the page)", () => {
    expect(proxy(request("/admin", "fl_session=abc")).headers.get("location")).toBeNull();
  });
});
