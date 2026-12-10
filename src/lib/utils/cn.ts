import { clsx, type ClassValue } from "clsx";

/** Join class names. Tailwind conflicts are avoided by design (variants own their classes). */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
