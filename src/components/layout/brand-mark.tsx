import Image from "next/image";
import { cn } from "@/lib/utils/cn";

/**
 * The Fenote Loza Sunday School logo (Semur Designs, 2015 — see docs/brand/brand-guide.png):
 * white mark on brand blue #10509B. The square badge works on every surface and theme.
 * Do not recolour or crop — size is the only allowed variation.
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
    <Image
      src="/brand/logo-badge.png"
      alt={label ?? ""}
      aria-hidden={label ? undefined : true}
      width={size}
      height={size}
      className={cn("shrink-0 select-none", className)}
      style={{ borderRadius: size * 0.22 }}
    />
  );
}
