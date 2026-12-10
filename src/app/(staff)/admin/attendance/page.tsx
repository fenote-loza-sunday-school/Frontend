import { ScreenPlaceholder, screenMetadata } from "@/components/layout/screen-placeholder";
import { requireScreenAccess } from "@/lib/auth/session";

// Placeholder — replace with the feature page when this screen is built (see README → "Add a feature").
export const generateMetadata = screenMetadata("admin.attendance");

export default async function Page() {
  await requireScreenAccess("admin.attendance");
  return <ScreenPlaceholder id="admin.attendance" />;
}
