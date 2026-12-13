"use client";

import { useState } from "react";
import type { Route } from "next";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Button, FormField, Input, Tabs } from "@/components/ui";
import { Alert } from "@/components/feedback/alert";
import { HELP_LINES } from "@/config/help-lines";
import type { AppError } from "@/lib/api/errors";
import { useZodForm } from "@/lib/forms/use-zod-form";
import { safeNextPath } from "@/lib/auth/guards";
import {
  parentLoginRequestSchema,
  staffLoginRequestSchema,
  studentLoginRequestSchema,
} from "@/lib/auth/schemas";
import { authApi } from "../api";

type AccountType = "family" | "staff" | "student";

/** After any login: go to ?next= if safe, else the role's home, and re-render server components. */
function useAfterLogin(next: string | null) {
  const router = useRouter();
  return (redirectTo: Route) => {
    router.replace(safeNextPath(next) ?? redirectTo);
    router.refresh();
  };
}

function FamilyForm({ next }: { next: string | null }) {
  const t = useTranslations();
  const done = useAfterLogin(next);
  const form = useZodForm(parentLoginRequestSchema, { phone: "", password: "" });
  return (
    <form
      noValidate
      className="space-y-4"
      onSubmit={form.handleSubmit(async (data) =>
        done((await authApi.loginParent(data)).redirectTo),
      )}
    >
      <FormField
        label={t("auth.phone")}
        help={t("auth.phoneHelp")}
        error={form.error("phone")}
        required
      >
        <Input {...form.field("phone")} type="tel" inputMode="tel" autoComplete="tel" />
      </FormField>
      <FormField label={t("auth.password")} error={form.error("password")} required>
        <Input {...form.field("password")} type="password" autoComplete="current-password" />
      </FormField>
      <FormFooter form={form} forgotHref="/forgot-password/family" />
    </form>
  );
}

function StaffForm({ next }: { next: string | null }) {
  const t = useTranslations();
  const done = useAfterLogin(next);
  const form = useZodForm(staffLoginRequestSchema, { email: "", password: "" });
  return (
    <form
      noValidate
      className="space-y-4"
      onSubmit={form.handleSubmit(async (data) =>
        done((await authApi.loginStaff(data)).redirectTo),
      )}
    >
      <FormField label={t("auth.email")} error={form.error("email")} required>
        <Input {...form.field("email")} type="email" autoComplete="username" />
      </FormField>
      <FormField label={t("auth.password")} error={form.error("password")} required>
        <Input {...form.field("password")} type="password" autoComplete="current-password" />
      </FormField>
      <FormFooter form={form} forgotHref="/forgot-password/staff" />
    </form>
  );
}

function StudentForm({ next }: { next: string | null }) {
  const t = useTranslations();
  const done = useAfterLogin(next);
  const form = useZodForm(studentLoginRequestSchema, { studentId: "", password: "" });
  return (
    <form
      noValidate
      className="space-y-4"
      onSubmit={form.handleSubmit(async (data) =>
        done((await authApi.loginStudent(data)).redirectTo),
      )}
    >
      <FormField
        label={t("auth.studentId")}
        help={t("auth.studentIdHelp")}
        error={form.error("studentId")}
        required
      >
        <Input
          {...form.field("studentId")}
          autoCapitalize="characters"
          autoComplete="username"
          spellCheck={false}
        />
      </FormField>
      <FormField label={t("auth.password")} error={form.error("password")} required>
        <Input {...form.field("password")} type="password" autoComplete="current-password" />
      </FormField>
      <FormFooter form={form} />
    </form>
  );
}

function FormFooter({
  form,
  forgotHref,
}: {
  form: { formError: AppError | null; submitting: boolean };
  forgotHref?: Route;
}) {
  const t = useTranslations();
  return (
    <>
      {form.formError ? (
        <Alert tone="danger">{t(form.formError.messageKey as "errors.unknown")}</Alert>
      ) : null}
      <Button type="submit" fullWidth size="lg" loading={form.submitting}>
        {form.submitting ? t("auth.submitting") : t("auth.submit")}
      </Button>
      {forgotHref ? (
        <p className="text-center text-sm">
          <Link href={forgotHref} className="text-link underline-offset-4 hover:underline">
            {t("auth.forgot")}
          </Link>
        </p>
      ) : null}
    </>
  );
}

export function LoginForm({ next, reason }: { next: string | null; reason: string | null }) {
  const t = useTranslations("auth");
  const [tab, setTab] = useState<AccountType>("family");
  return (
    <div className="space-y-6">
      {reason === "expired" ? <Alert tone="warning">{t("sessionExpired")}</Alert> : null}
      <Tabs
        label={t("tabsLabel")}
        value={tab}
        onChange={(id) => setTab(id as AccountType)}
        items={[
          { id: "family", label: t("tabFamily"), content: <FamilyForm next={next} /> },
          { id: "staff", label: t("tabStaff"), content: <StaffForm next={next} /> },
          { id: "student", label: t("tabStudent"), content: <StudentForm next={next} /> },
        ]}
      />
      <div className="space-y-2 border-t border-border pt-4 text-center text-sm text-text-muted">
        <p>
          {t("newFamily")}{" "}
          <Link
            href="/register"
            className="font-semibold text-link underline-offset-4 hover:underline"
          >
            {t("createAccount")}
          </Link>
        </p>
        <p>{t("help", { phones: HELP_LINES.join(" · ") })}</p>
      </div>
    </div>
  );
}
