/**
 * Sunday-school classes (Figma 114:219). Age ranges are by age at registration.
 * The backend assigns the class; this list is only for UI (labels, previews).
 */
export const CLASS_CODES = ["KG", "G1", "G2", "G3", "G4", "G5"] as const;
export type ClassCode = (typeof CLASS_CODES)[number];

export interface ClassDefinition {
  code: ClassCode;
  /** i18n key under `classes.` */
  labelKey: `classes.${ClassCode}`;
  minAge: number;
  /** null = open-ended (11+) */
  maxAge: number | null;
}

export const CLASSES: readonly ClassDefinition[] = [
  { code: "KG", labelKey: "classes.KG", minAge: 4, maxAge: 6 },
  { code: "G1", labelKey: "classes.G1", minAge: 7, maxAge: 7 },
  { code: "G2", labelKey: "classes.G2", minAge: 8, maxAge: 8 },
  { code: "G3", labelKey: "classes.G3", minAge: 9, maxAge: 9 },
  { code: "G4", labelKey: "classes.G4", minAge: 10, maxAge: 10 },
  { code: "G5", labelKey: "classes.G5", minAge: 11, maxAge: null },
] as const;

export function classForAge(age: number): ClassDefinition | null {
  return CLASSES.find((c) => age >= c.minAge && (c.maxAge === null || age <= c.maxAge)) ?? null;
}

/** "4–6", "7" or "11+", for the `classes.age` message. */
export function classAgeRange({ minAge, maxAge }: ClassDefinition): string {
  if (maxAge === null) return `${minAge}+`;
  return minAge === maxAge ? `${minAge}` : `${minAge}–${maxAge}`;
}

export function isClassCode(value: string): value is ClassCode {
  return (CLASS_CODES as readonly string[]).includes(value);
}
