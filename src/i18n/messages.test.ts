import { describe, expect, it } from "vitest";
import am from "./locales/am.json";
import en from "./locales/en.json";
import { SCREENS } from "@/config/routes";
import { NAV_BY_ROLE } from "@/lib/auth/nav-config";
import { ROLE_LABEL_KEYS } from "@/lib/auth/roles";

type Tree = { [key: string]: string | Tree };

function flatten(tree: Tree, prefix = ""): Map<string, string> {
  const out = new Map<string, string>();
  for (const [key, value] of Object.entries(tree)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") out.set(path, value);
    else for (const [k, v] of flatten(value, path)) out.set(k, v);
  }
  return out;
}

const amKeys = flatten(am as Tree);
const enKeys = flatten(en as Tree);

describe("i18n catalogues", () => {
  it("am and en have exactly the same keys", () => {
    expect([...amKeys.keys()].filter((k) => !enKeys.has(k))).toEqual([]);
    expect([...enKeys.keys()].filter((k) => !amKeys.has(k))).toEqual([]);
  });

  it("has no empty strings", () => {
    for (const [k, v] of [...amKeys, ...enKeys]) expect(v.trim(), k).not.toBe("");
  });

  it("has ICU placeholders that match between locales", () => {
    const vars = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
    for (const [key, value] of amKeys)
      expect(vars(enKeys.get(key) ?? ""), key).toEqual(vars(value));
  });

  it("has a title for every screen, a label for every nav item and role", () => {
    const required = [
      ...SCREENS.map((s) => `screens.${s.id}`),
      ...Object.values(NAV_BY_ROLE).flatMap((groups) =>
        groups.flatMap((g) => [g.labelKey, ...g.items.map((i) => i.labelKey)]),
      ),
      ...Object.values(ROLE_LABEL_KEYS),
    ].filter((k): k is string => Boolean(k));
    for (const key of required) {
      expect(amKeys.has(key), `am: ${key}`).toBe(true);
      expect(enKeys.has(key), `en: ${key}`).toBe(true);
    }
  });

  it("has a message for every AppError kind", () => {
    const kinds = [
      "network",
      "timeout",
      "aborted",
      "unauthorized",
      "forbidden",
      "not_found",
      "conflict",
      "validation",
      "payload_too_large",
      "rate_limited",
      "server",
      "unavailable",
      "contract",
      "unknown",
    ];
    for (const kind of kinds) expect(amKeys.has(`errors.${kind}`), kind).toBe(true);
  });
});
