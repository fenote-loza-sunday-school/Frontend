import { getTranslations } from "next-intl/server";
import { screenMetadata } from "@/components/layout/screen-placeholder";
import { ChildRegistrationForm } from "@/features/family/components/child-registration-form";
import { FamilyAccountForm } from "@/features/family/components/family-account-form";
import { findGroup } from "@/config/groups";
import { GroupRegistration } from "@/features/public-site";
import { getSession } from "@/lib/auth/session";

export const generateMetadata = screenMetadata("auth.register");

/**
 * Children (default): signed-in parent → child form; anyone else → create a family account first
 * (then this page re-renders). Other groups arrive with ?group=…&program=….
 */
export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const single = (value: string | string[] | undefined) =>
    typeof value === "string" ? value : null;
  const group = findGroup(single(params.group));
  if (group && group.key !== "kids") {
    return <GroupRegistration group={group} programId={single(params.program)} />;
  }

  const [session, t] = await Promise.all([getSession(), getTranslations("register")]);
  const isParent = session?.roles.includes("parent") ?? false;
  return (
    <div className="space-y-6">
      <header className="space-y-1 text-center">
        <h1 className="font-serif text-3xl font-bold text-heading">{t("title")}</h1>
        <p className="text-text-muted">{t("subtitle")}</p>
        {isParent && session ? (
          <p className="text-sm text-text-muted">
            {t("signedInAs", { name: `${session.firstName} ${session.lastName}` })}
          </p>
        ) : null}
      </header>
      {isParent && session ? (
        <ChildRegistrationForm parentName={`${session.firstName} ${session.lastName}`.trim()} />
      ) : (
        <FamilyAccountForm />
      )}
    </div>
  );
}
