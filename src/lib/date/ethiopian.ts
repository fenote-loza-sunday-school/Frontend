/**
 * Ethiopian (Ge'ez) calendar — conversion, formatting and school seasons.
 * Algorithm: Julian Day Number with the Ethiopic epoch 1 723 856 (ported from v1
 * apps/family-portal/src/lib/ethiopian-calendar.ts). v2 uses 1-BASED months (1 = መስከረም … 13 = ጳጉሜን).
 */

export const ETHIOPIAN_MONTHS_AM = [
  "መስከረም",
  "ጥቅምት",
  "ኅዳር",
  "ታኅሣሥ",
  "ጥር",
  "የካቲት",
  "መጋቢት",
  "ሚያዝያ",
  "ግንቦት",
  "ሰኔ",
  "ሐምሌ",
  "ነሐሴ",
  "ጳጉሜን",
] as const;

export const ETHIOPIAN_MONTHS_EN = [
  "Meskerem",
  "Tikimt",
  "Hidar",
  "Tahsas",
  "Tir",
  "Yekatit",
  "Megabit",
  "Miyazya",
  "Ginbot",
  "Sene",
  "Hamle",
  "Nehase",
  "Pagume",
] as const;

/** Index 0 = Sunday, matching Date#getUTCDay(). */
export const WEEKDAYS_AM = ["እሑድ", "ሰኞ", "ማክሰኞ", "ረቡዕ", "ሐሙስ", "ዓርብ", "ቅዳሜ"] as const;
export const WEEKDAYS_EN = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

export const ERA_SUFFIX_AM = "ዓ.ም";
export const ERA_SUFFIX_EN = "E.C.";

const ETHIOPIC_EPOCH_JDN = 1_723_856;

export interface EthiopianDate {
  year: number;
  /** 1–13 */
  month: number;
  /** 1–30 (1–5/6 in month 13) */
  day: number;
}

export function isEthiopianLeapYear(year: number) {
  return year % 4 === 3;
}

export function ethiopianMonthLength(year: number, month: number) {
  if (month >= 1 && month <= 12) return 30;
  if (month === 13) return isEthiopianLeapYear(year) ? 6 : 5;
  return 0;
}

export function isValidEthiopianDate({ year, month, day }: EthiopianDate) {
  return (
    Number.isInteger(year) &&
    Number.isInteger(month) &&
    Number.isInteger(day) &&
    year >= 1 &&
    month >= 1 &&
    month <= 13 &&
    day >= 1 &&
    day <= ethiopianMonthLength(year, month)
  );
}

function gregorianToJdn(year: number, month: number, day: number) {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32_045
  );
}

function jdnToGregorian(jdn: number) {
  const a = jdn + 32_044;
  const b = Math.floor((4 * a + 3) / 146_097);
  const c = a - Math.floor((146_097 * b) / 4);
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);
  return {
    day: e - Math.floor((153 * m + 2) / 5) + 1,
    month: m + 3 - 12 * Math.floor(m / 10),
    year: 100 * b + d - 4800 + Math.floor(m / 10),
  };
}

/** Converts using the date's UTC calendar day (pass `toEthiopian(new Date(Date.UTC(y, m-1, d)))`). */
export function toEthiopian(date: Date): EthiopianDate {
  const jdn = gregorianToJdn(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());
  const cycle = jdn - ETHIOPIC_EPOCH_JDN;
  const remainder = ((cycle % 1461) + 1461) % 1461;
  const dayOfYear = (remainder % 365) + 365 * Math.floor(remainder / 1460);
  return {
    year: 4 * Math.floor(cycle / 1461) + Math.floor(remainder / 365) - Math.floor(remainder / 1460),
    month: Math.floor(dayOfYear / 30) + 1,
    day: (dayOfYear % 30) + 1,
  };
}

/** Returns a UTC-midnight Date, or null when the Ethiopian date is invalid. */
export function toGregorian(date: EthiopianDate): Date | null {
  if (!isValidEthiopianDate(date)) return null;
  const { year, month, day } = date;
  const jdn = ETHIOPIC_EPOCH_JDN + 365 * year + Math.floor(year / 4) + 30 * (month - 1) + day - 1;
  const g = jdnToGregorian(jdn);
  return new Date(Date.UTC(g.year, g.month - 1, g.day));
}

/** `YYYY-MM-DD` (Gregorian, as sent by the API) → Ethiopian; null if malformed. */
export function isoDateToEthiopian(value: string): EthiopianDate | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const [y, m, d] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(Date.UTC(y, m - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) {
    return null;
  }
  return toEthiopian(date);
}

/** Ethiopian → `YYYY-MM-DD` Gregorian, or null. */
export function ethiopianToIsoDate(date: EthiopianDate): string | null {
  const g = toGregorian(date);
  return g ? g.toISOString().slice(0, 10) : null;
}

/** Calendar day "today" in Ethiopia (UTC+3, no DST). */
export function todayInEthiopia(now: Date = new Date()): Date {
  const shifted = new Date(now.getTime() + 3 * 60 * 60 * 1000);
  return new Date(Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth(), shifted.getUTCDate()));
}

export type DateLocale = "am" | "en";

export interface FormatOptions {
  locale?: DateLocale;
  /** include weekday, e.g. "እሑድ" (default true) */
  weekday?: boolean;
  /** include era suffix "ዓ.ም" / "E.C." (default true) */
  era?: boolean;
}

export function ethiopianMonthName(month: number, locale: DateLocale = "am") {
  const names = locale === "am" ? ETHIOPIAN_MONTHS_AM : ETHIOPIAN_MONTHS_EN;
  return names[month - 1] ?? "";
}

/**
 * Formats a Gregorian date in the Ethiopian calendar:
 * `እሑድ ኅዳር 19, 2019 ዓ.ም` (am) / `Sunday Hidar 19, 2019 E.C.` (en).
 */
export function formatEthiopianDate(date: Date, options: FormatOptions = {}) {
  const { locale = "am", weekday = true, era = true } = options;
  const et = toEthiopian(date);
  const weekdayName = (locale === "am" ? WEEKDAYS_AM : WEEKDAYS_EN)[date.getUTCDay()];
  const parts = [
    weekday ? `${weekdayName} ` : "",
    `${ethiopianMonthName(et.month, locale)} ${et.day}, ${et.year}`,
    era ? ` ${locale === "am" ? ERA_SUFFIX_AM : ERA_SUFFIX_EN}` : "",
  ];
  return parts.join("");
}

/** Formats an ISO `YYYY-MM-DD` (Gregorian) date; returns the input unchanged if it can't be parsed. */
export function formatIsoAsEthiopian(value: string, options?: FormatOptions) {
  const et = isoDateToEthiopian(value);
  if (!et) return value;
  const g = toGregorian(et);
  return g ? formatEthiopianDate(g, options) : value;
}
