/** Ethiopian-first phone normalisation (ported from v1 apps/family-portal/src/lib/phone.ts). */
export function normalizePhoneNumber(value: string) {
  const trimmed = value.trim();
  const digits = trimmed.replace(/\D/g, "");
  if (trimmed.startsWith("+")) return `+${digits}`;
  if (digits.startsWith("00")) return `+${digits.slice(2)}`;
  if (digits.startsWith("251")) return `+${digits}`;
  if (digits.startsWith("0")) return `+251${digits.slice(1)}`;
  if (/^[97]\d{8}$/.test(digits)) return `+251${digits}`;
  return `+${digits}`;
}

/** E.164 check on an already-normalised number. */
export function isValidPhoneNumber(value: string) {
  return /^\+[1-9]\d{7,14}$/.test(value);
}
