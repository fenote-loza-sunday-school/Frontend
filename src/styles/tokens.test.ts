import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { contrastRatio } from "@/lib/utils/contrast";
import {
  CONTRAST_PAIRS,
  SURFACES,
  THEMES,
  overridesFor,
  parseDarkTheme,
  parseTokens,
  resolveToken,
} from "./token-audit";

/**
 * Guards the token system: every semantic text/background pair must meet WCAG AA
 * in EVERY surface. The pair list lives in ./token-audit.ts. Change a token → this test tells you if you broke contrast.
 */
const { root, surfaces } = parseTokens(
  readFileSync(join(process.cwd(), "src/styles/tokens.css"), "utf8"),
  readFileSync(join(process.cwd(), "src/styles/themes/light.css"), "utf8"),
);

const dark = parseDarkTheme(
  readFileSync(join(process.cwd(), "src/styles/themes/dark.css"), "utf8"),
);

it("declares every surface listed in SURFACES", () => {
  expect(Object.keys(surfaces).sort()).toEqual([...SURFACES].sort());
});

it("dark base overrides every token a light surface sets (else light values leak into dark mode)", () => {
  const lightKeys = new Set(Object.values(surfaces).flatMap((map) => [...map.keys()]));
  const missing = [...lightKeys].filter((key) => !dark.base.has(key));
  expect(missing).toEqual([]);
});

const MATRIX = THEMES.flatMap((theme) => SURFACES.map((surface) => [theme, surface] as const));

describe.each(MATRIX)("%s theme, surface %s", (theme, surface) => {
  const overrides = overridesFor(theme, surface, surfaces, dark);
  it.each(CONTRAST_PAIRS)("%s on %s ≥ %d:1", (fg, bg, min) => {
    const ratio = contrastRatio(
      resolveToken(fg, root, overrides),
      resolveToken(bg, root, overrides),
    );
    expect(ratio, `${fg} on ${bg} = ${ratio.toFixed(2)}`).toBeGreaterThanOrEqual(min);
  });
});

describe("palette", () => {
  it("keeps exact Figma/logo anchors", () => {
    expect(root.get("--palette-primary-800")).toBe("#062b55");
    expect(root.get("--palette-secondary-500")).toBe("#d6a83a");
    expect(root.get("--palette-accent-500")).toBe("#0d4d97");
    expect(root.get("--palette-primary-500")).toBe("#233d5b");
    expect(root.get("--color-logo-ground")).toBe("#082c53");
    expect(root.get("--color-logo-glyph")).toBe("#f3cd6b");
  });
  it("defines 50–900 for primary, secondary and accent", () => {
    for (const scale of ["primary", "secondary", "accent"]) {
      for (const step of [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]) {
        expect(root.has(`--palette-${scale}-${step}`), `${scale}-${step}`).toBe(true);
      }
    }
  });
});
