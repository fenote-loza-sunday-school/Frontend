import { screenMetadata } from "@/components/layout/screen-placeholder";
import { ClassList, HomeHero, PortalHub, RegistrationGuide } from "@/features/public-site";

export const generateMetadata = screenMetadata("public.home");

/** Home — Figma 114:2 (desktop) / 114:279 (mobile). Header and footer come from the (public) layout. */
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <PortalHub />
      <RegistrationGuide />
      <ClassList />
    </>
  );
}
