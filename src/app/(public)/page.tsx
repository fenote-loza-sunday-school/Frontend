import { screenMetadata } from "@/components/layout/screen-placeholder";
import { AboutPreview, ClassCards, HomeHero, NewsEvents, Values } from "@/features/public-site";

export const generateMetadata = screenMetadata("public.home");

/** Home. Section order comes from the school. Header and footer come from the (public) layout. */
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ClassCards />
      <Values />
      <AboutPreview />
      <NewsEvents />
    </>
  );
}
