"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Alert } from "@/components/feedback/alert";
import { Button, Card, FormField, Input } from "@/components/ui";
import { authApi } from "@/features/auth";
import { parentRegisterRequestSchema } from "@/lib/auth/schemas";
import { useZodForm } from "@/lib/forms/use-zod-form";

/** Step 1 of registration for a family without an account: create it, then the page re-renders with step 2. */
export function FamilyAccountForm() {
  const t = useTranslations();
  const router = useRouter();
  const form = useZodForm(parentRegisterRequestSchema, { parentName: "", phone: "", password: "" });

  return (
    <Card padding="lg" className="space-y-5">
      <header className="space-y-1">
        <h2 className="font-serif text-xl font-semibold text-heading">
          {t("register.accountTitle")}
        </h2>
        <p className="text-sm text-text-muted">{t("register.accountBody")}</p>
      </header>
      <form
        noValidate
        className="space-y-4"
        onSubmit={form.handleSubmit(async (data) => {
          await authApi.registerParent(data);
          router.refresh();
        })}
      >
        <FormField label={t("register.parentName")} error={form.error("parentName")} required>
          <Input {...form.field("parentName")} autoComplete="name" />
        </FormField>
        <FormField
          label={t("auth.phone")}
          help={t("auth.phoneHelp")}
          error={form.error("phone")}
          required
        >
          <Input {...form.field("phone")} type="tel" inputMode="tel" autoComplete="tel" />
        </FormField>
        <FormField label={t("auth.password")} error={form.error("password")} required>
          <Input {...form.field("password")} type="password" autoComplete="new-password" />
        </FormField>
        {form.formError ? (
          <Alert tone="danger">{t(form.formError.messageKey as "errors.unknown")}</Alert>
        ) : null}
        <Button type="submit" fullWidth size="lg" loading={form.submitting}>
          {t("register.createAccount")}
        </Button>
      </form>
      <p className="text-center text-sm text-text-muted">
        {t("register.haveAccount")}{" "}
        <Link
          href="/login?next=%2Fregister"
          className="font-semibold text-link underline-offset-4 hover:underline"
        >
          {t("register.signIn")}
        </Link>
      </p>
    </Card>
  );
}
