import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/icon";
import { cn } from "@/lib/utils/cn";

type AlertTone = "info" | "success" | "warning" | "danger";

const TONES: Record<AlertTone, { box: string; icon: IconName }> = {
  info: { box: "border-info bg-info-bg text-info", icon: "info" },
  success: { box: "border-success bg-success-bg text-success", icon: "checkCircle" },
  warning: { box: "border-warning bg-warning-bg text-warning", icon: "alert" },
  danger: { box: "border-danger bg-danger-bg text-danger", icon: "alert" },
};

/** Inline message inside a page or form. danger/warning are announced immediately (role="alert"). */
export function Alert({
  tone = "info",
  title,
  children,
  className,
}: {
  tone?: AlertTone;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  const { box, icon } = TONES[tone];
  return (
    <div
      role={tone === "danger" || tone === "warning" ? "alert" : "status"}
      className={cn("flex gap-3 rounded-md border p-3 text-sm", box, className)}
    >
      <Icon name={icon} size={18} className="mt-0.5 shrink-0" />
      <div className="space-y-1">
        {title ? <p className="font-semibold">{title}</p> : null}
        <div>{children}</div>
      </div>
    </div>
  );
}
