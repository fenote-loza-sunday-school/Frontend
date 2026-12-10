"use client";

import {
  type AriaAttributes,
  type InputHTMLAttributes,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
  forwardRef,
} from "react";
import { cn } from "@/lib/utils/cn";
import { useFieldContext } from "./form-field";

export const controlClasses = cn(
  "w-full rounded-md border border-border-strong bg-surface px-3 text-base text-text",
  "placeholder:text-text-muted transition-standard transition-colors",
  "aria-invalid:border-danger aria-invalid:bg-danger-bg",
  "disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-70",
);

function useControlA11y(props: {
  id?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: AriaAttributes["aria-invalid"];
  required?: boolean;
}) {
  const field = useFieldContext();
  return {
    id: props.id ?? field?.id,
    "aria-describedby": props["aria-describedby"] ?? field?.describedBy,
    "aria-invalid": props["aria-invalid"] ?? (field?.invalid || undefined),
    required: props.required ?? field?.required,
  };
}

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Input({ className, ...props }, ref) {
    return (
      <input
        ref={ref}
        className={cn(controlClasses, "min-touch", className)}
        {...props}
        {...useControlA11y(props)}
      />
    );
  },
);

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement>
>(function Textarea({ className, rows = 4, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      className={cn(controlClasses, "py-2", className)}
      {...props}
      {...useControlA11y(props)}
    />
  );
});

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: ReadonlyArray<{ value: string; label: string; disabled?: boolean }>;
  placeholder?: string;
}

/** Native select: best accessibility and mobile UX. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { className, options, placeholder, ...props },
  ref,
) {
  return (
    <select
      ref={ref}
      className={cn(controlClasses, "min-touch pe-8", className)}
      {...props}
      {...useControlA11y(props)}
    >
      {placeholder !== undefined ? (
        <option value="" disabled>
          {placeholder}
        </option>
      ) : null}
      {options.map((o) => (
        <option key={o.value} value={o.value} disabled={o.disabled}>
          {o.label}
        </option>
      ))}
    </select>
  );
});

interface ChoiceProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  description?: string;
}

function Choice({
  type,
  label,
  description,
  className,
  id,
  ...props
}: ChoiceProps & { type: "checkbox" | "radio" }) {
  return (
    <label className={cn("inline-flex min-touch cursor-pointer items-start gap-3 py-2", className)}>
      <input
        id={id}
        type={type}
        className="mt-1 size-5 shrink-0 accent-[var(--color-action)]"
        {...props}
      />
      <span className="flex flex-col">
        <span className="text-sm text-text">{label}</span>
        {description ? <span className="text-xs text-text-muted">{description}</span> : null}
      </span>
    </label>
  );
}

export function Checkbox(props: ChoiceProps) {
  return <Choice type="checkbox" {...props} />;
}

export function Radio(props: ChoiceProps) {
  return <Choice type="radio" {...props} />;
}
