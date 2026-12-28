/**
 * School news: the /news list, the /news/<id> article and the home "News & events" section
 * all read this list, so every item gets the same layout. Newest first.
 * Static until the backend offers CMS endpoints (docs/INTEGRATION.md → "Not defined yet").
 *
 * To add news, copy an entry to the top and fill in the same fields. Photos go in public/images/.
 */
export interface Announcement {
  /** Used in the address (/news/<id>): lowercase English letters, digits and dashes; unique. */
  id: string;
  /** Gregorian YYYY-MM-DD; shown in the Ethiopian calendar. */
  date: string;
  /** Optional photo under /public; the church photo is used without one. */
  image?: string;
  title: { am: string; en: string };
  /** One or two sentences for the card. */
  summary: { am: string; en: string };
  /** The article, one string per paragraph. */
  body: { am: readonly string[]; en: readonly string[] };
}

export const DEFAULT_NEWS_IMAGE = "/images/home-church.png";

export const ANNOUNCEMENTS: ReadonlyArray<Announcement> = [
  {
    id: "new-website",
    date: "2026-12-25",
    title: { am: "አዲሱ ድረ ገጻችን", en: "Our new website" },
    summary: {
      am: "የፍኖተ ሎዛ ሰንበት ትምህርት ቤት አዲስ ድረ ገጽ።",
      en: "The new website of Fenote Loza Sunday School.",
    },
    body: {
      am: [
        "በዚህ ድረ ገጽ ስለ ሰንበት ትምህርት ቤታችን መረጃ ያገኛሉ፤ ስለ ምዝገባም ማወቅ ይችላሉ።",
        "የትምህርት ቤቱ ዜናና ማስታወቂያዎችም በዚህ ገጽ ይወጣሉ።",
      ],
      en: [
        "Here you can read about our Sunday school and find out how to register.",
        "School news and notices will also be published on this page.",
      ],
    },
  },
];

export function findAnnouncement(id: string) {
  return ANNOUNCEMENTS.find((a) => a.id === id);
}
