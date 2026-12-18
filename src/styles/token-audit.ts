/**
 * Single source for "which token pairs must meet which contrast ratio".
 * Used by src/styles/tokens.test.ts (CI gate), scripts/contrast-report.mjs (docs table)
 * and the dev-only /_styleguide page. Self-contained (no imports) so plain Node can load it.
 */

/** Surfaces declared in themes/light.css via [data-surface="…"]; "public" is the :root default. */
export const SURFACES = ["public", "portal", "staff", "hymns"] as const;
export type Surface = (typeof SURFACES)[number];

/** [foreground, background, minimum ratio]. 4.5 = WCAG AA body text, 3 = UI components / large text. */
export const CONTRAST_PAIRS: ReadonlyArray<readonly [string, string, number]> = [
  ["--color-text", "--color-bg", 4.5],
  ["--color-text", "--color-surface", 4.5],
  ["--color-text", "--color-callout", 4.5],
  ["--color-text-muted", "--color-bg", 4.5],
  ["--color-text-muted", "--color-surface", 4.5],
  ["--color-heading", "--color-bg", 4.5],
  ["--color-heading", "--color-surface", 4.5],
  ["--color-eyebrow", "--color-bg", 4.5],
  ["--color-eyebrow", "--color-surface", 4.5],
  ["--color-link", "--color-surface", 4.5],
  ["--color-on-action", "--color-action", 4.5],
  ["--color-on-action", "--color-action-hover", 4.5],
  ["--color-on-highlight", "--color-highlight", 4.5],
  ["--color-on-highlight", "--color-highlight-hover", 4.5],
  ["--color-on-chrome", "--color-chrome", 4.5],
  ["--color-on-chrome-muted", "--color-chrome", 4.5],
  ["--color-chrome-accent", "--color-chrome", 4.5],
  ["--color-on-nav-active", "--color-nav-active", 4.5],
  ["--color-text", "--color-nav-hover", 4.5],
  ["--color-nav-group", "--color-surface", 4.5],
  ["--color-on-brand", "--color-brand", 4.5],
  ["--color-success", "--color-success-bg", 4.5],
  ["--color-danger", "--color-danger-bg", 4.5],
  ["--color-danger", "--color-surface", 4.5],
  ["--color-warning", "--color-warning-bg", 4.5],
  ["--color-info", "--color-info-bg", 4.5],
  ["--color-border-strong", "--color-surface", 3],
  ["--color-focus", "--color-surface", 3],
  ["--color-logo-glyph", "--color-logo-ground", 4.5],
];

/** Semantic colour tokens shown as swatches in the styleguide. */
export const SEMANTIC_COLOR_TOKENS = [
  ...new Set(CONTRAST_PAIRS.flatMap(([fg, bg]) => [fg, bg])),
  "--color-surface-muted",
  "--color-surface-raised",
  "--color-border",
  "--color-brand-mark",
  "--color-chrome-accent",
  "--color-highlight-border",
  "--color-text-inverse",
] as const;

export type TokenMap = Map<string, string>;

function declarations(block: string): TokenMap {
  const map: TokenMap = new Map();
  for (const m of block.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) map.set(m[1]!, m[2]!.trim());
  return map;
}

/** Parse tokens.css (root) and themes/light.css (surface overrides). */
export function parseTokens(tokensCss: string, themeCss: string) {
  const root = declarations(tokensCss);
  const surfaces: Record<string, TokenMap> = { public: new Map() };
  for (const m of themeCss.matchAll(/\[data-surface="(\w+)"\]\s*\{([^}]*)\}/g))
    surfaces[m[1]!] = declarations(m[2]!);
  return { root, surfaces };
}

export const THEMES = ["light", "dark"] as const;
export type Theme = (typeof THEMES)[number];

/**
 * Parse themes/dark.css: the base block (`[data-theme="dark"], [data-theme="dark"] [data-surface]`)
 * and per-surface accents (`[data-theme="dark"] [data-surface="x"]`).
 */
export function parseDarkTheme(darkCss: string) {
  const baseMatch =
    /\[data-theme="dark"\],\s*\[data-theme="dark"\] \[data-surface\]\s*\{([^}]*)\}/.exec(darkCss);
  if (!baseMatch) throw new Error("dark.css: base block not found");
  const base = declarations(baseMatch[1]!);
  const surfaces: Record<string, TokenMap> = {};
  for (const m of darkCss.matchAll(/\[data-theme="dark"\] \[data-surface="(\w+)"\]\s*\{([^}]*)\}/g))
    surfaces[m[1]!] = declarations(m[2]!);
  return { base, surfaces };
}

/**
 * The effective overrides for one surface in one theme, as a single map for resolveToken().
 * light: light surface overrides. dark: dark base + dark surface accents (they replace the light ones).
 */
export function overridesFor(
  theme: Theme,
  surface: string,
  light: Record<string, TokenMap>,
  dark: { base: TokenMap; surfaces: Record<string, TokenMap> },
): TokenMap {
  if (theme === "light") return light[surface] ?? new Map();
  return new Map([...dark.base, ...(dark.surfaces[surface] ?? new Map())]);
}

/** Follow var(--x) references until a literal value. */
export function resolveToken(name: string, root: TokenMap, surface: TokenMap, depth = 0): string {
  if (depth > 10) throw new Error(`Token reference cycle at ${name}`);
  const raw = surface.get(name) ?? root.get(name);
  if (!raw) throw new Error(`Unknown token ${name}`);
  const ref = /^var\((--[\w-]+)\)$/.exec(raw);
  return ref ? resolveToken(ref[1]!, root, surface, depth + 1) : raw;
}
