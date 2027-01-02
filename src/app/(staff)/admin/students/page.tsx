import { screenMetadata } from "@/components/layout/screen-placeholder";
import { StudentList } from "@/features/students";
import { requireScreenAccess } from "@/lib/auth/session";
import { academicYearForDate, todayInEthiopia } from "@/lib/date";

export const generateMetadata = screenMetadata("admin.students");

export default async function Page() {
  await requireScreenAccess("admin.students");
  return <StudentList currentYear={academicYearForDate(todayInEthiopia())} />;
}
