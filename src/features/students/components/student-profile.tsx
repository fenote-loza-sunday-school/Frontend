"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  Avatar,
  Badge,
  Card,
  EmptyState,
  ErrorState,
  Icon,
  type IconName,
  Skeleton,
} from "@/components/ui";
import { CLASSES, classAgeRange } from "@/config/classes";
import {
  SEASON_LABEL_KEYS,
  type Season,
  formatIsoAsEthiopian,
  getAge,
  todayInEthiopia,
} from "@/lib/date";
import { useStudentAnnouncements } from "../announcements";
import { useStudent } from "../queries";
import type { Student } from "../types";

export interface StudentProfileProps {
  studentId: string;
  /** Ethiopian academic year */
  year: number;
  season: Season;
  /** The student is looking at their own page (Figma); otherwise a parent is. */
  isOwnPage: boolean;
}

/** /students/[studentId] (Figma 12:2587). The backend decides which students this user may open. */
export function StudentProfile({ studentId, isOwnPage, ...period }: StudentProfileProps) {
  const t = useTranslations("studentPage");
  const { data: student, error, refetch } = useStudent(studentId);
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {isOwnPage ? null : (
        <Link
          href="/family"
          className="inline-flex min-touch items-center gap-2 font-semibold text-link underline-offset-4 hover:underline"
        >
          <Icon name="chevronLeft" size={20} />
          {t("back")}
        </Link>
      )}
      {student ? (
        <>
          <Details student={student} isOwnPage={isOwnPage} {...period} />
          <Announcements studentId={studentId} />
        </>
      ) : error ? (
        <ErrorState error={error} onRetry={() => void refetch()} />
      ) : (
        <LoadingProfile />
      )}
    </div>
  );
}

function Details({
  student,
  year,
  season,
  isOwnPage,
}: { student: Student } & Omit<StudentProfileProps, "studentId">) {
  const t = useTranslations();
  const locale = useLocale() === "en" ? "en" : "am";
  const latinName = `${student.firstName} ${student.lastName}`.trim();
  const name =
    locale === "en" ? latinName || student.amharicName : student.amharicName || latinName;
  const missing = t("studentPage.missing");
  const schoolClass = CLASSES.find((c) => c.code === student.currentClass);
  const classText =
    schoolClass &&
    `${schoolClass.code} (${t("classes.age", { range: classAgeRange(schoolClass) })})`;
  const period = t("studentPage.yearSeason", { year, season: t(SEASON_LABEL_KEYS[season]) });
  const age = t("studentPage.age", { age: getAge(student.dateOfBirth, todayInEthiopia()) });

  return (
    <>
      <Card padding="lg" className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 flex-wrap items-center gap-4">
          <Avatar name={name} src={student.photoUrl} size="lg" />
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h1 className="font-serif text-3xl font-bold break-words text-text">{name}</h1>
              {classText ? (
                <Badge className="bg-surface-muted px-3 py-1 text-link">{classText}</Badge>
              ) : null}
            </div>
            <p className="text-sm text-text-muted">
              {t("studentPage.studentNumber")}:{" "}
              <span className="font-bold text-link">
                {student.studentNumber ?? t("studentPage.noStudentNumber")}
              </span>
            </p>
          </div>
        </div>
        <p className="inline-flex items-center gap-2 rounded-md border border-border bg-surface-muted px-3 py-1.5 text-xs font-semibold text-text-muted">
          <Icon name="calendar" size={16} className="shrink-0 text-link" />
          {period}
        </p>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Panel
          id="student-class"
          icon="class"
          title={t(isOwnPage ? "studentPage.myClass" : "studentPage.class")}
          aside={schoolClass ? <Badge tone="brand">{schoolClass.code}</Badge> : null}
        >
          <Rows
            rows={[
              [t("studentPage.class"), classText ?? missing],
              [t("studentPage.teacher"), student.teacherName || missing],
              [t("studentPage.yearAndSeason"), period],
              [t("studentPage.classTime"), student.classTime || missing],
            ]}
          />
        </Panel>
        <Panel id="student-personal" icon="person" title={t("studentPage.personal")}>
          <Rows
            rows={[
              [t("studentPage.fullName"), name],
              [
                t("studentPage.dateOfBirth"),
                formatIsoAsEthiopian(student.dateOfBirth, { locale, weekday: false }),
              ],
              [
                t("studentPage.ageAndGender"),
                student.gender ? `${age} • ${t(`register.${student.gender}`)}` : age,
              ],
              [t("studentPage.guardian"), student.guardianName || missing],
            ]}
          />
          {isOwnPage ? (
            <p className="flex gap-3 rounded-md border border-border bg-surface-muted p-3 text-xs text-text-muted">
              <Icon name="info" size={18} className="shrink-0 text-link" />
              {t("studentPage.correctionNote")}
            </p>
          ) : null}
        </Panel>
      </div>
    </>
  );
}

function Announcements({ studentId }: { studentId: string }) {
  const t = useTranslations("studentPage");
  const tStates = useTranslations("states");
  const locale = useLocale() === "en" ? "en" : "am";
  const { data, error, refetch } = useStudentAnnouncements(studentId);
  return (
    <Panel id="student-announcements" icon="announcement" title={t("announcements")}>
      {data ? (
        data.length > 0 ? (
          <ul className="grid gap-4 md:grid-cols-2">
            {data.map((item) => (
              <li
                key={item.id}
                className="space-y-1 rounded-md border border-border bg-surface-muted p-4"
              >
                <p className="text-xs font-semibold text-link">
                  {formatIsoAsEthiopian(item.date, { locale, weekday: false })}
                </p>
                <h3 className="font-serif font-bold break-words text-text">{item.title}</h3>
                <p className="text-sm break-words whitespace-pre-line text-text-muted">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title={t("noAnnouncements")} body={t("noAnnouncementsBody")} />
        )
      ) : error ? (
        <ErrorState error={error} onRetry={() => void refetch()} />
      ) : (
        <div role="status" className="grid gap-4 md:grid-cols-2">
          <span className="sr-only">{tStates("loading")}</span>
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
        </div>
      )}
    </Panel>
  );
}

function Panel({
  id,
  icon,
  title,
  aside,
  children,
}: {
  id: string;
  icon: IconName;
  title: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <Card as="section" padding="lg" aria-labelledby={id} className="space-y-4">
      <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
        <h2 id={id} className="flex items-center gap-2 font-serif text-xl font-bold text-text">
          <Icon name={icon} size={22} className="shrink-0 text-link" />
          {title}
        </h2>
        {aside}
      </div>
      {children}
    </Card>
  );
}

function Rows({ rows }: { rows: ReadonlyArray<readonly [label: string, value: string]> }) {
  return (
    <dl className="divide-y divide-border text-sm">
      {rows.map(([label, value]) => (
        <div key={label} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-3">
          <dt className="text-text-muted">{label}</dt>
          <dd className="min-w-0 font-semibold break-words text-text">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function LoadingProfile() {
  const t = useTranslations("states");
  return (
    <div role="status" className="space-y-6">
      <span className="sr-only">{t("loading")}</span>
      <Skeleton className="h-28" />
      <div className="grid gap-6 md:grid-cols-2">
        <Skeleton className="h-72" />
        <Skeleton className="h-72" />
      </div>
    </div>
  );
}
