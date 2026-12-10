import { ScreenPlaceholder, screenMetadata } from "@/components/layout/screen-placeholder";
import { requireScreenAccess } from "@/lib/auth/session";

// Placeholder — replace with the feature page when this screen is built (see README → "Add a feature").
export const generateMetadata = screenMetadata("admin.staffAssignment");

export default async function Page() {
  await requireScreenAccess("admin.staffAssignment");
  return <ScreenPlaceholder id="admin.staffAssignment" />;
}
