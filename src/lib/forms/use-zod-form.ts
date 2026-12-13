"use client";

import { type ChangeEvent, type FormEvent, useCallback, useState } from "react";
import { useTranslations } from "next-intl";
import type { z } from "zod";
import { type AppError, toAppError } from "@/lib/api/errors";

type FieldValues = Record<string, string>;

/**
 * The form pattern for v2 (no form library needed):
 *
 *   const form = useZodForm(staffLoginRequestSchema, { email: "", password: "" });
 *   <form onSubmit={form.handleSubmit(async (data) => { await authApi.loginStaff(data) })} noValidate>
 *     <FormField label={t("email")} error={form.error("email")}><Input {...form.field("email")} /></FormField>
 *     {form.formError ? <Alert>{t(form.formError.messageKey)}</Alert> : null}
 *     <Button type="submit" loading={form.submitting}>…</Button>
 *
 * - Client validation with the same zod schema the request uses; first invalid field gets focus.
 * - Error messages are i18n keys: a schema message like "validation.phone", else `validation.<zod code>`.
 * - A server 422 with `fieldErrors` lands on the matching fields; anything else is `formError`.
 */
export function useZodForm<TSchema extends z.ZodType<unknown, FieldValues>>(
  schema: TSchema,
  initialValues: z.input<TSchema>,
) {
  const t = useTranslations();
  const [values, setValues] = useState<FieldValues>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<AppError | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const setValue = useCallback((name: string, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!(name in current)) return current;
      const { [name]: _removed, ...rest } = current;
      return rest;
    });
  }, []);

  const field = (name: keyof z.input<TSchema> & string) => ({
    name,
    value: values[name] ?? "",
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setValue(name, event.target.value),
  });

  /** Translated error for a field, for <FormField error={…}>. */
  const error = (name: keyof z.input<TSchema> & string) => {
    const key = errors[name];
    return key ? t(key as "validation.custom") : undefined;
  };

  const handleSubmit =
    (onValid: (data: z.output<TSchema>) => Promise<void> | void) =>
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (submitting) return;
      setFormError(null);
      const parsed = schema.safeParse(values);
      if (!parsed.success) {
        const next: Record<string, string> = {};
        for (const issue of parsed.error.issues) {
          const name = String(issue.path[0] ?? "");
          if (name && !next[name])
            next[name] = issue.message.startsWith("validation.")
              ? issue.message
              : `validation.${issue.code}`;
        }
        setErrors(next);
        const first = Object.keys(next)[0];
        if (first)
          event.currentTarget.querySelector<HTMLElement>(`[name="${CSS.escape(first)}"]`)?.focus();
        return;
      }
      setErrors({});
      setSubmitting(true);
      try {
        await onValid(parsed.data);
      } catch (caught) {
        const appError = toAppError(caught);
        const fieldErrors = Object.fromEntries(
          Object.entries(appError.fieldErrors ?? {}).flatMap(([k, v]) => (v[0] ? [[k, v[0]]] : [])),
        );
        if (Object.keys(fieldErrors).length > 0) setErrors(fieldErrors);
        setFormError(appError);
      } finally {
        setSubmitting(false);
      }
    };

  return { values, setValue, field, error, errors, formError, submitting, handleSubmit };
}
