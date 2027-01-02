import type { SVGProps } from "react";

/**
 * In-house stroke icon set (24×24, currentColor). Add an icon by adding a path
 * here; keep names semantic (what it means, not what it looks like).
 */
const PATHS = {
  dashboard: "M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z",
  students:
    "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0M17 11a2.5 2.5 0 1 0 0-5M17 14a5 5 0 0 1 4 6",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  teacher: "M4 5h16v10H4zM8 19h8M12 15v4M8 9l3 2 5-4",
  badge: "M5 4h14v16H5zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 16a4 4 0 0 1 8 0",
  attendance: "M5 4h14v16H5zM8 9l2 2 4-4M8 15h8",
  exam: "M6 3h9l3 3v15H6zM9 9h6M9 13h6M9 17h4",
  wallet: "M4 7h15v12H4zM4 7l2-3h11l2 3M15 13h2",
  archive: "M3 4h18v4H3zM5 8v12h14V8M10 12h4",
  chart: "M5 20V10M10 20V4M15 20v-7M20 20v-4",
  event: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M12 13v4M10 15h4",
  mail: "M3 6h18v12H3zM3 6l9 7 9-7",
  web: "M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  history: "M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4M12 8v4l3 2",
  settings:
    "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l2-1-2-4-2 .5-1.5-1L15 4h-4l-.5 2.5-1.5 1L7 7 5 11l2 1v0l-2 1 2 4 2-.5 1.5 1L11 20h4l.5-2.5 1.5-1 2 .5 2-4z",
  class: "M3 9l9-5 9 5-9 5zM7 11v5c2.5 2 7.5 2 10 0v-5",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
  home: "M3 11l9-7 9 7M5 9v11h14V9M10 20v-6h4v6",
  personAdd: "M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 20a7 7 0 0 1 12.5-4.3M19 14v6M16 17h6",
  person: "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  announcement:
    "M4 10v4h3l7 4V6l-7 4zM7 14v5h3v-3.3M17 9.5a3.5 3.5 0 0 1 0 5M19.5 7a7 7 0 0 1 0 10",
  menu: "M4 6h16M4 12h16M4 18h16",
  close: "M6 6l12 12M18 6L6 18",
  chevronLeft: "M15 6l-6 6 6 6",
  chevronRight: "M9 6l6 6-6 6",
  chevronDown: "M6 9l6 6 6-6",
  arrowRight: "M5 12h14M13 6l6 6-6 6",
  check: "M5 12l5 5 9-10",
  checkCircle: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12l3 3 5-6",
  alert: "M12 3l10 18H2zM12 10v5M12 18h.01",
  info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7h.01",
  language: "M4 5h9M8.5 3v2M6 5c1 4 3.5 6.5 7 8M11 5c-1 4-3.5 7-7 9M13 21l4-10 4 10M14.5 18h5",
  logout: "M14 4h5v16h-5M10 16l-4-4 4-4M6 12h11",
  sort: "M8 5v14M5 8l3-3 3 3M16 19V5M13 16l3 3 3-3",
  sortAsc: "M12 19V5M7 10l5-5 5 5",
  sortDesc: "M12 5v14M7 14l5 5 5-5",
  phone:
    "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  mapPin:
    "M12 21c-4.5-4.6-7-8-7-11a7 7 0 0 1 14 0c0 3-2.5 6.4-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 3",
  map: "M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14",
  externalLink: "M11 5H5v14h14v-6M14 4h6v6M20 4l-9 9",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4",
  inbox: "M3 13l3-8h12l3 8v6H3zM3 13h5l1 3h6l1-3h5",
  church: "M12 2v4M10 4h4M6 21V11l6-5 6 5v10M3 21h18M10 21v-5h4v5",
  themeLight:
    "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  themeDark: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z",
  themeSystem: "M3 5h18v11H3zM8 20h8M12 16v4",
  offline:
    "M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0M12 19h.01M3 3l18 18",
  refresh: "M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7",
  heart: "M12 20s-8-4.7-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.3 12 20 12 20z",
  pause: "M8 5v14M16 5v14",
  play: "M7 4l12 8-12 8z",
  flag: "M5 21V4h9l.5 2H20v10h-7l-.5-2H5",
  eye: "M2 12c2-4.5 5.7-7 10-7s8 2.5 10 7c-2 4.5-5.7 7-10 7s-8-2.5-10-7zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  telegram: "M21 4L3 11l6 2 2 6 3.5-4 4.5 3zM9 13l8-6",
  youtube:
    "M5 5.5h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2zM10 9l5 3-5 3z",
  instagram:
    "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17 7h.01",
  tiktok: "M13 3v12a4 4 0 1 1-4-4M13 3c.4 3 2.6 5 6 5",
} as const;

export type IconName = keyof typeof PATHS;
export const ICON_NAMES = Object.keys(PATHS) as IconName[];

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: IconName;
  size?: number;
  /** Provide a label only when the icon conveys meaning on its own. */
  label?: string;
}

export function Icon({ name, size = 20, label, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      {...props}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
