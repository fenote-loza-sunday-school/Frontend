"use client";

import { type ReactNode, createContext, useCallback, useContext, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/cn";
import { Icon, type IconName } from "./icon";
import { IconButton } from "./icon-button";

export type ToastTone = "success" | "danger" | "info" | "warning";
export interface ToastInput {
  /** already-translated text */
  message: string;
  tone?: ToastTone;
  durationMs?: number;
}
interface ToastItem extends Required<ToastInput> {
  id: number;
}

const ToastContext = createContext<((toast: ToastInput) => void) | null>(null);

const TONES: Record<ToastTone, { classes: string; icon: IconName }> = {
  success: { classes: "border-success text-success", icon: "checkCircle" },
  danger: { classes: "border-danger text-danger", icon: "alert" },
  info: { classes: "border-info text-info", icon: "info" },
  warning: { classes: "border-warning text-warning", icon: "alert" },
};

let nextId = 1;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const t = useTranslations("ui");
  const dismiss = useCallback(
    (id: number) => setToasts((all) => all.filter((x) => x.id !== id)),
    [],
  );
  const push = useCallback(
    ({ message, tone = "info", durationMs = 5000 }: ToastInput) => {
      const id = nextId++;
      setToasts((all) => [...all.slice(-3), { id, message, tone, durationMs }]);
      if (durationMs > 0) setTimeout(() => dismiss(id), durationMs);
    },
    [dismiss],
  );
  const value = useMemo(() => push, [push]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <section
        aria-label={t("notifications")}
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-[calc(var(--layout-bottom-nav)+1rem)] z-[var(--z-toast)] flex flex-col items-center gap-2 px-4 md:bottom-6"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role={toast.tone === "danger" ? "alert" : "status"}
            className={cn(
              "pointer-events-auto flex w-full max-w-md items-center gap-3 rounded-md border-s-4 bg-surface p-3 shadow-md",
              TONES[toast.tone].classes,
            )}
          >
            <Icon name={TONES[toast.tone].icon} />
            <p className="flex-1 text-sm text-text">{toast.message}</p>
            <IconButton
              icon="close"
              label={t("dismiss")}
              variant="ghost"
              onClick={() => dismiss(toast.id)}
            />
          </div>
        ))}
      </section>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}
