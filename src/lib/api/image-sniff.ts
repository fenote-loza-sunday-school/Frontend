import type { PhotoMimeType } from "@/config/constants";

/** Detects the real image type from magic bytes (ported from v1 register route). */
export function sniffImageType(bytes: Uint8Array): PhotoMimeType | null {
  if (
    bytes.length >= 8 &&
    [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((b, i) => bytes[i] === b)
  ) {
    return "image/png";
  }
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff)
    return "image/jpeg";
  if (
    bytes.length >= 12 &&
    String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...bytes.slice(8, 12)) === "WEBP"
  ) {
    return "image/webp";
  }
  return null;
}

export function extensionFor(type: PhotoMimeType) {
  return type === "image/jpeg" ? "jpg" : type === "image/png" ? "png" : "webp";
}
