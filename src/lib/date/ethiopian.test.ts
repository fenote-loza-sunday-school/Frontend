import { describe, expect, it } from "vitest";
import {
  ethiopianMonthLength,
  ethiopianToIsoDate,
  formatEthiopianDate,
  formatIsoAsEthiopian,
  isoDateToEthiopian,
  toEthiopian,
  toGregorian,
  todayInEthiopia,
} from "./ethiopian";
import { academicYearForDate, seasonForDate, seasonForEthiopianDate } from "./season";
import { getAge } from "./age";

const utc = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d));

describe("Gregorian ↔ Ethiopian", () => {
  it.each([
    // [gregorian, ethiopian year, month, day]
    [utc(2025, 9, 11), 2018, 1, 1], // Enkutatash 2018
    [utc(2026, 1, 7), 2018, 4, 29], // Genna (ታኅሣሥ 29)
    [utc(2026, 9, 11), 2019, 1, 1], // new year 2019
    [utc(2023, 9, 12), 2016, 1, 1], // new year after a leap Pagume
    [utc(2023, 9, 11), 2015, 13, 6], // ጳጉሜን 6 in leap year 2015
    [utc(2026, 11, 28), 2019, 3, 19], // ኅዳር 19, 2019
  ])("%s → %i-%i-%i", (date, year, month, day) => {
    expect(toEthiopian(date)).toEqual({ year, month, day });
    expect(toGregorian({ year, month, day })?.toISOString()).toBe(date.toISOString());
  });

  it("round-trips every day across a 4-year cycle", () => {
    for (let t = utc(2022, 1, 1).getTime(); t < utc(2026, 1, 1).getTime(); t += 86_400_000) {
      const date = new Date(t);
      expect(toGregorian(toEthiopian(date))?.getTime()).toBe(t);
    }
  });

  it("rejects invalid Ethiopian dates", () => {
    expect(toGregorian({ year: 2018, month: 13, day: 6 })).toBeNull(); // 2018 is not leap
    expect(toGregorian({ year: 2019, month: 0, day: 1 })).toBeNull();
    expect(toGregorian({ year: 2019, month: 2, day: 31 })).toBeNull();
    expect(ethiopianMonthLength(2019, 13)).toBe(6); // 2019 % 4 === 3
  });

  it("parses ISO strings and rejects impossible ones", () => {
    expect(isoDateToEthiopian("2026-11-28")).toEqual({ year: 2019, month: 3, day: 19 });
    expect(isoDateToEthiopian("2026-02-30")).toBeNull();
    expect(isoDateToEthiopian("28/11/2026")).toBeNull();
    expect(ethiopianToIsoDate({ year: 2019, month: 3, day: 19 })).toBe("2026-11-28");
  });
});

describe("formatting", () => {
  it("formats in Amharic with weekday and era: እሑድ ኅዳር 19, 2019 ዓ.ም pattern", () => {
    // 2026-11-29 is a Sunday → ኅዳር 20
    expect(formatEthiopianDate(utc(2026, 11, 29))).toBe("እሑድ ኅዳር 20, 2019 ዓ.ም");
  });
  it("formats in English and without parts", () => {
    expect(formatEthiopianDate(utc(2026, 11, 29), { locale: "en" })).toBe(
      "Sunday Hidar 20, 2019 E.C.",
    );
    expect(formatEthiopianDate(utc(2026, 11, 29), { weekday: false, era: false })).toBe(
      "ኅዳር 20, 2019",
    );
  });
  it("formats ISO dates and passes through bad input", () => {
    expect(formatIsoAsEthiopian("2026-01-07", { weekday: false })).toBe("ታኅሣሥ 29, 2018 ዓ.ም");
    expect(formatIsoAsEthiopian("not-a-date")).toBe("not-a-date");
  });
  it("computes today in Ethiopia (UTC+3)", () => {
    expect(todayInEthiopia(new Date("2026-12-10T22:30:00Z")).toISOString()).toBe(
      "2026-12-11T00:00:00.000Z",
    );
  });
});

describe("seasons", () => {
  it("የበጋ is መስከረም–ግንቦት and የክረምት is ሰኔ–ጳጉሜን", () => {
    expect(seasonForEthiopianDate({ month: 1, day: 1 })).toBe("bega");
    expect(seasonForEthiopianDate({ month: 9, day: 30 })).toBe("bega");
    expect(seasonForEthiopianDate({ month: 10, day: 1 })).toBe("kiremt");
    expect(seasonForEthiopianDate({ month: 13, day: 5 })).toBe("kiremt");
  });
  it("supports a configurable kiremt carry-over into መስከረም", () => {
    const config = { kiremtCarryIntoMeskeremDays: 15 };
    expect(seasonForEthiopianDate({ month: 1, day: 15 }, config)).toBe("kiremt");
    expect(seasonForEthiopianDate({ month: 1, day: 16 }, config)).toBe("bega");
  });
  it("derives season and academic year from Gregorian dates", () => {
    expect(seasonForDate(utc(2026, 12, 6))).toBe("bega");
    expect(seasonForDate(utc(2026, 7, 1))).toBe("kiremt");
    expect(academicYearForDate(utc(2026, 12, 6))).toBe(2019);
  });
});

describe("getAge", () => {
  it("counts whole years and handles birthdays", () => {
    expect(getAge("2019-12-10", utc(2026, 12, 10))).toBe(7);
    expect(getAge("2019-12-11", utc(2026, 12, 10))).toBe(6);
    expect(Number.isNaN(getAge("bad"))).toBe(true);
  });
});
