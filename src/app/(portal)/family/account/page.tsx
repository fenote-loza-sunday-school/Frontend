import { screenMetadata } from "@/components/layout/screen-placeholder";
import { AccountSettings } from "@/features/settings";
import { requireScreenAccess } from "@/lib/auth/session";

export const generateMetadata = screenMetadata("family.account");

export default async function Page() {
  await requireScreenAccess("family.account");
  return <AccountSettings />;
}
