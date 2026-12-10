import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils/cn";
import { Spinner } from "./spinner";

export type ButtonVariant = "primary" | "highlight" | "secondary" | "ghost" | "danger" | "inverse";
export type ButtonSize = "sm" | "md" | "lg";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-action text-on-action hover:bg-action-hover",
  highlight: "bg-highlight text-on-highlight hover:bg-highlight-hover shadow-md",
  secondary: "bg-surface-muted text-heading border border-border hover:bg-nav-hover",
  ghost: "bg-transparent text-text hover:bg-nav-hover",
  danger: "bg-danger text-text-inverse hover:opacity-90",
  inverse: "bg-transparent text-on-chrome border border-on-chrome-muted hover:bg-on-chrome/10",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "min-h-9 px-3 text-xs rounded-sm",
  md: "min-touch px-4 text-sm rounded-md",
  lg: "min-h-12 px-6 text-base rounded-md",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
}

/** The only button. Links that look like buttons use `buttonClasses()` on <Link>. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "md",
    loading = false,
    fullWidth,
    className,
    disabled,
    children,
    type = "button",
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClasses({ variant, size, fullWidth, className })}
      {...props}
    >
      {loading ? <Spinner className="text-current" /> : null}
      {children}
    </button>
  );
});

export function buttonClasses({
  variant = "primary",
  size = "md",
  fullWidth,
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; fullWidth?: boolean; className?: string } = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 font-semibold no-underline transition-standard transition-colors",
    "disabled:cursor-not-allowed disabled:opacity-60",
    VARIANTS[variant],
    SIZES[size],
    fullWidth && "w-full",
    className,
  );
}
