import { describe, expect, it, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "@/tests/render";
import { Button } from "./button";
import { FormField } from "./form-field";
import { Input } from "./input";
import { Tabs } from "./tabs";
import { IconButton } from "./icon-button";

describe("Button", () => {
  it("is a type=button by default and fires onClick", async () => {
    const onClick = vi.fn();
    renderWithProviders(<Button onClick={onClick}>ተመዝገብ</Button>);
    const button = screen.getByRole("button", { name: "ተመዝገብ" });
    expect(button).toHaveAttribute("type", "button");
    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("is disabled and busy while loading, with a localised status", () => {
    renderWithProviders(<Button loading>ግባ</Button>);
    const button = screen.getByRole("button", { name: /ግባ/ });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("status")).toHaveTextContent("በመጫን ላይ…");
  });

  it("uses semantic token classes only", () => {
    renderWithProviders(<Button variant="highlight">x</Button>);
    expect(screen.getByRole("button").className).toMatch(/bg-highlight/);
    expect(screen.getByRole("button").className).not.toMatch(/#|\[/);
  });
});

describe("IconButton", () => {
  it("has an accessible name", () => {
    renderWithProviders(<IconButton icon="close" label="ዝጋ" />);
    expect(screen.getByRole("button", { name: "ዝጋ" })).toBeInTheDocument();
  });
});

describe("FormField", () => {
  it("wires label, help, error and aria attributes to the control", () => {
    renderWithProviders(
      <FormField label="ስልክ" help="ለምሳሌ 0905097955" error="ትክክለኛ የስልክ ቁጥር ያስገቡ።" required>
        <Input name="phone" />
      </FormField>,
    );
    const input = screen.getByLabelText(/ስልክ/);
    expect(input).toBeRequired();
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription(/0905097955.*ትክክለኛ/);
    expect(screen.getByRole("alert")).toHaveTextContent("ትክክለኛ የስልክ ቁጥር ያስገቡ።");
  });
});

describe("Tabs", () => {
  it("supports arrow-key navigation (roving tabindex)", async () => {
    renderWithProviders(
      <Tabs
        label="ደረጃዎች"
        items={[
          { id: "a", label: "1", content: "panel-a" },
          { id: "b", label: "2", content: "panel-b" },
        ]}
      />,
    );
    const [first, second] = screen.getAllByRole("tab");
    expect(first).toHaveAttribute("aria-selected", "true");
    first?.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(second).toHaveAttribute("aria-selected", "true");
    expect(second).toHaveFocus();
    expect(screen.getByRole("tabpanel")).toHaveTextContent("panel-b");
  });
});
