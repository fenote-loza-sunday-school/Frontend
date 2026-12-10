import { type EthiopianDate, toEthiopian } from "./ethiopian";

/**
 * School seasons:
 *   የበጋ (bega)   = መስከረም (1) – ግንቦት (9)
 *   የክረምት (kiremt) = ሰኔ (10) – ጳጉሜን (13)
 *
 * The brief writes "ሰኔ–ጷጉሜ/መስከረም": the winter programme can run into early
 * መስከረም. That overlap is configurable here; it defaults to 0 days until the
 * school confirms the cut-off (open question in docs/SETUP-PLAN.md).
 */
export type Season = "bega" | "kiremt";

export const SEASON_CONFIG = {
  /** How many days of መስከረም still count as የክረምት (0 = none). */
  kiremtCarryIntoMeskeremDays: 0,
} as const;

export const SEASON_LABEL_KEYS: Record<Season, `seasons.${Season}`> = {
  bega: "seasons.bega",
  kiremt: "seasons.kiremt",
};

export function seasonForEthiopianDate(
  { month, day }: Pick<EthiopianDate, "month" | "day">,
  config: { kiremtCarryIntoMeskeremDays: number } = SEASON_CONFIG,
): Season {
  if (month >= 10) return "kiremt";
  if (month === 1 && day <= config.kiremtCarryIntoMeskeremDays) return "kiremt";
  return "bega";
}

export function seasonForDate(
  date: Date,
  config?: { kiremtCarryIntoMeskeremDays: number },
): Season {
  return seasonForEthiopianDate(toEthiopian(date), config);
}

/**
 * Ethiopian academic year a date belongs to. The academic year starts on
 * መስከረም 1 (or after the configured kiremt carry-over), so it equals the
 * Ethiopian year except during the carry-over days.
 */
export function academicYearForDate(date: Date, config = SEASON_CONFIG): number {
  const et = toEthiopian(date);
  return et.month === 1 && et.day <= config.kiremtCarryIntoMeskeremDays ? et.year - 1 : et.year;
}
