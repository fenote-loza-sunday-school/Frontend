/**
 * The school's address, hours and map link, shown at /contact (Figma 12:1677).
 * null = the school has not sent it yet; the page then says "coming soon".
 * The phone numbers are in src/config/help-lines.ts, the social media in src/config/social-links.ts.
 *
 * TODO(content): the church name is the one on the Google Maps pin; the school must confirm it and
 * send the details that are still null.
 */
export interface LocalText {
  am: string;
  en: string;
}

export interface ContactDetails {
  /** Name of the church the school belongs to. */
  church: LocalText | null;
  /** City, sub-city, woreda / street. */
  address: LocalText | null;
  email: string | null;
  /** Where the registrar's office is, e.g. its room number. */
  office: LocalText | null;
  hours: {
    /** Class hours, Meskerem – Ginbot. */
    bega: LocalText | null;
    /** Class days and hours, Sene – Pagume. */
    kiremt: LocalText | null;
    office: LocalText | null;
  };
  map: {
    /** https link that opens the school's location in a maps app. */
    url: string;
    /** The map shown inside the page (Google Maps → Share → Embed a map; no API key needed). */
    embedUrl: (lang: keyof LocalText) => string;
  } | null;
}

export const CONTACT: ContactDetails = {
  church: {
    am: "ቅዱስ ገብርኤል እና ቅድስት ኪዳነምህረት ቤተክርስቲያን",
    en: "St. Gabriel and St. Kidane Mihret Church",
  },
  address: null,
  email: null,
  office: null,
  hours: { bega: null, kiremt: null, office: null },
  map: {
    url: "https://maps.app.goo.gl/gJEKnxPhtdKWWQ5q8",
    // 2d/3d = longitude/latitude of the centre, 1s0x… = Google's id of the place, 3m2!1s = language.
    embedUrl: (lang) =>
      `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2000!2d38.8767522!3d9.0129493!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b9a71a2ee0b71%3A0xd698cd06d5a8a1c0!2sChurch!5e0!3m2!1s${lang}!2set`,
  },
};
