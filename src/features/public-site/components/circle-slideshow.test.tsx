import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { renderWithProviders } from "@/tests/render";
import { CircleSlideshow, SLIDE_MS } from "./circle-slideshow";

const circles = [
  { key: "church", name: "Our church", photos: [{ src: "/a.png" }, { src: "/b.png" }] },
];
const labels = { pause: "Pause", play: "Play" };

function setup(reducedMotion: boolean) {
  vi.stubGlobal("matchMedia", () => ({
    matches: reducedMotion,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
  const { container } = renderWithProviders(<CircleSlideshow circles={circles} labels={labels} />);
  return () =>
    [...container.querySelectorAll("[data-active]")].findIndex(
      (el) => el.getAttribute("data-active") === "true",
    );
}
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

describe("CircleSlideshow", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("moves to the next photo, starts over after the last and stops when paused", () => {
    const active = setup(false);
    expect(active()).toBe(0);
    wait(SLIDE_MS);
    expect(active()).toBe(1);
    wait(SLIDE_MS);
    expect(active()).toBe(0);
    fireEvent.click(screen.getByRole("button", { name: "Pause" }));
    wait(SLIDE_MS * 3);
    expect(active()).toBe(0);
  });

  it("stays still with reduced motion until the visitor starts it", () => {
    const active = setup(true);
    wait(SLIDE_MS * 3);
    expect(active()).toBe(0);
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    wait(SLIDE_MS);
    expect(active()).toBe(1);
  });
});
