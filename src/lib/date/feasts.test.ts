import { describe, expect, it } from "vitest";
import { toEthiopian } from "./ethiopian";
import { daysUntil, eventsForEthiopianYear, orthodoxEaster, upcomingEvents } from "./feasts";

const utc = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d));
const iso = (d: Date) => d.toISOString().slice(0, 10);

describe("orthodoxEaster", () => {
  it("matches known Ethiopian Fasika dates", () => {
    expect(iso(orthodoxEaster(2024))).toBe("2024-05-05");
    expect(iso(orthodoxEaster(2025))).toBe("2025-04-20");
    expect(iso(orthodoxEaster(2026))).toBe("2026-04-12");
    expect(iso(orthodoxEaster(2027))).toBe("2027-05-02");
  });
});

describe("eventsForEthiopianYear", () => {
  const byKey = Object.fromEntries(eventsForEthiopianYear(2019).map((e) => [e.key, e.date]));

  it("places fixed feasts on their Ethiopian dates", () => {
    expect(toEthiopian(byKey.meskel!)).toMatchObject({ year: 2019, month: 1, day: 17 });
    expect(toEthiopian(byKey.timket!)).toMatchObject({ year: 2019, month: 5, day: 11 });
    expect(iso(byKey.genna!)).toBe("2027-01-07");
    expect(toEthiopian(byKey.genna!)).toMatchObject({ month: 4, day: 29 });
  });

  it("derives the movable feasts from Fasika", () => {
    expect(iso(byKey.fasika!)).toBe("2027-05-02");
    expect(iso(byKey.siklet!)).toBe("2027-04-30");
    expect(iso(byKey.hosanna!)).toBe("2027-04-25");
    expect(iso(byKey.abiyTsom!)).toBe("2027-03-08");
  });
});

describe("upcomingEvents", () => {
  it("returns the next events in order, crossing into the next year", () => {
    const keys = upcomingEvents(utc(2026, 12, 15), 4).map((e) => e.key);
    expect(keys).toEqual(["genna", "timket", "abiyTsom", "hosanna"]);
    const late = upcomingEvents(utc(2027, 8, 25), 3).map((e) => e.key);
    expect(late).toEqual(["enkutatash", "meskel", "genna"]);
  });

  it("includes an event that falls today", () => {
    expect(upcomingEvents(utc(2027, 1, 7), 1)[0]!.key).toBe("genna");
    expect(daysUntil(utc(2026, 12, 15), utc(2027, 1, 7))).toBe(23);
  });
});
