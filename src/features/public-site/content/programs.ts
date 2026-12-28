import type { IconName } from "@/components/ui/icon";
import type { GroupKey } from "@/config/groups";

/**
 * Programmes of the groups that have several (GROUPS → hasPrograms), shown at /programs/<group>.
 * Static until the backend offers CMS endpoints (docs/INTEGRATION.md → "Not defined yet").
 *
 * `available` drives the "available now / not available" tag and whether people can register.
 * TODO(content): DRAFT list based on the home page copy; the school must confirm names and status.
 */
export interface Program {
  id: string;
  group: GroupKey;
  icon: IconName;
  available: boolean;
  title: { am: string; en: string };
  body: { am: string; en: string };
}

const FAITH = {
  id: "faith",
  icon: "class",
  title: { am: "የመጽሐፍ ቅዱስና የሃይማኖት ትምህርት", en: "Bible and faith lessons" },
  body: {
    am: "የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የሃይማኖት ትምህርት።",
    en: "The teaching of the Ethiopian Orthodox Tewahedo Church.",
  },
} as const;
const HYMNS = {
  id: "hymns",
  icon: "star",
  title: { am: "መዝሙርና ጸሎት", en: "Hymns and prayer" },
  body: {
    am: "የቤተ ክርስቲያን መዝሙራትንና ጸሎትን በአንድነት መማር።",
    en: "Learning the hymns and prayers of the Church together.",
  },
} as const;
const TRADITION = {
  id: "tradition",
  icon: "church",
  title: { am: "የቤተ ክርስቲያን ትውፊትና ሥርዓት", en: "Church tradition and order" },
  body: {
    am: "የቤተ ክርስቲያንን ትውፊትና ሥርዓት ማወቅ።",
    en: "Getting to know the traditions and order of the Church.",
  },
} as const;

export const PROGRAMS: readonly Program[] = [
  { ...FAITH, group: "wetat", available: true },
  { ...HYMNS, group: "wetat", available: true },
  { ...TRADITION, group: "wetat", available: false },
  { ...FAITH, group: "golmasa", available: true },
  { ...TRADITION, group: "golmasa", available: false },
];

export function programsFor(group: GroupKey) {
  return PROGRAMS.filter((p) => p.group === group);
}

export function findProgram(group: GroupKey, id: string | null | undefined) {
  return PROGRAMS.find((p) => p.group === group && p.id === id);
}
