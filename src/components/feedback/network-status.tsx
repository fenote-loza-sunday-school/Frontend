"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { Icon } from "@/components/ui/icon";

function subscribe(onChange: () => void) {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);
  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
}

/** Online/offline state of the browser. */
export function useOnline() {
  return useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => true,
  );
}

/** Fixed banner while offline; a short "back online" note after reconnecting. Mounted once in AppProviders. */
export function NetworkStatus() {
  const t = useTranslations("network");
  const online = useOnline();
  const wasOffline = useRef(false);
  const [showBack, setShowBack] = useState(false);

  useEffect(() => {
    if (!online) {
      wasOffline.current = true;
      return;
    }
    if (!wasOffline.current) return;
    wasOffline.current = false;
    const show = setTimeout(() => setShowBack(true), 0);
    const hide = setTimeout(() => setShowBack(false), 3000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [online]);

  if (online && !showBack) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-x-0 bottom-0 z-[var(--z-toast)] flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold ${
        online ? "bg-success-bg text-success" : "bg-warning-bg text-warning"
      }`}
    >
      <Icon name={online ? "checkCircle" : "offline"} size={18} />
      {online ? t("online") : t("offline")}
    </div>
  );
}
