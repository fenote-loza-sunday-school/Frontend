import { getTranslations } from "next-intl/server";
import { screenMetadata } from "@/components/layout/screen-placeholder";
import { ChildRegistrationForm } from "@/features/family/components/child-registration-form";
import { FamilyAccountForm } from "@/features/family/components/family-account-form";
import { getSession } from "@/lib/auth/session";

export const generateMetadata = screenMetadata("auth.register");

/** Signed-in parent → child form. Anyone else → create a family account first (then this page re-renders). */
export default async function RegisterPage() {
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
