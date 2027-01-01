import { screenMetadata } from "@/components/layout/screen-placeholder";
import { AddChild } from "@/features/family/components/add-child";
import { requireScreenAccess } from "@/lib/auth/session";

export const generateMetadata = screenMetadata("family.addChild");

export default async function Page() {
  const session = await requireScreenAccess("family.addChild");
  return <AddChild parentName={`${session.firstName} ${session.lastName}`.trim()} />;
}
