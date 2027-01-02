import { screenMetadata } from "@/components/layout/screen-placeholder";
import { FamilyHome } from "@/features/family/components/family-home";
import { requireScreenAccess } from "@/lib/auth/session";
import { academicYearForDate, seasonForDate, todayInEthiopia } from "@/lib/date";

export const generateMetadata = screenMetadata("family.home");

export default async function Page() {
  const session = await requireScreenAccess("family.home");
  const today = todayInEthiopia();
  return (
    <FamilyHome
      name={`${session.firstName} ${session.lastName}`.trim()}
      year={academicYearForDate(today)}
      season={seasonForDate(today)}
      // A parent who also has a student login still needs to see every child.
      studentId={session.roles.includes("parent") ? null : session.studentId}
    />
  );
}
