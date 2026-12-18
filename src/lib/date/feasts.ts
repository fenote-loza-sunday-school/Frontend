import { toEthiopian, toGregorian } from "./ethiopian";

/**
 * Church feasts and school dates for the public "News & events" section.
 * Fixed feasts are Ethiopian calendar dates; the movable ones follow Orthodox
 * Easter (Fasika). School dates follow the season split in ./season.ts.
 */
export type CalendarEventKey =
  | "enkutatash"
  | "meskel"
  | "genna"
  | "timket"
  | "abiyTsom"
  | "hosanna"
  | "siklet"
  | "fasika"
  | "kiremtStart"
  | "debreTabor";

export interface CalendarEvent {
  key: CalendarEventKey;
  kind: "feast" | "school";
  /** UTC midnight. */
  date: Date;
}

const DAY_MS = 86_400_000;

function addDays(date: Date, days: number) {
  return new Date(date.getTime() + days * DAY_MS);
}

/** Orthodox Easter (Julian computus, shifted to Gregorian; valid 1900–2099). */
export function orthodoxEaster(gregorianYear: number): Date {
  const a = gregorianYear % 4;
  const b = gregorianYear % 7;
  const c = gregorianYear % 19;
  const d = (19 * c + 15) % 30;
  const e = (2 * a + 4 * b - d + 34) % 7;
  const month = Math.floor((d + e + 114) / 31);
  const day = ((d + e + 114) % 31) + 1;
  return addDays(new Date(Date.UTC(gregorianYear, month - 1, day)), 13);
}

function et(year: number, month: number, day: number) {
  return toGregorian({ year, month, day })!;
}

/** Every event of one Ethiopian year (Meskerem 1 – Pagume), in date order. */
export function eventsForEthiopianYear(year: number): CalendarEvent[] {
  const easter = orthodoxEaster(year + 8);
  const events: CalendarEvent[] = [
    { key: "enkutatash", kind: "school", date: et(year, 1, 1) },
    { key: "meskel", kind: "feast", date: et(year, 1, 17) },
    // Genna is 7 January (Tahsas 29, or Tahsas 28 in the year after a leap year).
    { key: "genna", kind: "feast", date: new Date(Date.UTC(year + 8, 0, 7)) },
    { key: "timket", kind: "feast", date: et(year, 5, 11) },
    { key: "abiyTsom", kind: "feast", date: addDays(easter, -55) },
    { key: "hosanna", kind: "feast", date: addDays(easter, -7) },
    { key: "siklet", kind: "feast", date: addDays(easter, -2) },
    { key: "fasika", kind: "feast", date: easter },
    { key: "kiremtStart", kind: "school", date: et(year, 10, 1) },
    { key: "debreTabor", kind: "feast", date: et(year, 12, 13) },
  ];
  return events.sort((x, y) => x.date.getTime() - y.date.getTime());
}

/** The next `count` events on or after `today` (a UTC-midnight date, e.g. todayInEthiopia()). */
export function upcomingEvents(today: Date, count = 4): CalendarEvent[] {
  const year = toEthiopian(today).year;
  return [...eventsForEthiopianYear(year), ...eventsForEthiopianYear(year + 1)]
    .filter((e) => e.date.getTime() >= today.getTime())
    .slice(0, count);
}

/** Whole days from `today` to `date` (both UTC midnight). */
export function daysUntil(today: Date, date: Date) {
  return Math.round((date.getTime() - today.getTime()) / DAY_MS);
}
