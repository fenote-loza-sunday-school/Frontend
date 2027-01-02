"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { Alert } from "@/components/feedback/alert";
import {
  Badge,
  Card,
  EmptyState,
  ErrorState,
  Icon,
  Skeleton,
  buttonClasses,
} from "@/components/ui";
import { CLASSES, classAgeRange } from "@/config/classes";
import { href } from "@/config/routes";
import { type Student, useStudent, useStudents } from "@/features/students";

/** More than any family needs, so the page has no pagination. */
const MAX_CHILDREN = 50;

/** The signed-in student's own card, or a card for each of the parent's children. */
export function StudentCards({ studentId, year }: { studentId: string | null; year: number }) {
  const t = useTranslations();
  const isParent = studentId === null;
  const children = useStudents({ page: 1, pageSize: MAX_CHILDREN }, { enabled: isParent });
  const self = useStudent(studentId);
  const query = isParent ? children : self;
  const students = isParent ? children.data?.items : self.data && [self.data];

  if (!students) {
    return query.isError ? (
      <ErrorState error={query.error} onRetry={() => void query.refetch()} />
    ) : (
      <LoadingCards count={isParent ? 2 : 1} />
    );
  }

  if (students.length === 0) {
    return (
      <EmptyState
        icon="students"
        title={t("familyHome.emptyTitle")}
        body={t("familyHome.emptyBody")}
        action={
          <Link href="/family/children/new" className={buttonClasses()}>
            {t("familyHome.emptyAction")}
          </Link>
        }
      />
    );
  }

  return (
    <section aria-labelledby="student-cards-title" className="space-y-4">
      <h2 id="student-cards-title" className="sr-only">
        {t(isParent ? "familyHome.childrenTitle" : "familyHome.studentTitle")}
      </h2>
      {/* Not after a failed refresh: the cards may then be out of date. */}
      {isParent && !query.isError ? <Alert tone="success">{t("familyHome.upToDate")}</Alert> : null}
      <ul className="grid gap-4 md:grid-cols-2">
        {students.map((student) => (
          <li key={student.id}>
            <StudentCard student={student} year={year} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function StudentCard({ student, year }: { student: Student; year: number }) {
  const t = useTranslations();
  const fullName = `${student.firstName} ${student.lastName}`.trim();
  const name =
    useLocale() === "en" ? fullName || student.amharicName : student.amharicName || fullName;
  const schoolClass = CLASSES.find((c) => c.code === student.currentClass);
  const params = { studentId: student.id };
  return (
    <Card as="article" className="flex h-full flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-serif text-xl font-bold break-words text-text">{name}</h3>
          <p className="text-xs text-text-muted">
            {student.enrollmentStatus === "active"
              ? t("familyHome.schoolYear", { year })
              : t(`familyHome.status.${student.enrollmentStatus}`)}
          </p>
        </div>
        {schoolClass ? (
          <Badge className="bg-surface-muted px-3 py-1 text-link">
            {schoolClass.code} ({t("classes.age", { range: classAgeRange(schoolClass) })})
          </Badge>
        ) : null}
      </div>
      <dl className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-md border border-border bg-surface-muted px-4 py-3">
        <dt className="text-xs text-text-muted">{t("familyHome.studentNumber")}</dt>
        <dd className="font-bold text-link">
          {student.studentNumber ?? t("familyHome.noStudentNumber")}
        </dd>
      </dl>
      <div className="mt-auto flex gap-3">
        <Link
          href={href("/students/[studentId]", params)}
          aria-label={`${t("familyHome.details")}: ${name}`}
          className={buttonClasses({ variant: "secondary", className: "flex-1" })}
        >
          <Icon name="eye" size={18} />
          {t("familyHome.details")}
        </Link>
        {/* The card shows the student ID, so there is none until the ID is assigned. */}
        {student.studentNumber ? (
          <Link
            href={href("/students/[studentId]/id-card", params)}
            aria-label={`${t("familyHome.idCard")}: ${name}`}
            className={buttonClasses({ className: "flex-1" })}
          >
            <Icon name="badge" size={18} />
            {t("familyHome.idCard")}
          </Link>
        ) : null}
      </div>
    </Card>
  );
}

function LoadingCards({ count }: { count: number }) {
  const t = useTranslations("states");
  return (
    <div role="status" className="grid gap-4 md:grid-cols-2">
      <span className="sr-only">{t("loading")}</span>
      {Array.from({ length: count }, (_, i) => (
        <Card key={i} className="space-y-4">
          <Skeleton className="h-7 w-1/2" />
          <Skeleton className="h-12" />
          <Skeleton className="h-11" />
        </Card>
      ))}
    </div>
  );
}
