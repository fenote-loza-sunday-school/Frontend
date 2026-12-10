import { ScreenPlaceholder, screenMetadata } from "@/components/layout/screen-placeholder";
import { requireScreenAccess } from "@/lib/auth/session";

// Placeholder — replace with the feature page when this screen is built (see README → "Add a feature").
export const generateMetadata = screenMetadata("superAdmin.activityLog");

export default async function Page() {
  await requireScreenAccess("superAdmin.activityLog");
  return <ScreenPlaceholder id="superAdmin.activityLog" />;
}
