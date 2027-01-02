"use client";

import { type ChangeEvent, type ReactNode, useState } from "react";
import Link from "next/link";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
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
import { validateFile } from "@/lib/api/upload";
import { useZodForm } from "@/lib/forms/use-zod-form";
import { studentKeys } from "@/features/students";
import { registerStudent } from "../api";
import {
  type RegistrationFields,
  type RegistrationResult,
  SECULAR_GRADES,
  registrationFieldsSchema,
} from "../schemas";
import { DateOfBirthField } from "./date-of-birth-field";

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
  confessorName: "",
  needsTransport: "",
  parentOccupation: "",
  hasHealthCondition: "",
  healthDetails: "",
  attendedOtherSchool: "",
  otherSchoolName: "",
  certificateSubmitted: "",
  studentPassword: "",
};

/** Follow-up fields that are only sent when their yes/no question is answered "yes". */
const FOLLOW_UPS: Partial<Record<keyof RegistrationFields, keyof RegistrationFields>> = {
  healthDetails: "hasHealthCondition",
  otherSchoolName: "attendedOtherSchool",
  certificateSubmitted: "attendedOtherSchool",
};

type PhotoName = "photo" | "parentPhoto";
type YesNoName = Exclude<
  {
    [K in keyof RegistrationFields]: RegistrationFields[K] extends "yes" | "no" | "" ? K : never;
  }[keyof RegistrationFields],
  undefined
>;

/** childTitle replaces the "2. Child details" heading outside the two-step /register flow. */
type Props = { parentName: string; phone?: string; childTitle?: string };

/**
 * Step 2: the child's details + the child's and parent's photos → POST /registrations
 * (multipart, with progress and cancel). Fields follow the school's kids form (issue #14).
 */
