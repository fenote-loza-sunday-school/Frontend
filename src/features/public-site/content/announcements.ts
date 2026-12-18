/**
 * School announcements shown in the home page "News & events" section, newest first.
 * Static until the backend offers CMS endpoints (docs/INTEGRATION.md → "Not defined yet").
 *
 * To add one, put a new entry at the top, e.g.:
 *   {
 *     id: "kiremt-2019-open",
 *     date: "2027-06-08",               // Gregorian YYYY-MM-DD; shown in the Ethiopian calendar
 *     title: { am: "…", en: "…" },
 *     body: { am: "…", en: "…" },
 *     href: "/register",                // optional "Read more" link
 *   },
 */
export interface Announcement {
  id: string;
  date: string;
  title: { am: string; en: string };
  body: { am: string; en: string };
  href?: string;
}

export const ANNOUNCEMENTS: ReadonlyArray<Announcement> = [];
