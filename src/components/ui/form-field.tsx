"use client";

import { type ReactElement, cloneElement, createContext, useContext, useId } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/cn";

interface FieldContextValue {
  id: string;
  describedBy?: string;
  invalid: boolean;
  required: boolean;
}
const FieldContext = createContext<FieldContextValue | null>(null);

/** Controls read this to wire id / aria-describedby / aria-invalid automatically. */
export function useFieldContext() {
  return useContext(FieldContext);
}

export interface FormFieldProps {
  label: string;
  /** help text (already translated) */
  help?: string;
  /** error text (already translated) — usually t(appError.fieldErrors[name][0]) */
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactElement<{ id?: string }>;
}

/** Label + control + help + error, with correct ARIA wiring. */
export function FormField({
  label,
  help,
  error,
  required = false,
  className,
  children,
}: FormFieldProps) {
  const t = useTranslations("ui");
  const id = useId();
  const helpId = help ? `${id}-help` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [helpId, errorId].filter(Boolean).join(" ") || undefined;
  return (
    <FieldContext.Provider value={{ id, describedBy, invalid: Boolean(error), required }}>
      <div className={cn("flex flex-col gap-1.5", className)}>
        <label htmlFor={id} className="text-sm font-semibold text-text">
          {label}
          {required ? (
            <span className="text-danger" aria-hidden="true">
              {" *"}
            </span>
          ) : null}
          {required ? <span className="sr-only">{` (${t("required")})`}</span> : null}
        </label>
        {cloneElement(children, { id })}
        {help ? (
          <p id={helpId} className="text-xs text-text-muted">
            {help}
          </p>
        ) : null}
        {error ? (
          <p id={errorId} role="alert" className="text-xs font-semibold text-danger">
            {error}
          </p>
        ) : null}
      </div>
    </FieldContext.Provider>
  );
}
