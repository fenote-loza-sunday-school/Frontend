/**
 * When the home page advertisement gets its moving gold border and glow. Outside these
 * dates it is a normal, still card. Gregorian YYYY-MM-DD in Ethiopian local time; both
 * days are included. Visitors who ask for reduced motion never see the movement.
 */
export interface DateRange {
  from: string;
  to: string;
}

// TODO(content): the school must confirm the dates. This one covers Genna to Timket 2019 E.C.
export const AD_EFFECT_RANGES: readonly DateRange[] = [{ from: "2026-12-25", to: "2027-01-19" }];

/** `today` is a UTC-midnight date, e.g. todayInEthiopia(). */
export function isAdEffectActive(today: Date, ranges: readonly DateRange[] = AD_EFFECT_RANGES) {
  const day = today.toISOString().slice(0, 10);
  return ranges.some(({ from, to }) => day >= from && day <= to);
}
