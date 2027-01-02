"use client";

import Link from "next/link";
import { type ChangeEvent, useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  Badge,
  Button,
  Card,
  type Column,
  EmptyState,
  ErrorState,
  FormField,
  Icon,
  Input,
  Pagination,
  Select,
  Skeleton,
  Table,
  buttonClasses,
} from "@/components/ui";
import { CLASSES, type ClassCode, classAgeRange, isClassCode } from "@/config/classes";
import { getAge, todayInEthiopia } from "@/lib/date";
import { cn } from "@/lib/utils/cn";
import { studentName } from "../name";
import { useStudents } from "../queries";
import type { Student } from "../types";

const PAGE_SIZE = 25;
const SEARCH_DELAY_MS = 300;
/** The current school year and the ones before it. */
const YEARS_SHOWN = 5;

interface Filters {
  search: string;
  classCode: ClassCode | undefined;
  year: number;
  page: number;
}

/** /admin/students (Figma 42:217): every student, with search and class and school year filters. */
export function StudentList({ currentYear }: { currentYear: number }) {
  const t = useTranslations("studentList");
  const tStates = useTranslations("states");
  const [searchText, setSearchText] = useState("");
  const [filters, setFilters] = useState<Filters>({
    search: "",
    classCode: undefined,
    year: currentYear,
    page: 1,
  });
  const { data, error, refetch, isPlaceholderData } = useStudents({
    ...filters,
    pageSize: PAGE_SIZE,
  });

  // Search once the user stops typing, not on every key.
  useEffect(() => {
    const search = searchText.trim();
    const timer = setTimeout(
      () => setFilters((f) => (f.search === search ? f : { ...f, search, page: 1 })),
      SEARCH_DELAY_MS,
    );
    return () => clearTimeout(timer);
  }, [searchText]);

  const clear = () => {
    setSearchText("");
    setFilters((f) => ({ ...f, search: "", classCode: undefined, page: 1 }));
  };

  const loading = !data && !error;
  let status = "";
  if (loading || isPlaceholderData) status = tStates("loading");
  else if (data && data.total > 0) status = t("results", { count: data.total });

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="font-serif text-3xl font-bold text-heading">{t("title")}</h1>
        <p className="text-sm text-text-muted">{t("subtitle", { year: filters.year })}</p>
      </header>

      <Card
        role="search"
        aria-label={t("filters")}
        className="xl:grid-cols-[2fr_1fr_1fr] grid gap-4 sm:grid-cols-2"
      >
        <FormField label={t("search")} className="xl:col-span-1 sm:col-span-2">
          <SearchInput
            value={searchText}
            placeholder={t("searchPlaceholder")}
            onChange={(event) => setSearchText(event.target.value)}
          />
        </FormField>
        <FormField label={t("classFilter")}>
          <Select
            value={filters.classCode ?? ""}
            onChange={({ target: { value } }) =>
              setFilters((f) => ({
                ...f,
                classCode: isClassCode(value) ? value : undefined,
                page: 1,
              }))
            }
            options={[
              { value: "", label: t("allClasses") },
              ...CLASSES.map((c) => ({ value: c.code, label: `${c.code} (${classAgeRange(c)})` })),
            ]}
          />
        </FormField>
        <FormField label={t("yearFilter")}>
          <Select
            value={filters.year}
            onChange={({ target: { value } }) =>
              setFilters((f) => ({ ...f, year: Number(value), page: 1 }))
            }
            options={Array.from({ length: YEARS_SHOWN }, (_, i) => ({
              value: String(currentYear - i),
              label: t("year", { year: currentYear - i }),
            }))}
          />
        </FormField>
      </Card>

      <p role="status" className="sr-only">
        {status}
      </p>
      {data && data.items.length === 0 ? (
        filters.search || filters.classCode ? (
          <EmptyState
            icon="search"
            title={t("noMatchTitle")}
            body={t("noMatchBody")}
            action={
              <Button variant="secondary" onClick={clear}>
                {t("clear")}
              </Button>
            }
          />
        ) : (
          <EmptyState
            icon="students"
            title={t("emptyTitle", { year: filters.year })}
            body={t("emptyBody")}
          />
        )
      ) : error && !data ? (
        <ErrorState error={error} onRetry={() => void refetch()} />
      ) : (
        <Results students={data?.items ?? []} loading={loading} updating={isPlaceholderData} />
      )}
      {data && (data.total > PAGE_SIZE || filters.page > 1) ? (
        <Pagination
          page={filters.page}
          pageSize={PAGE_SIZE}
          total={data.total}
          onPageChange={(page) => setFilters((f) => ({ ...f, page }))}
        />
      ) : null}
    </div>
  );
}

