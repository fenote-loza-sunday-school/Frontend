"use client";

import { useId, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { FormField, Input, Select } from "@/components/ui";
import {
  type EthiopianDate,
  ethiopianMonthLength,
  ethiopianMonthName,
  ethiopianToIsoDate,
  isoDateToEthiopian,
  toEthiopian,
  todayInEthiopia,
} from "@/lib/date/ethiopian";

/** How many Ethiopian years back the year select goes. */
const YEARS_BACK = 25;

type Parts = { day: string; month: string; year: string };
const EMPTY: Parts = { day: "", month: "", year: "" };

function partsFromIso(value: string): Parts {
  const e = isoDateToEthiopian(value);
  return e ? { day: String(e.day), month: String(e.month), year: String(e.year) } : EMPTY;
}

/** Days in the chosen month; a leap year is assumed until a year is chosen, so day 6 of ጳጉሜን stays selectable. */
const daysIn = ({ month, year }: Parts) => ethiopianMonthLength(Number(year) || 3, Number(month));

const range = (from: number, to: number) =>
  Array.from({ length: Math.abs(to - from) + 1 }, (_, i) => (from <= to ? from + i : from - i));

/**
 * Date of birth, as the school asked: typed in as an Ethiopian day/month/year, or picked from the
 * (Gregorian) calendar. Both write the same `YYYY-MM-DD` Gregorian value that the API expects.
 */
export function DateOfBirthField({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (iso: string) => void;
  error?: string;
}) {
  const t = useTranslations("register");
  const tUi = useTranslations("ui");
  const locale = useLocale() === "en" ? "en" : "am";
  const errorId = useId();
  const [parts, setParts] = useState<Parts>(() => partsFromIso(value));

  const today = todayInEthiopia();
  const thisYear = toEthiopian(today).year;
  const maxDays = parts.month ? daysIn(parts) : 30;

  const setPart = (name: keyof Parts, next: string) => {
    const updated = { ...parts, [name]: next };
    if (updated.month && Number(updated.day) > daysIn(updated)) updated.day = "";
    setParts(updated);
    const date: EthiopianDate = {
      day: Number(updated.day),
      month: Number(updated.month),
      year: Number(updated.year),
    };
    const iso = updated.day && updated.month && updated.year ? ethiopianToIsoDate(date) : null;
    onChange(iso ?? "");
  };

  const selectProps = {
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
  } as const;

  return (
    <fieldset className="space-y-3 md:col-span-2">
      <legend className="text-sm font-semibold text-text">
        {t("dob")}
        <span className="text-danger" aria-hidden="true">
          {" *"}
        </span>
        <span className="sr-only">{` (${tUi("required")})`}</span>
      </legend>
      <div className="grid grid-cols-3 gap-3">
        <FormField label={t("day")}>
          <Select
            {...selectProps}
            value={parts.day}
            onChange={(event) => setPart("day", event.target.value)}
            placeholder="—"
            options={range(1, maxDays).map((d) => ({ value: String(d), label: String(d) }))}
          />
        </FormField>
        <FormField label={t("month")}>
          <Select
            {...selectProps}
            value={parts.month}
            onChange={(event) => setPart("month", event.target.value)}
            placeholder="—"
            options={range(1, 13).map((m) => ({
              value: String(m),
              label: ethiopianMonthName(m, locale),
            }))}
          />
        </FormField>
        <FormField label={t("year")}>
          <Select
            {...selectProps}
            value={parts.year}
            onChange={(event) => setPart("year", event.target.value)}
            placeholder="—"
            options={range(thisYear, thisYear - YEARS_BACK).map((y) => ({
              value: String(y),
              label: String(y),
            }))}
          />
        </FormField>
      </div>
      <FormField label={t("dobCalendar")}>
        <Input
          {...selectProps}
          name="dob"
          type="date"
          value={value}
          max={today.toISOString().slice(0, 10)}
          onChange={(event) => {
            setParts(partsFromIso(event.target.value));
            onChange(event.target.value);
          }}
        />
      </FormField>
      {error ? (
        <p id={errorId} role="alert" className="text-xs font-semibold text-danger">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
