# Task: build the About page

**Status:** to do. `/about` shows the "In progress" placeholder until this is done.

- **Page file:** `src/app/(public)/about/page.tsx` (screen id `public.about`)
- **Design:** [Figma node 12:291](https://www.figma.com/design/6QloY7o3ZsCOmgHuQtAf9t/Fenote-loza-new-designs?node-id=12-291)
- **Text:** `about.*` in `src/i18n/locales/am.json` and `en.json`

## To do

- [ ] Compare the draft below with the Figma design and settle any differences.
- [ ] Have the school confirm the text and photos.
- [ ] Replace the placeholder in the page file.
- [ ] Check the page in Amharic and English, on mobile and desktop, in light and dark themes.

## Done when

- `/about` shows the real page in both languages.
- `pnpm check` passes, and so does the `/about` accessibility test in `e2e/smoke.spec.ts`.

## Draft

A first version already exists. Its components and text are in the repo, so it can be pasted into the page file as a starting point.

```tsx
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { screenMetadata } from "@/components/layout/screen-placeholder";
import { buttonClasses } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { GROUPS } from "@/config/groups";
import { CirclePhotos, PageBanner, Values } from "@/features/public-site";

export const generateMetadata = screenMetadata("public.about");

const TEACH_KEYS = ["point1", "point2", "point3"] as const;

export default async function AboutPage() {
  const t = await getTranslations();
  return (
    <>
      <PageBanner title={t("about.title")} lead={t("about.lead")} />
      <div className="container-page grid gap-6 py-14 md:grid-cols-2">
        <Card as="section" padding="lg" className="shadow-md!">
          <h2 className="text-2xl">{t("about.teachTitle")}</h2>
          <ul className="mt-4 space-y-3">
            {TEACH_KEYS.map((key) => (
              <li key={key} className="flex items-center gap-3">
                <Icon name="checkCircle" className="shrink-0 text-success" />
                {t(`home.promo.${key}`)}
              </li>
            ))}
          </ul>
        </Card>
        <Card as="section" padding="lg" className="shadow-md!">
          <h2 className="text-2xl">{t("about.whoTitle")}</h2>
          <ul className="mt-4 space-y-3">
            {GROUPS.map(({ key }) => (
              <li key={key} className="flex items-center gap-3">
                <Icon name="students" className="shrink-0 text-eyebrow" />
                {t(`groups.${key}.title`)}
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <Values />
      <section
        aria-labelledby="photos-title"
        className="container-page space-y-8 py-16 text-center"
      >
        <h2 id="photos-title" className="text-2xl md:text-4xl">
          {t("about.photosTitle")}
        </h2>
        <CirclePhotos />
        <Link href="/contact" className={buttonClasses({ size: "lg" })}>
          {t("about.contactCta")}
        </Link>
      </section>
    </>
  );
}
```
