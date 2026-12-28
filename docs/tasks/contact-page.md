# Task: the Contact page

**Status:** built; waiting for the school's details.

- **Page file:** `src/app/(public)/contact/page.tsx` (screen id `public.contact`)
- **Design:** [Figma node 12:1677](https://www.figma.com/design/6QloY7o3ZsCOmgHuQtAf9t/Fenote-loza-new-designs?node-id=12-1677)
- **Text:** `contact.*` in `src/i18n/locales/am.json` and `en.json`
- **Address, hours, email and map link:** `src/features/public-site/content/contact.ts`

## Differences from the Figma frame

- The top of the page uses the shared `PageBanner`, like the other public pages.
- Social media links are kept below the map; they are not in the frame.
- Details the school has not sent yet say "coming soon".
- The map is a live Google map instead of the placeholder box (asked for by the school). It needs no
  API key. If the hosting layer sets a Content-Security-Policy, allow `frame-src https://www.google.com`.
- The "States" bar in the frame is a design note, so it is not on the page.

## To do

- [ ] Have the school confirm the church name (taken from the Google Maps pin).
- [ ] Get the address, email, office and hours, and fill in `content/contact.ts`.
- [ ] Get the YouTube, Instagram and TikTok links, and fill in `src/config/social-links.ts`.
- [ ] Have the school confirm the text, including the English translation.
