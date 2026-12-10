import { ScreenPlaceholder, screenMetadata } from "@/components/layout/screen-placeholder";
import { requireScreenAccess } from "@/lib/auth/session";

// Placeholder — replace with the feature page when this screen is built (see README → "Add a feature").
export const generateMetadata = screenMetadata("staffMobile.attendance");

export default async function Page() {
  await requireScreenAccess("staffMobile.attendance");
  return <ScreenPlaceholder id="staffMobile.attendance" />;
}
