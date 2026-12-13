"use client";

import type { Route } from "next";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { SectionErrorBoundary } from "@/components/feedback/section-error-boundary";
import { Card, EmptyState, ErrorState, Icon, type IconName, Skeleton } from "@/components/ui";
import { cn } from "@/lib/utils/cn";
import { useAdminSummary } from "../queries";
import type { AdminSummary } from "../schemas";

/**
 * Admin dashboard (Figma 42:2). Reference for the 5 states every screen supports:
 * loading (skeletons) · error (ErrorState + retry) · empty (EmptyState) · success · default.
 */
export function AdminDashboard() {
  const t = useTranslations("dashboard");
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="font-serif text-3xl font-bold text-heading">{t("title")}</h1>
        <p className="text-sm text-text-muted">{t("subtitle")}</p>
      </header>
      <SectionErrorBoundary>
        <SummaryCards />
      </SectionErrorBoundary>
      <QuickLinks />
    </div>
  );
}

function SummaryCards() {
  const t = useTranslations("dashboard");
  const summary = useAdminSummary();

  if (summary.isPending) {
    return (
      <div aria-busy className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-28 rounded-md" />
        ))}
      </div>
    );
  }
  if (summary.isError)
    return <ErrorState error={summary.error} onRetry={() => void summary.refetch()} />;
  if (isEmpty(summary.data)) return <EmptyState title={t("empty")} icon="chart" />;

  const { students, attendance, pendingRegistrations, upcomingEvents } = summary.data;
  const rate =
    attendance && attendance.total > 0
      ? Math.round((attendance.present / attendance.total) * 100)
      : null;
  return (
    <section aria-label={t("statsLabel")}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat
          label={t("totalStudents")}
          value={students.total}
          note={t("totalStudentsNote", { count: students.newThisWeek })}
          tone="brand"
        />
        <Stat
          label={t("attendanceRate")}
          value={rate === null ? "—" : `${rate}%`}
          note={
            attendance
              ? t("attendanceNote", { present: attendance.present, total: attendance.total })
              : undefined
          }
          tone="success"
        />
        <Stat
          label={t("pendingRegistrations")}
          value={pendingRegistrations}
          note={t("pendingNote")}
          tone={pendingRegistrations > 0 ? "alert" : "plain"}
        />
        <Stat
          label={t("upcomingEvents")}
          value={upcomingEvents}
          note={t("eventsNote")}
          tone="gold"
        />
      </ul>
    </section>
  );
}

function isEmpty(data: AdminSummary) {
  return (
    data.students.total === 0 &&
    data.attendance === null &&
    data.pendingRegistrations === 0 &&
    data.upcomingEvents === 0
  );
}

const VALUE_TONE = {
  brand: "text-heading",
  success: "text-success",
  gold: "text-eyebrow",
  plain: "text-text",
  alert: "text-text",
} as const;

function Stat({
  label,
  value,
  note,
  tone,
}: {
  label: string;
  value: number | string;
  note?: string;
  tone: keyof typeof VALUE_TONE;
}) {
  return (
    <li>
      <Card className="flex h-full flex-col gap-1">
        <p className="text-xs font-semibold text-text-muted">{label}</p>
        <p className={cn("text-3xl font-bold", VALUE_TONE[tone])}>{value}</p>
        {note ? (
          <p
            className={cn(
              "text-xs",
              tone === "alert" ? "font-bold text-danger" : "text-text-muted",
            )}
          >
            {note}
          </p>
        ) : null}
      </Card>
    </li>
  );
}

const LINKS: ReadonlyArray<{
  key: "Students" | "Attendance" | "Finance" | "Events" | "Messages" | "Reports";
  href: Route;
  icon: IconName;
}> = [
  { key: "Students", href: "/admin/students", icon: "students" },
  { key: "Attendance", href: "/admin/attendance", icon: "attendance" },
  { key: "Finance", href: "/admin/finance", icon: "wallet" },
  { key: "Events", href: "/admin/schedules", icon: "event" },
  { key: "Messages", href: "/admin/messages", icon: "mail" },
  { key: "Reports", href: "/admin/reports", icon: "chart" },
];

function QuickLinks() {
  const t = useTranslations("dashboard");
  return (
    <section aria-labelledby="quick-links" className="space-y-3">
      <h2 id="quick-links" className="font-serif text-lg font-bold text-heading">
        {t("quickLinks")}
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {LINKS.map(({ key, href, icon }) => (
          <li key={key}>
            <Link
              href={href}
              className="flex items-center gap-3 rounded-md border border-border bg-surface p-4 no-underline transition-colors transition-standard hover:bg-nav-hover focus-visible:outline-2"
            >
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-sm bg-action/10 text-heading">
                <Icon name={icon} size={20} />
              </span>
              <span>
                <span className="block text-sm font-bold text-text">{t(`link${key}`)}</span>
                <span className="block text-xs text-text-muted">{t(`link${key}Sub`)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