export function ChildRegistrationForm({ parentName, phone = "", childTitle }: Props) {
  const [result, setResult] = useState<RegistrationResult | null>(null);
  const [formKey, setFormKey] = useState(0);
  const queryClient = useQueryClient();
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
      onDone={(registered) => {
        setResult(registered);
        // The family home must show the new child straight away.
        void queryClient.invalidateQueries({ queryKey: studentKeys.lists() });
      }}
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
  const form = useZodForm(registrationFieldsSchema, { ...EMPTY, parentName, phone } as never);
  const [photos, setPhotos] = useState<Record<PhotoName, File | null>>({
    photo: null,
    parentPhoto: null,
  });
  const [photoErrors, setPhotoErrors] = useState<Record<PhotoName, string | null>>({
    photo: null,
    parentPhoto: null,
  });
  const [progress, setProgress] = useState<number | null>(null);
  const [upload, setUpload] = useState<AbortController | null>(null);

  const age = form.values.dob ? getAge(form.values.dob) : null;
  const expectedClass = age !== null && Number.isFinite(age) ? classForAge(age) : null;

  const onPhoto = (name: PhotoName) => async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setPhotos((current) => ({ ...current, [name]: null }));
    setPhotoErrors((current) => ({ ...current, [name]: null }));
    if (!file) return;
    const problem = await validateFile(file);
    if (problem) setPhotoErrors((current) => ({ ...current, [name]: problem.messageKey }));
    else setPhotos((current) => ({ ...current, [name]: file }));
  };

  const radio = (name: "gender" | YesNoName, value: string, label: string) => (
    <Radio
      name={name}
      value={value}
      label={label}
      checked={form.values[name] === value}
      onChange={() => form.setValue(name, value)}
    />
  );

  const yesNo = (name: YesNoName, legend: string, required = false) => (
    <RadioGroup legend={legend} required={required} error={form.error(name)}>
      {radio(name, "yes", t("register.yes"))}
      {radio(name, "no", t("register.no"))}
    </RadioGroup>
  );

  const photoField = (name: PhotoName, label: string, help: string) => (
    <FormField
      label={label}
      help={help}
      error={photoErrors[name] ? t(photoErrors[name] as "upload.required") : undefined}
      required
    >
      <Input
        name={name}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={onPhoto(name)}
      />
    </FormField>
  );

  return (
    <form
      noValidate
      className="space-y-6"
      onSubmit={form.handleSubmit(async (data) => {
        const missing = (["photo", "parentPhoto"] as const).filter((name) => !photos[name]);
        if (missing.length > 0) {
          setPhotoErrors((current) => ({
            ...current,
            ...Object.fromEntries(missing.map((name) => [name, "upload.required"])),
          }));
          return;
        }
        const body = new FormData();
        for (const [key, value] of Object.entries(data)) {
          const parent = FOLLOW_UPS[key as keyof RegistrationFields];
          if (value === "" || (parent && data[parent] !== "yes")) continue;
          body.set(key, String(value));
        }
        body.set("photo", photos.photo as File);
        body.set("parentPhoto", photos.parentPhoto as File);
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
          <FormField label={t("register.englishName")} error={form.error("englishName")}>
            <Input {...form.field("englishName")} lang="en" autoCapitalize="words" />
          </FormField>
          <FormField label={t("register.baptismName")} error={form.error("baptismName")} required>
            <Input {...form.field("baptismName")} />
          </FormField>
          <RadioGroup legend={t("register.gender")} required error={form.error("gender")}>
            {radio("gender", "male", t("register.male"))}
            {radio("gender", "female", t("register.female"))}
          </RadioGroup>
          <DateOfBirthField
            value={form.values.dob ?? ""}
            onChange={(iso) => form.setValue("dob", iso)}
            error={form.error("dob")}
          />
          <FormField label={t("register.secularGrade")} error={form.error("secularGrade")} required>
            <Select
              {...form.field("secularGrade")}
              placeholder={t("register.selectPlaceholder")}
              options={SECULAR_GRADES.map((g) => ({ value: g, label: g }))}
            />
          </FormField>
        </div>
        {form.values.dob && age !== null && Number.isFinite(age) ? (
          expectedClass ? (
            <Alert tone="info">
              {t("register.classPreview", { age, className: t(expectedClass.labelKey) })}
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
          <FormField label={t("register.phone")} error={form.error("phone")} required>
            <Input {...form.field("phone")} type="tel" inputMode="tel" autoComplete="tel" />
          </FormField>
          <FormField label={t("register.address")} error={form.error("address")} required>
            <Textarea {...form.field("address")} rows={2} autoComplete="street-address" />
          </FormField>
          <FormField label={t("register.parentOccupation")} error={form.error("parentOccupation")}>
            <Input {...form.field("parentOccupation")} autoComplete="organization-title" />
          </FormField>
          <FormField
            label={t("register.confessorName")}
            error={form.error("confessorName")}
            required
          >
            <Input {...form.field("confessorName")} />
          </FormField>
          {yesNo("needsTransport", t("register.needsTransport"), true)}
        </div>
      </Card>

      <Card padding="lg" className="space-y-4">
        <h2 className="font-serif text-xl font-semibold text-heading">{t("register.moreTitle")}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {yesNo("hasHealthCondition", t("register.hasHealthCondition"))}
          {form.values.hasHealthCondition === "yes" ? (
            <FormField label={t("register.healthDetails")} error={form.error("healthDetails")}>
              <Textarea {...form.field("healthDetails")} rows={2} />
            </FormField>
          ) : (
            <div className="hidden md:block" />
          )}
          {yesNo("attendedOtherSchool", t("register.attendedOtherSchool"))}
          {form.values.attendedOtherSchool === "yes" ? (
            <>
              <FormField
                label={t("register.otherSchoolName")}
                error={form.error("otherSchoolName")}
              >
                <Input {...form.field("otherSchoolName")} />
              </FormField>
              {yesNo("certificateSubmitted", t("register.certificateSubmitted"))}
            </>
          ) : null}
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
          {photoField("photo", t("register.photo"), t("register.photoHelp"))}
          {photoField("parentPhoto", t("register.parentPhoto"), t("register.parentPhotoHelp"))}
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

function RadioGroup({
  legend,
  required = false,
  error,
  children,
}: {
  legend: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  const t = useTranslations("ui");
  return (
    <fieldset className="space-y-1">
      <legend className="text-sm font-semibold text-text">
        {legend}
        {required ? (
          <>
            <span className="text-danger" aria-hidden="true">
              {" *"}
            </span>
            <span className="sr-only">{` (${t("required")})`}</span>
          </>
        ) : null}
      </legend>
      <div className="flex gap-6">{children}</div>
      {error ? <p className="text-sm text-danger">{error}</p> : null}
    </fieldset>
  );
}
