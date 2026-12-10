import { screenMetadata } from "@/components/layout/screen-placeholder";
import { AdminDashboard } from "@/features/dashboard";
import { requireScreenAccess } from "@/lib/auth/session";

export const generateMetadata = screenMetadata("admin.dashboard");

/** Admin dashboard — Figma 42:2. The staff shell (sidebar, header) comes from the (staff) layout. */
export default async function AdminDashboardPage() {
  await requireScreenAccess("admin.dashboard");
  return <AdminDashboard />;
}
