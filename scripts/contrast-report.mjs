#!/usr/bin/env node
// Prints the WCAG contrast table for every surface as Markdown (paste into docs/DESIGN-TOKENS.md).
// Usage (from v2/): pnpm tokens:contrast
// Uses Node 24's built-in TypeScript type-stripping to load the same modules the unit test uses.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  CONTRAST_PAIRS,
  SURFACES,
  THEMES,
  overridesFor,
  parseDarkTheme,
  parseTokens,
  resolveToken,
} from "../src/styles/token-audit.ts";
import { contrastRatio, wcagLevel } from "../src/lib/utils/contrast.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const { root: rootTokens, surfaces } = parseTokens(
  readFileSync(join(root, "src/styles/tokens.css"), "utf8"),
  readFileSync(join(root, "src/styles/themes/light.css"), "utf8"),
);

const dark = parseDarkTheme(readFileSync(join(root, "src/styles/themes/dark.css"), "utf8"));

let failures = 0;
for (const theme of THEMES)
  for (const name of SURFACES) {
    const surface = overridesFor(theme, name, surfaces, dark);
    console.log(`\n### ${theme} theme · surface \`${name}\`\n`);
    console.log("| Foreground | Background | Values | Ratio | Needs | Result |");
    console.log("| --- | --- | --- | ---: | ---: | --- |");
    for (const [fg, bg, min] of CONTRAST_PAIRS) {
      const f = resolveToken(fg, rootTokens, surface);
      const b = resolveToken(bg, rootTokens, surface);
      const ratio = contrastRatio(f, b);
      const pass = ratio >= min;
      if (!pass) failures += 1;
      console.log(
        `| \`${fg}\` | \`${bg}\` | ${f} / ${b} | ${ratio.toFixed(2)}:1 | ${min}:1 | ${pass ? wcagLevel(ratio) : "**FAIL**"} |`,
      );
    }
  }
if (failures > 0) {
  console.error(`\n${failures} pair(s) below the required ratio.`);
  process.exit(1);
}
