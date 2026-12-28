import { getTranslations } from "next-intl/server";
import { screenMetadata } from "@/components/layout/screen-placeholder";
import { CirclePhotos, History, MissionVision, PageBanner } from "@/features/public-site";

export const generateMetadata = screenMetadata("public.about");

/** About us (Figma 12:291). Header and footer come from the (public) layout. */
export default async function AboutPage() {
  const t = await getTranslations("about");
  return (
    <>
      <PageBanner eyebrow={t("title")} title={t("heading")} lead={t("intro")} />
      <History />
      <MissionVision />
      <CirclePhotos />
    </>
  );
}
