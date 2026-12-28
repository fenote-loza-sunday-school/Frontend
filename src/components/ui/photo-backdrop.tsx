import Image from "next/image";
import { cn } from "@/lib/utils/cn";

/**
 * A photo filling its parent, which needs the `photo-frame` utility. Light mode shows it
 * untouched; dark mode dims it (--photo-opacity). Never tint or fade it by hand: put text on a
 * `photo-panel` (transparent), where the normal text tokens apply.
 */
export function PhotoBackdrop({
  src,
  sizes,
  position,
  preload,
  className,
}: {
  src: string;
  sizes: string;
  /** CSS object-position. */
  position?: string;
  preload?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt=""
      fill
      preload={preload}
      sizes={sizes}
      style={{ objectPosition: position }}
      className={cn("-z-10 object-cover photo-image", className)}
    />
  );
}
