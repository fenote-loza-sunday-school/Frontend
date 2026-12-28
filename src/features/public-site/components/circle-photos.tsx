import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/utils/cn";

/**
 * Round photos for the about sections. To add one: put the file in public/images/, add a line
 * here and a caption under `about.photos` in both locale files.
 */
export const ABOUT_PHOTOS = [
  { key: "church", src: "/images/home-church.png", position: "center 25%" },
  { key: "students", src: "/images/home-hero.png", position: "72% center" },
  { key: "logo", src: "/brand/logo-badge.png", position: "center" },
] as const;

export async function CirclePhotos({ className }: { className?: string }) {
  const t = await getTranslations("about.photos");
  return (
    <ul className={cn("flex flex-wrap justify-center gap-6 md:gap-10", className)}>
      {ABOUT_PHOTOS.map(({ key, src, position }) => (
        <li key={key} className="space-y-3 text-center">
          <div className="relative size-36 overflow-hidden rounded-full border-4 border-highlight shadow-lg md:size-44">
            <Image
              src={src}
              alt=""
              fill
              sizes="22rem"
              style={{ objectPosition: position }}
              className="object-cover"
            />
          </div>
          <p className="text-sm font-semibold text-heading">{t(key)}</p>
        </li>
      ))}
    </ul>
  );
}
