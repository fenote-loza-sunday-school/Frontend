import Link from "next/link";
import { useTranslations } from "next-intl";
import { Card, Icon, buttonClasses } from "@/components/ui";
import { SEASON_LABEL_KEYS, type Season } from "@/lib/date";
import { StudentCards } from "./student-cards";

export interface FamilyHomeProps {
  name: string;
  /** Ethiopian academic year */
  year: number;
  season: Season;
  /** Set for a student's own login: shows only their card. null = a parent, who sees every child. */
  studentId: string | null;
}

/**
 * /family (Figma 12:2352): where parents and students land after signing in. The frame draws the
 * parent's view only; a student sees their own card and cannot add children.
 */
export function FamilyHome({ name, year, season, studentId }: FamilyHomeProps) {
  const t = useTranslations();
  const isParent = studentId === null;
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Card padding="lg" className="flex flex-wrap items-center justify-between gap-4">
        <header className="min-w-0 space-y-2">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-muted px-3 py-1 text-xs font-bold text-link">
            <Icon name="calendar" size={16} className="shrink-0" />
            {t("familyHome.season", {
              year,
              season: t(SEASON_LABEL_KEYS[season]),
              months: t(`familyHome.months.${season}`),
            })}
          </p>
          <h1 className="font-serif text-3xl font-bold break-words text-text">
            {t("familyHome.greeting", { name })}
          </h1>
          <p className="text-sm text-text-muted">
            {t(isParent ? "familyHome.parentSubtitle" : "familyHome.studentSubtitle")}
          </p>
        </header>
        {isParent ? (
          <Link
            href="/family/children/new"
            className={buttonClasses({ className: "w-full md:w-auto" })}
          >
            <Icon name="personAdd" size={20} />
            {t("familyHome.addChild")}
          </Link>
        ) : null}
      </Card>
      <StudentCards studentId={studentId} year={year} />
    </div>
  );
}
