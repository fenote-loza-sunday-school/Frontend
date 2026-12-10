"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";
import { QueryErrorResetBoundary } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { reportError } from "@/lib/observability/error-reporter";

/**
 * Wrap ONE part of a page (a widget, a table, a chart) so a crash there doesn't take down the
 * whole page. Route-level crashes are handled by the error.tsx files.
 *
 *   <SectionErrorBoundary><AttendanceChart /></SectionErrorBoundary>
 *
 * "Try again" also resets failed TanStack queries inside it (for useSuspenseQuery / throwOnError).
 */
export function SectionErrorBoundary({
  children,
  fallback,
}: {
  children: ReactNode;
  fallback?: ReactNode;
}) {
  return (
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <Boundary onReset={reset} fallback={fallback}>
          {children}
        </Boundary>
      )}
    </QueryErrorResetBoundary>
  );
}

interface BoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onReset: () => void;
}

class Boundary extends Component<BoundaryProps, { failed: boolean }> {
  override state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  override componentDidCatch(error: Error, info: ErrorInfo) {
    reportError(error, { componentStack: info.componentStack, boundary: "section" });
  }

  private retry = () => {
    this.props.onReset();
    this.setState({ failed: false });
  };

  override render() {
    if (!this.state.failed) return this.props.children;
    return this.props.fallback ?? <SectionErrorFallback onRetry={this.retry} />;
  }
}

function SectionErrorFallback({ onRetry }: { onRetry: () => void }) {
  const t = useTranslations("states");
  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-3 rounded-md border border-danger bg-danger-bg p-4 text-danger"
    >
      <p className="flex items-center gap-2 font-semibold">
        <Icon name="alert" size={18} /> {t("sectionErrorTitle")}
      </p>
      <p className="text-sm">{t("sectionErrorBody")}</p>
      <Button size="sm" variant="secondary" onClick={onRetry}>
        <Icon name="refresh" size={16} /> {t("retry")}
      </Button>
    </div>
  );
}
