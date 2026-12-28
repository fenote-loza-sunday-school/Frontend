/**
 * Tasks for the Figma file "Fenote-loza-new-designs", as GitHub issues.
 * Paths, roles and Figma nodes come from src/config/routes.ts.
 *
 *   node docs/tasks/figma-issues.mjs            preview: rewrites figma-tasks.md, sends nothing
 *   node docs/tasks/figma-issues.mjs --csv      writes figma-tasks.csv for Jira's CSV import
 *   node docs/tasks/figma-issues.mjs --create   creates the issues (needs GITHUB_TOKEN)
 *
 * GITHUB_TOKEN: a token for this repo with "Issues: read and write". Never commit it.
 * Safe to re-run: a task whose title already exists as an issue is skipped.
 */
import { writeFileSync } from "node:fs";
import { SCREENS } from "../../src/config/routes.ts";

const REPO = "fenote-loza-sunday-school/Frontend";
const FIGMA = "https://www.figma.com/design/6QloY7o3ZsCOmgHuQtAf9t/Fenote-loza-new-designs";
const figmaLink = (node) => `[${node}](${FIGMA}?node-id=${node.replace(":", "-")})`;

const HAS_API = "Proposed endpoints and mocks already exist";
const NO_API = "Not defined yet";

/** [screen ids, title, priority, known scope, API status, API details] */
const screenTasks = [
  // Public
  [
    ["public.about"],
    "Build the About page",
    "P1",
    "Draft text (`about.*` in the locale files) and shared sections (`PageBanner`, `Values`, `CirclePhotos`) exist on `feat/public-site-redesign`. Compare them with the frame, and have the school confirm the text and photos.",
    "None needed",
    "static content",
  ],
  [
    ["public.curriculum"],
    "Build the Programs & curriculum page",
    "P2",
    "Reuse the class list and age ranges in `src/config/classes.ts`. Agree with the school how this page differs from `/programs/[group]`.",
    "None needed",
    "static content",
  ],
  [
    ["public.hymns"],
    "Build the Hymns page",
    "P2",
    'Keep the `data-surface="hymns"` wrapper that is already on the page.',
    NO_API,
    "public hymns content",
  ],
  [
    ["public.newsEvents"],
    "Build the News & events page",
    "P2",
    "Agree how it relates to `/news`, which already lists announcements. Show event dates in the Ethiopian calendar.",
    NO_API,
    "public events; news is static in `content/announcements.ts` for now",
  ],
  [
    ["public.gallery"],
    "Build the Gallery page",
    "P2",
    "Every photo needs alt text in both languages, and the school's approval to publish.",
    NO_API,
    "public gallery content",
  ],
  // Auth
  [
    ["auth.forgotFamily", "auth.forgotStaff"],
    "Build the password recovery screens (family and staff)",
    "P1",
    "Two screens. Error messages must not reveal whether an account exists.",
    NO_API,
    "recovery request and reset. The backend must first decide how families, who sign in by phone, prove who they are",
  ],
  // Portal
  [
    ["family.home"],
    "Build the Family home page",
    "P1",
    "The landing page after a parent or student signs in. The home page design promises results, attendance, payments and the QR ID card here.",
    "Partly defined",
    "`GET /students` exists; results and payments do not",
  ],
  [
    ["family.addChild"],
    "Build the Add a child page",
    "P1",
    "Reuse `ChildRegistrationForm`, which `/register` already uses.",
    HAS_API,
    "`POST /registrations`",
  ],
  [
    ["family.student"],
    "Build the Student page",
    "P1",
    "Student profile for the family portal.",
    "Partly defined",
    "`GET /students/{id}` exists; results and per-student attendance do not",
  ],
  [
    ["family.idCard"],
    "Build the Student ID card page",
    "P2",
    "Shows the permanent student number and a QR code. Must print cleanly. Agree what the QR code contains with the backend team; avoid personal data in it.",
    "Partly defined",
    "`GET /students/{id}` exists; the QR payload does not",
  ],
  // Admin
  [
    ["admin.students"],
    "Build the admin Students page",
    "P1",
    "The dashboard describes this area as the student list and class transfer. Check how the frame differs from Student list (`/admin/students/list`).",
    "Partly defined",
    "`GET /students` exists; class transfer does not",
  ],
  [
    ["admin.studentList"],
    "Build the admin Student list page",
    "P1",
    "Search, sorting and pagination, using the shared table and pagination components.",
    HAS_API,
    "`GET /students`",
  ],
  [
    ["admin.classes"],
    "Build the Years & classes page",
    "P1",
    "Academic years, seasons and the six classes (KG to G5).",
    "Partly defined",
    "`GET /classes` exists; academic years and editing do not",
  ],
  [
    ["admin.teachers"],
    "Build the Teachers page",
    "P2",
    "Teacher list.",
    NO_API,
    "staff list, create and update",
  ],
  [
    ["admin.staffAssignment"],
    "Build the Staff assignment page",
    "P2",
    "Assign teachers and coordinators to classes.",
    NO_API,
    "staff list and class assignments",
  ],
  [
    ["admin.attendance"],
    "Build the Attendance report page",
    "P1",
    "Attendance across all classes.",
    "Partly defined",
    "`GET /attendance` covers one class and date; a report across classes does not exist",
  ],
  [
    ["admin.messages"],
    "Build the Messages page",
    "P2",
    "Inbox, and sending to a class or to parents.",
    NO_API,
    "inbox and sending",
  ],
  [
    ["admin.finance"],
    "Build the Finance page",
    "P2",
    "Income and expense records. Validate payment data with zod.",
    NO_API,
    "fees, payments, receipts and expenses",
  ],
  [
    ["admin.schedules"],
    "Build the Schedules & events page",
    "P2",
    "Calendar based on Ethiopian dates; reuse `src/lib/date`.",
    NO_API,
    "events and class schedules",
  ],
  [
    ["admin.property"],
    "Build the Property page",
    "P3",
    "Register of the school's property.",
    NO_API,
    "items and assignments",
  ],
  [
    ["admin.reports"],
    "Build the Reports page",
    "P3",
    "Summary reports and exports.",
    NO_API,
    "aggregated reports and exports",
  ],
  [
    ["admin.cms"],
    "Build the Website content page",
    "P2",
    "Manages the public site's content in Amharic and English. Confirm the content types from the frame.",
    NO_API,
    "content editing, publishing and image upload",
  ],
  // Teacher
  [
    ["teacher.dashboard"],
    "Build the Teacher dashboard",
    "P1",
    "The landing page after a teacher signs in.",
    NO_API,
    "teacher summary",
  ],
  [
    ["teacher.classes"],
    "Build the My classes page",
    "P1",
    "Classes assigned to the signed-in teacher, and their attendance. The home page design mentions QR attendance; confirm whether it belongs here.",
    "Partly defined",
    "`GET /classes` and `/attendance` exist; filtering by teacher does not",
  ],
  [
    ["teacher.exams"],
    "Build the Exams & results page",
    "P2",
    "Exams and score entry.",
    NO_API,
    "exams, scores and report cards",
  ],
  // Coordinator
  [
    ["coordinator.dashboard"],
    "Build the Coordinator dashboard",
    "P2",
    "The landing page after a coordinator signs in.",
    NO_API,
    "coordinator summary",
  ],
  [
    ["coordinator.monthlyReport"],
    "Build the Monthly report page",
    "P2",
    "Confirm from the frame whether coordinators fill the report in or only read it.",
    NO_API,
    "monthly reports",
  ],
  [
    ["coordinator.teacherEvaluation"],
    "Build the Teacher evaluation page",
    "P3",
    "Agree who may read an evaluation; the backend must enforce it.",
    NO_API,
    "evaluations",
  ],
  // Super admin
  [
    ["superAdmin.dashboard"],
    "Build the Super admin dashboard",
    "P2",
    "The landing page after a super admin signs in. Reuse the admin dashboard components.",
    NO_API,
    "super admin summary",
  ],
  [
    ["superAdmin.staffRoles"],
    "Build the Staff & roles page",
    "P2",
    "Assign and remove staff roles, with confirmation. Use the role names in `src/lib/auth/roles.ts`.",
    NO_API,
    "staff accounts and role assignment",
  ],
  [
    ["superAdmin.activityLog"],
    "Build the Activity log page",
    "P3",
    "Read-only log.",
    NO_API,
    "audit entries",
  ],
  [
    ["superAdmin.settings"],
    "Build the Settings page",
    "P3",
    "School-wide settings.",
    NO_API,
    "organisation settings",
  ],
  // Mobile
  [
    ["staffMobile.attendance"],
    "Build the mobile Attendance screen",
    "P1",
    "Quick marking on a phone. A failed save must be visible and easy to retry.",
    HAS_API,
    "`GET` and `PUT /attendance`, `GET /classes`",
  ],
  [
    ["staffMobile.dashboard"],
    "Build the mobile staff Dashboard screen",
    "P2",
    "Reuse the desktop dashboard's data.",
    "Partly defined",
    "`GET /dashboard/admin` exists; other roles have no summary",
  ],
  [
    ["staffMobile.students"],
    "Build the mobile Students screen",
    "P2",
    "Reuse the Student list's data and search.",
    HAS_API,
    "`GET /students`",
  ],
];

