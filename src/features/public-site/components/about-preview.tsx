import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { buttonClasses } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils/cn";
import { ABOUT_PHOTOS } from "./circle-photos";

/** Size and place of each circle in the overlapping group: church largest, logo smallest, each touching the other two. */
const PLACEMENT: Record<(typeof ABOUT_PHOTOS)[number]["key"], string> = {
  church: "end-0 top-0 w-3/4",
  students: "bottom-0 start-0 w-1/2",
  logo: "bottom-0 end-[25.5%] w-[30%]",
};

/** Home "About us": short introduction and a link to /about beside overlapping round photos. */
export async function AboutPreview() {
  const t = await getTranslations();
  return (
    <section
      aria-labelledby="about-title"
      className="container-page grid items-center gap-12 py-16 lg:grid-cols-2 lg:gap-16 lg:py-20"
    >
      <div className="border-s-4 border-highlight ps-6 md:ps-8">
        <p className="text-xs font-medium tracking-wide text-eyebrow">{t("home.aboutEyebrow")}</p>
        <h2
          id="about-title"
          className="mt-2 font-serif text-2xl leading-snug font-bold text-heading md:text-4xl"
        >
          {t("about.title")}
        </h2>
        <p className="mt-4 max-w-prose leading-relaxed text-text-muted md:text-lg">
          {t("about.lead")}
        </p>
        <Link href="/about" className={buttonClasses({ size: "lg", className: "mt-8" })}>
          {t("home.aboutCta")}
          <Icon name="arrowRight" size={20} />
        </Link>
      </div>
      <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-lg">
        {ABOUT_PHOTOS.map(({ key, src, position }) => (
          <div
            key={key}
            className={cn(
              "absolute aspect-square overflow-hidden rounded-full border-4 border-highlight shadow-lg",
              PLACEMENT[key],
            )}
          >
            <Image
              src={src}
              alt={t(`about.photos.${key}`)}
              fill
              // The photos are landscape, so a round crop needs more width than the circle has.
              sizes="(min-width: 64rem) 44rem, 90vw"
              style={{ objectPosition: position }}
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
