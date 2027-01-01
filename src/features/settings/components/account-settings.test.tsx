import { beforeEach, describe, expect, it, vi } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "@/providers/theme-provider";
import { SessionProvider } from "@/stores/session";
import { renderWithProviders } from "@/tests/render";
import { AccountSettings } from "./account-settings";

const { router, setLocale } = vi.hoisted(() => ({
  router: { refresh: vi.fn(), replace: vi.fn() },
  setLocale: vi.fn(),
}));
vi.mock("next/navigation", () => ({ useRouter: () => router }));
vi.mock("@/i18n/actions", () => ({ setLocale }));

function renderSettings() {
  return renderWithProviders(
    <ThemeProvider initialPreference="light">
      <SessionProvider
        session={{
          userId: "u1",
          firstName: "Sara",
          lastName: "Bekele",
          roles: ["teacher", "coordinator"],
          studentId: null,
        }}
      >
        <AccountSettings />
      </SessionProvider>
    </ThemeProvider>,
    { locale: "en" },
  );
}

describe("AccountSettings", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.matchMedia = vi.fn().mockReturnValue({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    });
  });

  it("shows the signed-in user's name and every role", () => {
    renderSettings();
    expect(screen.getByText("Sara Bekele")).toBeInTheDocument();
    expect(screen.getByText("Teacher")).toBeInTheDocument();
    expect(screen.getByText("Coordinator")).toBeInTheDocument();
  });

  it("applies and remembers the theme", async () => {
    renderSettings();
    expect(screen.getByRole("radio", { name: "Light" })).toBeChecked();
    await userEvent.click(screen.getByRole("radio", { name: "Dark" }));
    expect(screen.getByRole("radio", { name: "Dark" })).toBeChecked();
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(document.cookie).toContain("fl_theme=dark");
  });

  it("saves the language and refreshes the page", async () => {
    renderSettings();
    expect(screen.getByRole("radio", { name: "English" })).toBeChecked();
    await userEvent.click(screen.getByRole("radio", { name: "አማርኛ" }));
    expect(setLocale).toHaveBeenCalledWith("am");
    await waitFor(() => expect(router.refresh).toHaveBeenCalled());
  });

  it("signs out to the login page", async () => {
    renderSettings();
    await userEvent.click(screen.getByRole("button", { name: "Sign out" }));
    await waitFor(() => expect(router.replace).toHaveBeenCalledWith("/login"));
  });
});
