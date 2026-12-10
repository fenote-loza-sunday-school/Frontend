import { cn } from "@/lib/utils/cn";

/**
 * The school emblem from v1: a gold "ፍ" on navy (ID-card variant).
 * Rendered as text so it uses the self-hosted Noto Serif Ethiopic glyph.
 * Do not restyle — size is the only allowed variation.
 */
export function BrandMark({
  size = 44,
  className,
  label,
}: {
  size?: number;
  className?: string;
  label?: string;
}) {
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-md bg-logo-ground font-serif text-logo-glyph select-none",
        className,
      )}
      style={{ width: size, height: size, fontSize: size * 0.55, borderRadius: size * 0.31 }}
    >
      ፍ
    </span>
  );
}
