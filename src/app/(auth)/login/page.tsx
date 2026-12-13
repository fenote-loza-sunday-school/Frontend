import { getTranslations } from "next-intl/server";
import { Card } from "@/components/ui/card";
import { screenMetadata } from "@/components/layout/screen-placeholder";
import { LoginForm } from "@/features/auth/components/login-form";

export const generateMetadata = screenMetadata("auth.login");

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [params, t] = await Promise.all([searchParams, getTranslations("auth")]);
  const first = (value: string | string[] | undefined) =>
    Array.isArray(value) ? (value[0] ?? null) : (value ?? null);
  return (
    <Card padding="lg" className="mx-auto max-w-lg space-y-6">
      <header className="space-y-1 text-center">
        <h1 className="font-serif text-3xl font-bold text-heading">{t("title")}</h1>
        <p className="text-text-muted">{t("subtitle")}</p>
      </header>
      <LoginForm next={first(params.next)} reason={first(params.reason)} />
    </Card>
  );
}