/** FormField passes the id, which must go to the input and not to the wrapper. */
function SearchInput({
  id,
  ...props
}: {
  id?: string;
  value: string;
  placeholder: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="relative">
      <Icon
        name="search"
        size={20}
        className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-text-muted"
      />
      <Input id={id} type="search" autoComplete="off" className="ps-10" {...props} />
    </div>
  );
}

/** A table on wide screens and cards on small ones, where six columns do not fit. */
function Results({
  students,
  loading,
  updating,
}: {
  students: Student[];
  loading: boolean;
  updating: boolean;
}) {
  const t = useTranslations();
  const locale = useLocale();
  const today = todayInEthiopia();

  const name = (s: Student) => studentName(s, locale);
  const number = (s: Student) => (
    <span className="font-semibold whitespace-nowrap text-link">
      {s.studentNumber ?? t("studentPage.noStudentNumber")}
    </span>
  );
  const classBadge = (s: Student) => {
    const schoolClass = CLASSES.find((c) => c.code === s.currentClass);
    return schoolClass ? (
      <Badge className="bg-surface-muted px-3 py-1">
        {schoolClass.code} ({classAgeRange(schoolClass)})
      </Badge>
    ) : (
      t("studentPage.missing")
    );
  };
  const age = (s: Student) => t("studentPage.age", { age: getAge(s.dateOfBirth, today) });
  const guardian = (s: Student) => s.guardianName || t("studentPage.missing");
  const open = (s: Student, className?: string) => (
    // The admin's page for one student is issue #18 (Figma 12:3126); it reads ?student.
    <Link
      href={`/admin/students/list?student=${encodeURIComponent(s.id)}`}
      aria-label={`${t("studentList.open")}: ${name(s)}`}
      className={buttonClasses({ variant: "secondary", className })}
    >
      {t("studentList.open")}
      <Icon name="chevronRight" size={16} />
    </Link>
  );

  const columns: Column<Student>[] = [
    {
      key: "name",
      header: t("studentList.name"),
      cell: (s) => <span className="font-bold text-text">{name(s)}</span>,
    },
    { key: "studentNumber", header: t("studentList.studentNumber"), cell: number },
    { key: "class", header: t("studentList.class"), cell: classBadge },
    { key: "age", header: t("studentList.age"), cell: age, className: "whitespace-nowrap" },
    {
      key: "guardian",
      header: t("studentList.guardian"),
      cell: (s) => <span className="text-text-muted">{guardian(s)}</span>,
    },
    { key: "open", header: t("studentList.open"), cell: (s) => open(s), align: "end" },
  ];

  return (
    <div
      aria-busy={loading || updating}
      className={cn("transition-opacity transition-standard", updating && "opacity-60")}
    >
      <Table
        className="hidden lg:block"
        caption={t("studentList.title")}
        columns={columns}
        rows={students}
        rowKey={(s) => s.id}
        loading={loading}
      />
      <ul className="space-y-3 lg:hidden">
        {loading
          ? Array.from({ length: 3 }, (_, i) => (
              <li key={i}>
                <Skeleton className="h-52" />
              </li>
            ))
          : students.map((s) => (
              <li key={s.id}>
                <Card as="article" className="space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h2 className="min-w-0 font-bold break-words text-text">{name(s)}</h2>
                    {s.currentClass ? classBadge(s) : null}
                  </div>
                  <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                    <dt className="text-text-muted">{t("studentList.studentNumber")}</dt>
                    <dd>{number(s)}</dd>
                    <dt className="text-text-muted">{t("studentList.age")}</dt>
                    <dd>{age(s)}</dd>
                    <dt className="text-text-muted">{t("studentList.guardian")}</dt>
                    <dd className="min-w-0 break-words">{guardian(s)}</dd>
                  </dl>
                  {open(s, "w-full")}
                </Card>
              </li>
            ))}
      </ul>
    </div>
  );
}
