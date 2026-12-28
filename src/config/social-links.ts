import type { IconName } from "@/components/ui/icon";

/**
 * The school's social media, shown on /contact. Add one entry per Telegram channel.
 * url: null = the school has not sent the link yet; the card then says "coming soon".
 */
export interface SocialLink {
  id: string;
  icon: IconName;
  name: { am: string; en: string };
  url: string | null;
}

// TODO(content): fill in the official links.
export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    id: "telegram",
    icon: "telegram",
    name: { am: "ቴሌግራም", en: "Telegram" },
    url: "https://t.me/Fenoteloza16",
  },
  { id: "youtube", icon: "youtube", name: { am: "ዩቲዩብ", en: "YouTube" }, url: null },
  { id: "instagram", icon: "instagram", name: { am: "ኢንስታግራም", en: "Instagram" }, url: null },
  { id: "tiktok", icon: "tiktok", name: { am: "ቲክቶክ", en: "TikTok" }, url: null },
];
