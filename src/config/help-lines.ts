/** School help lines (Figma 114:2). Displayed with tel: links. */
export const HELP_LINES = ["0905097955", "0977308676"] as const;

export function toTelHref(localNumber: string) {
  return `tel:+251${localNumber.replace(/^0/, "")}`;
}
