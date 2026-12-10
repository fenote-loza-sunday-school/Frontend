import { Noto_Sans_Ethiopic, Noto_Serif_Ethiopic } from "next/font/google";

/**
 * Self-hosted at build time by next/font (no runtime Google requests).
 * Noto Sans/Serif Ethiopic include matching Latin glyphs, so one family covers am + en.
 */
export const notoSansEthiopic = Noto_Sans_Ethiopic({
  subsets: ["ethiopic", "latin"],
  variable: "--font-noto-sans-ethiopic",
  display: "swap",
});

export const notoSerifEthiopic = Noto_Serif_Ethiopic({
  subsets: ["ethiopic", "latin"],
  weight: ["600", "700"],
  variable: "--font-noto-serif-ethiopic",
  display: "swap",
});
