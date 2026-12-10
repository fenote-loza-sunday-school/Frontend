import { describe, expect, it, vi } from "vitest";
import { useState } from "react";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "@/tests/render";
import { SectionErrorBoundary } from "./section-error-boundary";

let shouldThrow = true;
function Flaky() {
  if (shouldThrow) throw new Error("boom");
  return <p>widget ok</p>;
}

function Page() {
  const [n] = useState(0);
  return (
    <div>
      <p>rest of page {n}</p>
      <SectionErrorBoundary>
        <Flaky />
      </SectionErrorBoundary>
    </div>
  );
}

describe("SectionErrorBoundary", () => {
  it("contains a crash to its section and recovers on retry", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    renderWithProviders(<Page />);
    expect(screen.getByText(/rest of page/)).toBeInTheDocument();
    expect(screen.getByRole("alert")).toBeInTheDocument();

    shouldThrow = false;
    await userEvent.click(screen.getByRole("button"));
    expect(screen.getByText("widget ok")).toBeInTheDocument();
  });
});