const AREA = { public: "Public site", auth: "Sign-in and accounts", portal: "Family portal" };
function areaOf(screen) {
  if (AREA[screen.group]) return AREA[screen.group];
  if (screen.path.startsWith("/m/")) return "Staff mobile";
  return {
    admin: "Admin",
    teacher: "Teacher",
    coordinator: "Coordinator",
    "super-admin": "Super admin",
  }[screen.path.split("/")[1]];
}
const findScreen = (id) => {
  const screen = SCREENS.find((s) => s.id === id);
  if (!screen) throw new Error(`Unknown screen ${id}`);
  return screen;
};
const nodesOf = (s) =>
  Object.entries(s.figma)
    .map(([kind, node]) => `${figmaLink(node)} (${kind})`)
    .join(", ");
const checklist = (items) => items.map((i) => `- [ ] ${i}`).join("\n");

const DESIGN = "Save the Figma frames in the repo and check the colour palette";
const API = "Agree the missing API contracts with the backend team";

const general = [
  {
    title: DESIGN,
    area: "Groundwork",
    priority: "P1",
    body: `Only two frames (home 114:2 and admin dashboard 42:2) are saved in \`design/figma/\`. The Figma plan allows very few API calls, so developers need the rest saved too.

## To do
${checklist([
  "Export a screenshot of every frame listed in `src/config/routes.ts` to `design/figma/<node>/`. A manual export from Figma works without the API limit.",
  "Add short notes per frame: structure, text, states and interactions.",
  `Compare the "Color Palette" page (${figmaLink("125:2")}) with \`src/styles/tokens.css\` and list the differences.`,
  "Check the Figma file for frames that are missing from `routes.ts`, and for open comments.",
  "Add missing details to the screen issues.",
])}`,
  },
  {
    title: API,
    area: "Groundwork",
    priority: "P1",
    body: `Several screens have no agreed endpoints. See "Not defined yet" in \`docs/INTEGRATION.md\`.

## To do
${checklist([
  "Confirm the endpoints, error format and session cookie already proposed",
  "Password recovery",
  "Dashboards for teachers, coordinators and super admins",
  "Exams and results",
  "Finance and family payments",
  "Schedules and events",
  "Staff, roles and class assignment",
  "Messages",
  "Public content and content editing",
  "Reports, monthly reports and teacher evaluations",
  "Property",
  "Settings and activity log",
])}

## Done when
- Each agreed endpoint is in \`docs/INTEGRATION.md\` and \`src/lib/api/endpoints.ts\`, with a zod schema and a mock.`,
  },
  {
    title: "Compare the screens already built with Figma",
    area: "Groundwork",
    priority: "P2",
    body: `These screens are built, but should be checked against their frames. Some differences are deliberate, such as the home page section order chosen by the school; record those instead of changing them.

## To do
${checklist(
  [
    "public.home",
    "public.contact",
    "public.newsList",
    "public.newsDetail",
    "auth.login",
    "auth.register",
    "admin.dashboard",
  ].map((id) => {
    const s = findScreen(id);
    return `\`${s.path}\`: ${nodesOf(s)}`;
  }),
)}`,
  },
  {
    title: "Collect the public site content from the school",
    area: "Groundwork",
    priority: "P1",
    body: `## To do
