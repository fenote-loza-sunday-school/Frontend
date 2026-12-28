/**
 * The round photos of the About page. Each circle has a fixed name (i18n `about.circles.<key>`)
 * and moves through its own photos. To add one: put the file in public/images/about/ and add a line.
 *
 * TODO(content): the photos come from the Figma frame (12:291); the school must confirm or replace them.
 */
export interface CirclePhoto {
  src: string;
  /** CSS object-position: which part stays visible in the round crop. */
  position?: string;
}

export const CIRCLES: ReadonlyArray<{
  key: "church" | "school" | "service";
  photos: readonly CirclePhoto[];
}> = [
  {
    key: "church",
    photos: [
      { src: "/images/about/circle-church.png", position: "60% center" },
      { src: "/images/about/album-church.jpg", position: "60% center" },
      { src: "/images/home-church.png", position: "center 25%" },
    ],
  },
  {
    key: "school",
    photos: [
      { src: "/images/about/circle-school.png" },
      { src: "/images/about/album-bible.jpg" },
      { src: "/images/home-hero.png", position: "72% center" },
    ],
  },
  {
    key: "service",
    photos: [
      { src: "/images/about/circle-service.png" },
      { src: "/images/about/album-begena.jpg" },
      { src: "/images/about/service-candles.png" },
    ],
  },
];
