import { ScreenPlaceholder, screenMetadata } from "@/components/layout/screen-placeholder";

// Placeholder — replace with the feature page when this screen is built (see README → "Add a feature").
export const generateMetadata = screenMetadata("public.hymns");

export default function Page() {
  return (
    <div data-surface="hymns" className="bg-bg">
      <ScreenPlaceholder id="public.hymns" />
    </div>
  );
}