${checklist([
  "Official Telegram, YouTube, Instagram and TikTok links (`src/config/social-links.ts`)",
  "Names and availability of the youth and adult programmes (`content/programs.ts`)",
  "Dates for the home page advertisement effect (`content/advertisement.ts`)",
  "About page text and photos",
  "Curriculum text",
  "Hymns that may be published",
  "Gallery photos, with permission to publish them, especially where children appear",
])}

The \`content/\` files are in \`src/features/public-site/\`. Some of these files are on \`feat/public-site-redesign\` until it is merged.`,
  },
];

const screens = screenTasks.map(([ids, title, priority, scope, apiStatus, apiDetail]) => {
  const list = ids.map(findScreen);
  const blockers = [
    DESIGN,
    ...(apiStatus === NO_API || apiStatus === "Partly defined" ? [API] : []),
  ];
  return {
    title,
    area: areaOf(list[0]),
    priority,
    apiStatus,
    screens: list,
    blockers,
    body: `${list.length > 1 ? "These screens show" : "This screen shows"} the "In progress" placeholder today.

| Route | Figma | Roles |
| --- | --- | --- |
${list.map((s) => `| \`${s.path}\` | ${nodesOf(s)} | ${s.roles?.join(", ") ?? "everyone"} |`).join("\n")}

**Scope:** ${scope}

**API:** ${apiStatus}: ${apiDetail}.

## To do
${checklist([
  "Review the Figma frame and add any missing requirements here",
  ...(apiStatus === "None needed"
    ? []
    : ["Use the agreed endpoints, or build on mocks and mark new ones `TODO(backend)`"]),
  "Replace the placeholder, using the shared components and design tokens",
  "Add all text to `am.json` and `en.json`",
  ...(apiStatus === "None needed" ? [] : ["Handle the loading, empty, error and success states"]),
  "Add tests",
])}

## Done when
- It matches the frame, or the differences are agreed here.
- It works in Amharic and English, on phone and desktop, in light and dark themes.
- It has no serious accessibility violations.
${list[0].roles ? "- Only the roles above can open it.\n" : ""}- \`pnpm check\` passes.`,
  };
});

