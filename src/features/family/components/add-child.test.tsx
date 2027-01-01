import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "@/tests/render";
import { AddChild } from "./add-child";

describe("AddChild", () => {
  it("shows the back link, the registered parent and the page heading", () => {
    renderWithProviders(<AddChild parentName="Dawit Tesfaye" />, { locale: "en" });
    expect(screen.getByRole("link", { name: "Back to family home" })).toHaveAttribute(
      "href",
      "/family",
    );
    const parent = screen.getByRole("region", { name: "Registered parent account" });
    expect(parent).toHaveTextContent("Dawit Tesfaye");
    expect(parent).toHaveTextContent("Registered");
    expect(screen.getByRole("heading", { level: 1, name: "Add another child" })).toBeVisible();
    expect(screen.getByText("The class is assigned by the child's age (KG–G5).")).toBeVisible();
  });

  it("reuses the registration form without the /register step number", () => {
    renderWithProviders(<AddChild parentName="Dawit Tesfaye" />, { locale: "en" });
    expect(screen.getByRole("heading", { level: 2, name: "Child details" })).toBeVisible();
    expect(screen.queryByText("2. Child details")).not.toBeInTheDocument();
    expect(screen.getByLabelText(/Parent or guardian full name/)).toHaveValue("Dawit Tesfaye");
  });

  it("is in Amharic by default", () => {
    renderWithProviders(<AddChild parentName="ዳዊት ተስፋዬ" />);
    expect(screen.getByRole("heading", { level: 1, name: "ሌላ ልጅ ጨምር" })).toBeVisible();
    expect(screen.getByRole("link", { name: "ወደ ቤተሰብ ገጽ ተመለስ" })).toBeVisible();
  });

  it("shows validation errors instead of submitting an empty form", async () => {
    renderWithProviders(<AddChild parentName="Dawit Tesfaye" />, { locale: "en" });
    await userEvent.click(screen.getByRole("button", { name: "Submit registration" }));
    expect((await screen.findAllByText("This field is required.")).length).toBeGreaterThan(0);
  });
});
