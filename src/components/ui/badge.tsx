import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export type BadgeTone =
  "brand" | "neutral" | "highlight" | "success" | "warning" | "danger" | "info";

const TONES: Record<BadgeTone, string> = {
  brand: "bg-brand text-on-brand",
  neutral: "bg-surface border border-border text-eyebrow",
  highlight: "bg-highlight text-on-highlight",
  success: "bg-success-bg text-success",
  warning: "bg-warning-bg text-warning",
  danger: "bg-danger-bg text-danger",
  info: "bg-info-bg text-info",
};

export function Badge({
  tone = "neutral",
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold whitespace-nowrap",
        TONES[tone],
        className,
      )}
      {...props}
    />
  );
}
