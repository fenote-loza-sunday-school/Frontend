"use client";

import { type ChangeEvent, useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { Alert } from "@/components/feedback/alert";
import {
  Badge,
  Button,
  Card,
  FormField,
  Icon,
  Input,
  Radio,
  Select,
  Textarea,
} from "@/components/ui";
import { classForAge } from "@/config/classes";
import { PASSWORD_MIN_LENGTH } from "@/config/constants";
import { getAge } from "@/lib/date/age";
import { formatIsoAsEthiopian } from "@/lib/date/ethiopian";
import { validateFile } from "@/lib/api/upload";
import { useZodForm } from "@/lib/forms/use-zod-form";
import { registerStudent } from "../api";
import {
  RELATIONSHIPS,
  type RegistrationFields,
  type RegistrationResult,
  SECULAR_GRADES,
  registrationFieldsSchema,
} from "../schemas";

const EMPTY: Record<keyof RegistrationFields, string> = {
  englishName: "",
  amharicName: "",
  baptismName: "",
  gender: "",
  dob: "",
  secularGrade: "",
  parentName: "",
  phone: "",
  address: "",
  confessor: "",
  service: "",
  relationship: "",
  studentPassword: "",
};

/** childTitle replaces the "2. Child details" heading outside the two-step /register flow. */
type Props = { parentName: string; phone?: string; childTitle?: string };

/** Step 2: the child's details + photo → POST /registrations (multipart, with progress and cancel). */
export function ChildRegistrationForm({ parentName, phone = "", childTitle }: Props) {
  const [result, setResult] = useState<RegistrationResult | null>(null);
  const [formKey, setFormKey] = useState(0);
  if (result) {
    return (
      <RegistrationSuccess
        result={result}
        onAnother={() => {
          setResult(null);
          setFormKey((k) => k + 1);
        }}
      />
    );
  }
  return (
    <ChildForm
      key={formKey}
      parentName={parentName}
      phone={phone}
      childTitle={childTitle}
      onDone={setResult}
    />
  );
}

function ChildForm({
  parentName,
  phone,
  childTitle,
  onDone,
}: Props & { phone: string; onDone: (result: RegistrationResult) => void }) {
  const t = useTranslations();
  const locale = useLocale();
  const form = useZodForm(registrationFieldsSchema, { ...EMPTY, parentName, phone } as never);
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [upload, setUpload] = useState<AbortController | null>(null);

  const age = form.values.dob ? getAge(form.values.dob) : null;
  const expectedClass = age !== null && Number.isFinite(age) ? classForAge(age) : null;

  const onPhoto = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setPhoto(null);
    setPhotoError(null);
    if (!file) return;
    const problem = await validateFile(file);
    if (problem) setPhotoError(problem.messageKey);
    else setPhoto(file);
  };

  const radio = (name: "gender" | "confessor" | "service", value: string, label: string) => (
    <Radio
      name={name}
      value={value}
      label={label}
      checked={form.values[name] === value}
      onChange={() => form.setValue(name, value)}
    />
  );

  return (
    <form
      noValidate
      className="space-y-6"
      onSubmit={form.handleSubmit(async (data) => {
        if (!photo) {
          setPhotoError("upload.required");
          return;
        }
        const body = new FormData();
        for (const [key, value] of Object.entries(data)) body.set(key, String(value));
        body.set("photo", photo);
        const controller = new AbortController();
        setUpload(controller);
        setProgress(0);
        try {
          onDone(
            await registerStudent(body, { signal: controller.signal, onProgress: setProgress }),
          );
        } finally {
          setProgress(null);
          setUpload(null);
        }
      })}
    >
      <Card padding="lg" className="space-y-4">
        <h2 className="font-serif text-xl font-semibold text-heading">
          {childTitle ?? t("register.childTitle")}
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <FormField label={t("register.amharicName")} error={form.error("amharicName")} required>
            <Input {...form.field("amharicName")} lang="am" />
          </FormField>
          <FormField label={t("register.englishName")} error={form.error("englishName")} required>
            <Input {...form.field("englishName")} lang="en" autoCapitalize="words" />
          </FormField>
          <FormField label={t("register.baptismName")} error={form.error("baptismName")} required>
            <Input {...form.field("baptismName")} />
          </FormField>
          <fieldset className="space-y-1">
            <legend className="text-sm font-semibold text-text">{t("register.gender")}</legend>
            <div className="flex gap-6">
              {radio("gender", "male", t("register.male"))}
              {radio("gender", "female", t("register.female"))}
            </div>
            {form.error("gender") ? (
              <p className="text-sm text-danger">{form.error("gender")}</p>
            ) : null}
          </fieldset>
          <FormField
            label={t("register.dob")}
            help={
              form.values.dob
                ? t("register.dobHelp", {
                    ethiopian: formatIsoAsEthiopian(form.values.dob, {
                      locale: locale === "en" ? "en" : "am",
                    }),
                  })
                : undefined
            }
            error={form.error("dob")}
            required
          >
            <Input {...form.field("dob")} type="date" max={new Date().toISOString().slice(0, 10)} />
          </FormField>
          <FormField label={t("register.secularGrade")} error={form.error("secularGrade")} required>
            <Select
              {...form.field("secularGrade")}
              placeholder={t("register.selectPlaceholder")}
              options={SECULAR_GRADES.map((g) => ({ value: g, label: g }))}
            />
          </FormField>
        </div>
        {form.values.dob ? (
          expectedClass ? (
            <Alert tone="info">
              {t("register.classPreview", { className: t(expectedClass.labelKey) })}
            </Alert>
          ) : (
            <Alert tone="warning">{t("register.classNone")}</Alert>
          )
        ) : null}
      </Card>

      <Card padding="lg" className="space-y-4">
        <h2 className="font-serif text-xl font-semibold text-heading">
          {t("register.parentTitle")}
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <FormField label={t("register.parentName")} error={form.error("parentName")} required>
            <Input {...form.field("parentName")} autoComplete="name" />
          </FormField>
          <FormField label={t("register.relationship")} error={form.error("relationship")} required>
            <Select
              {...form.field("relationship")}
              placeholder={t("register.selectPlaceholder")}
              options={RELATIONSHIPS.map((r) => ({
                value: r,
                label: t(`register.relationships.${r}`),
              }))}
            />
          </FormField>
          <FormField label={t("register.phone")} error={form.error("phone")} required>
            <Input {...form.field("phone")} type="tel" inputMode="tel" autoComplete="tel" />
          </FormField>
          <FormField label={t("register.address")} error={form.error("address")} required>
            <Textarea {...form.field("address")} rows={2} autoComplete="street-address" />
          </FormField>
          <fieldset className="space-y-1">
            <legend className="text-sm font-semibold text-text">{t("register.confessor")}</legend>
            <div className="flex gap-6">
              {radio("confessor", "yes", t("register.yes"))}
              {radio("confessor", "no", t("register.no"))}
            </div>
            {form.error("confessor") ? (
              <p className="text-sm text-danger">{form.error("confessor")}</p>
            ) : null}
          </fieldset>
          <fieldset className="space-y-1">
            <legend className="text-sm font-semibold text-text">{t("register.service")}</legend>
            <div className="flex gap-6">
              {radio("service", "yes", t("register.yes"))}
              {radio("service", "no", t("register.no"))}
            </div>
            {form.error("service") ? (
              <p className="text-sm text-danger">{form.error("service")}</p>
            ) : null}
          </fieldset>
        </div>
      </Card>

      <Card padding="lg" className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <FormField
            label={t("register.studentPassword")}
            help={t("register.studentPasswordHelp", { min: PASSWORD_MIN_LENGTH })}
            error={
              form.errors.studentPassword
                ? t("validation.passwordLength", { min: PASSWORD_MIN_LENGTH })
                : undefined
            }
            required
          >
            <Input {...form.field("studentPassword")} type="password" autoComplete="new-password" />
          </FormField>
          <FormField
            label={t("register.photo")}
            help={t("register.photoHelp")}
            error={photoError ? t(photoError as "upload.required") : undefined}
            required
          >
            <Input
              name="photo"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={onPhoto}
            />
          </FormField>
        </div>
      </Card>

      {form.formError ? (
        <Alert tone="danger">{t(form.formError.messageKey as "errors.unknown")}</Alert>
      ) : null}
      {progress !== null ? (
        <div className="flex items-center gap-3">
          <progress
            className="h-2 flex-1 accent-[var(--color-action)]"
            value={progress}
            max={1}
            aria-label={t("upload.progress", { percent: Math.round(progress * 100) })}
          />
          <span className="text-sm text-text-muted">
            {t("upload.progress", { percent: Math.round(progress * 100) })}
          </span>
          <Button size="sm" variant="ghost" onClick={() => upload?.abort()}>
            {t("upload.cancel")}
          </Button>
        </div>
      ) : null}
      <Button type="submit" size="lg" fullWidth loading={form.submitting}>
        {form.submitting ? t("register.submitting") : t("register.submit")}
      </Button>
    </form>
  );
}

function RegistrationSuccess({
  result,
  onAnother,
}: {
  result: RegistrationResult;
  onAnother: () => void;
}) {
  const t = useTranslations("register");
  return (
    <Card padding="lg" featured className="space-y-5 text-center">
      <Icon name="checkCircle" size={48} className="mx-auto text-success" />
      <h2 className="font-serif text-2xl font-bold text-heading">{t("successTitle")}</h2>
      <div className="space-y-1">
        <p className="text-sm text-text-muted">{t("studentNumber")}</p>
        <Badge tone="brand" className="font-mono text-lg">
          {result.studentNumber}
        </Badge>
      </div>
      <p>{result.className}</p>
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        {result.telegramUrl ? (
          <a
            href={result.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-touch items-center justify-center gap-2 rounded-md bg-highlight px-4 font-semibold text-on-highlight"
          >
            {t("telegram")}
          </a>
        ) : null}
        <Button variant="secondary" onClick={onAnother}>
          {t("another")}
        </Button>
        <Link
          href="/family"
          className="inline-flex min-touch items-center justify-center rounded-md px-4 font-semibold text-link underline-offset-4 hover:underline"
        >
          {t("familyHome")}
        </Link>
      </div>
    </Card>
  );
}
