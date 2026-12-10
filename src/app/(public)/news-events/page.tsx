import { ScreenPlaceholder, screenMetadata } from "@/components/layout/screen-placeholder";

// Placeholder — replace with the feature page when this screen is built (see README → "Add a feature").
export const generateMetadata = screenMetadata("public.newsEvents");

export default function Page() {
  return <ScreenPlaceholder id="public.newsEvents" />;
}
