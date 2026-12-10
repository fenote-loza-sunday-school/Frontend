"use client";

import { useEffect } from "react";
import { worker } from "./browser";

// Module-level so React strict mode's double effect run (and remounts) reuse one start.
let started: Promise<unknown> | undefined;

/**
 * Starts the MSW service worker, then tells Providers to render the app.
 * Loaded via next/dynamic({ ssr: false }) so "msw/browser" never enters the server bundle.
 */
export default function BrowserMocks({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    started ??= worker.start({ onUnhandledFrame: "bypass" });
    void started.then(onReady);
  }, [onReady]);
  return null;
}
