import { screenMetadata } from "@/components/layout/screen-placeholder";
import { StudentProfile } from "@/features/students";
import { requireScreenAccess } from "@/lib/auth/session";
import { academicYearForDate, seasonForDate, todayInEthiopia } from "@/lib/date";

export const generateMetadata = screenMetadata("family.student");

export default async function Page({ params }: { params: Promise<{ studentId: string }> }) {
  const session = await requireScreenAccess("family.student");
  const { studentId } = await params;
  const today = todayInEthiopia();
  return (
    <StudentProfile
      studentId={decodeURIComponent(studentId)}
      year={academicYearForDate(today)}
      season={seasonForDate(today)}
      isOwnPage={!session.roles.includes("parent")}
    />
  );
}
