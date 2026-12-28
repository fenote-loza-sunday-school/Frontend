import { getTranslations } from "next-intl/server";
import { CIRCLES } from "../content/about";
import { CircleSlideshow } from "./circle-slideshow";

/** Round photos for the home "About us" group. Captions are under `about.photos` in both locale files. */
export const ABOUT_PHOTOS = [
  { key: "church", src: "/images/home-church.png", position: "center 25%" },
  { key: "students", src: "/images/home-hero.png", position: "72% center" },
  { key: "logo", src: "/brand/logo-badge.png", position: "center" },
] as const;

/** About: our church and school in three large round slideshows (Figma 12:390). */
export async function CirclePhotos() {
  const t = await getTranslations("about.circles");
  return (
    <section aria-labelledby="circles-title" className="container-page space-y-10 py-14 md:pb-18">
      <header className="relative mx-auto w-fit space-y-1 text-center">
        <p className="text-sm font-semibold text-eyebrow">{t("eyebrow")}</p>
        <h2 id="circles-title" className="text-2xl md:text-4xl">
          {t("title")}
        </h2>
        <span
          aria-hidden
          className="absolute start-full -top-4 ms-10 hidden h-25 w-28 bg-heading mask-[url(/images/about/dots.svg)] lg:block"
        />
      </header>
      <CircleSlideshow
        circles={CIRCLES.map((circle) => ({ ...circle, name: t(circle.key) }))}
        labels={{ pause: t("pause"), play: t("play") }}
      />
    </section>
  );
}
