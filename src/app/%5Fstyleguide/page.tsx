import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { publicEnv } from "@/config/env";
import { Styleguide } from "./styleguide";

// Served at /_styleguide ("%5F" escapes the underscore; a plain "_folder" is private in the App Router).
// Dev-only: 404 in production unless NEXT_PUBLIC_ENABLE_STYLEGUIDE=true (e.g. on staging).
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};

export default function StyleguidePage() {
  const enabled =
    process.env.NODE_ENV !== "production" || publicEnv().NEXT_PUBLIC_ENABLE_STYLEGUIDE;
  if (!enabled) notFound();
  return <Styleguide />;
}
