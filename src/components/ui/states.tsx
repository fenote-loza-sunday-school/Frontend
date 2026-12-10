"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/cn";
import { type AppError, toAppError } from "@/lib/api/errors";
import { Icon, type IconName } from "./icon";
import { Button } from "./button";

interface StateProps {
  title?: string;
  body?: string;
  icon?: IconName;
  action?: ReactNode;
  className?: string;
}

function StateFrame({
  icon,
  title,
  body,
  action,
  className,
  role,
}: StateProps & { role?: "alert" | "status" }) {
  return (
    <div
      role={role}
      className={cn(
        "flex flex-col items-center gap-3 rounded-lg border border-dashed border-border bg-surface p-8 text-center",
        className,
      )}
    >
      {icon ? (
        <span className="inline-flex size-12 items-center justify-center rounded-md bg-callout text-heading">
          <Icon name={icon} size={24} />
        </span>
      ) : null}
      {title ? <p className="text-lg font-bold text-heading">{title}</p> : null}
      {body ? <p className="max-w-prose text-sm text-text-muted">{body}</p> : null}
      {action}
    </div>
  );
}

/** "ባዶ" state (Figma 42:2 page states). */
export function EmptyState(props: StateProps) {
  const t = useTranslations("states");
  return (
    <StateFrame
      icon="inbox"
      title={t("emptyTitle")}
      body={t("emptyBody")}
      role="status"
      {...props}
    />
  );
}

/** "ስህተት" state: always localised, never raw server text. */
export function ErrorState({
  error,
  onRetry,
  ...props
}: StateProps & { error?: unknown; onRetry?: () => void }) {
  const t = useTranslations();
  const appError: AppError | null = error ? toAppError(error) : null;
  return (
    <StateFrame
      icon="alert"
      role="alert"
      title={t("states.errorTitle")}
      body={appError ? t(appError.messageKey as "errors.unknown") : t("states.errorBody")}
      action={
        <div className="flex flex-col items-center gap-2">
          {onRetry ? (
            <Button variant="secondary" onClick={onRetry}>
              {t("states.retry")}
            </Button>
          ) : null}
          {appError?.requestId ? (
            <p className="text-xs text-text-muted">
              {t("states.requestId", { id: appError.requestId })}
            </p>
          ) : null}
        </div>
      }
      {...props}
    />
  );
}
