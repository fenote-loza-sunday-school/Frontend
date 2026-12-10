"use client";

import { type ReactNode, useCallback, useState } from "react";
import dynamic from "next/dynamic";
import { mocksEnabled } from "@/config/env";

// ssr:false keeps msw/browser out of the server bundle.
const BrowserMocks = dynamic(() => import("@/tests/mocks/browser-start"), { ssr: false });
const MOCKS_ENABLED = mocksEnabled();

/** While the backend is not live: start the MSW worker before rendering anything that fetches. */
export function MockGate({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(!MOCKS_ENABLED);
  const onReady = useCallback(() => setReady(true), []);
  return ready ? children : <BrowserMocks onReady={onReady} />;
}
