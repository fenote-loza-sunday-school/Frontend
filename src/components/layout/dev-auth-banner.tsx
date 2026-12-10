import { getTranslations } from "next-intl/server";
import { devAuthBypassEnabled, devAuthRoles } from "@/config/dev-auth";

/** Always-visible reminder while the local-dev login bypass is on (renders nothing otherwise). */
export async function DevAuthBanner() {
  if (!devAuthBypassEnabled()) return null;
  const t = await getTranslations("dev");
  return (
    <div
      role="status"
      className="border-b border-warning bg-warning-bg px-4 py-1.5 text-center text-xs font-semibold text-warning"
    >
      {t("authBypass", { roles: devAuthRoles().join(", ") })}
    </div>
  );
}