const tasks = [...general, ...screens];

function writeOverview() {
  const areas = [...new Set(tasks.map((t) => t.area))];
  const rows = (area) =>
    tasks
      .filter((t) => t.area === area)
      .map((t) => {
        const routes = t.screens?.map((s) => `\`${s.path}\``).join("<br>") ?? "";
        const nodes = t.screens?.map(nodesOf).join("<br>") ?? "";
        return `| ${t.title} | ${t.priority} | ${routes} | ${nodes} | ${t.apiStatus ?? ""} |`;
      });
  writeFileSync(
    new URL("./figma-tasks.md", import.meta.url),
    `# Tasks from the Figma designs

Generated by \`node docs/tasks/figma-issues.mjs\`; edit that file, not this one.

${tasks.length} tasks, covering ${screens.flatMap((t) => t.screens).length} screens that are still placeholders. The full text of each task is in the script.

Priorities are a suggestion: **P1** first, **P2** next, **P3** later.

${areas.map((a) => `## ${a}\n\n| Task | Priority | Route | Figma | API |\n| --- | --- | --- | --- | --- |\n${rows(a).join("\n")}`).join("\n\n")}
`,
  );
}

/** Markdown to Jira wiki markup, which Jira's CSV import expects. */
function toJira(markdown) {
  return markdown
    .replace(/^\| Route .*$/m, "|| Route || Figma || Roles ||")
    .replace(/^\| --- .*\n/m, "")
    .replace(/^## /gm, "h2. ")
    .replace(/^- (\[ \] )?/gm, "* ")
    .replace(/\*\*(.+?)\*\*/g, "*$1*")
    .replace(/\[([^\]]+)\]\((https[^)]+)\)/g, "[$1|$2]")
    .replace(/`([^`]+)`/g, (_, code) => `{{${code.replace(/[[\]{}]/g, "\\$&")}}}`);
}

function writeCsv() {
  const priority = { P1: "High", P2: "Medium", P3: "Low" };
  const cell = (value) => `"${value.replaceAll('"', '""')}"`;
  const rows = tasks.map((t) => {
    const depends = t.blockers ? `\n\n*Depends on:* ${t.blockers.join("; ")}` : "";
    const label = t.area.toLowerCase().replaceAll(" ", "-");
    return [t.title, "Task", priority[t.priority], label, "", toJira(t.body) + depends];
  });
  const header = ["Summary", "Issue Type", "Priority", "Labels", "Assignee", "Description"];
  const csv = [header, ...rows].map((row) => row.map(cell).join(",")).join("\r\n");
  writeFileSync(new URL("./figma-tasks.csv", import.meta.url), `${csv}\r\n`);
  console.log(`${rows.length} tasks written to docs/tasks/figma-tasks.csv.`);
}

async function github(path, options = {}) {
  const response = await fetch(`https://api.github.com/repos/${REPO}${path}`, {
    ...options,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      "User-Agent": "figma-issues-script",
    },
  });
  if (!response.ok) throw new Error(`GitHub ${response.status}: ${await response.text()}`);
  return response.json();
}

async function createIssues() {
  if (!process.env.GITHUB_TOKEN) throw new Error("Set GITHUB_TOKEN first.");
  const numbers = new Map();
  for (let page = 1; ; page++) {
    const batch = await github(`/issues?state=all&per_page=100&page=${page}`);
    for (const i of batch) if (!i.pull_request) numbers.set(i.title, i.number);
    if (batch.length < 100) break;
  }
  for (const task of tasks) {
    if (numbers.has(task.title)) {
      console.log(`skip    #${numbers.get(task.title)} ${task.title}`);
      continue;
    }
    const blocked = task.blockers
      ? `\n\n**Depends on:** ${task.blockers.map((b) => `#${numbers.get(b)}`).join(", ")}`
      : "";
    const issue = await github("/issues", {
      method: "POST",
      body: JSON.stringify({
        title: task.title,
        body: task.body + blocked,
        labels: [`area: ${task.area.toLowerCase()}`, `priority: ${task.priority}`],
      }),
    });
    numbers.set(task.title, issue.number);
    console.log(`created #${issue.number} ${task.title}`);
    await new Promise((resolve) => setTimeout(resolve, 1500)); // GitHub limits rapid creation
  }
}

if (process.argv.includes("--create")) {
  await createIssues();
} else if (process.argv.includes("--csv")) {
  writeCsv();
} else {
  writeOverview();
  if (process.argv.includes("--full"))
    for (const t of tasks) console.log(`# ${t.title}\n\n${t.body}\n`);
  console.log(
    `${tasks.length} tasks written to docs/tasks/figma-tasks.md. Nothing was sent to GitHub.`,
  );
}
