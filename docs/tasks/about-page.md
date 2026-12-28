# Task: the About page

**Status:** built; waiting for the school's text and photos.

- **Page file:** `src/app/(public)/about/page.tsx` (screen id `public.about`)
- **Design:** [Figma node 12:291](https://www.figma.com/design/6QloY7o3ZsCOmgHuQtAf9t/Fenote-loza-new-designs?node-id=12-291)
- **Text:** `about.*` in `src/i18n/locales/am.json` and `en.json`
- **Photos:** `src/features/public-site/content/about.ts`

## Differences from the Figma frame

- History is written in paragraphs instead of three cards (asked for by the school).
- The photo album cards at the end are left out (asked for by the school).
- The round photos change every 5 seconds, with a pause button (asked for by the school).
- The top of the page uses the shared `PageBanner`, like the other public pages.
- The "States" bar in the frame is a design note, so it is not on the page.

## To do

- [ ] Get the school's history and replace `about.history.pending`.
- [ ] Have the school confirm the text (including the English translation) and the photos.
