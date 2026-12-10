"use client";

// Developer tool, English only (excluded from the i18n literal-string rule). Still uses tokens only.
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  EmptyState,
  ErrorState,
  FormField,
  Icon,
  IconButton,
  ICON_NAMES,
  Input,
  Modal,
  Pagination,
  Radio,
  Select,
  Skeleton,
  Spinner,
  Table,
  Tabs,
  Textarea,
  useToast,
  type BadgeTone,
  type ButtonVariant,
  type SortState,
} from "@/components/ui";
import { BrandMark } from "@/components/layout/brand-mark";
import { ThemeSwitch } from "@/components/layout/theme-switch";
import { useTheme } from "@/providers/theme-provider";
import { AppError } from "@/lib/api/errors";
import { contrastRatio, wcagLevel } from "@/lib/utils/contrast";
import {
  CONTRAST_PAIRS,
  SEMANTIC_COLOR_TOKENS,
  SURFACES,
  type Surface,
} from "@/styles/token-audit";

const BUTTON_VARIANTS: ButtonVariant[] = [
  "primary",
  "highlight",
  "secondary",
  "ghost",
  "danger",
  "inverse",
];
const BADGE_TONES: BadgeTone[] = [
  "brand",
  "neutral",
  "highlight",
  "success",
  "warning",
  "danger",
  "info",
];
const TEXT_SIZES = ["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl"] as const;
const TEXT_CLASS: Record<(typeof TEXT_SIZES)[number], string> = {
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
  "3xl": "text-3xl",
  "4xl": "text-4xl",
};
const SPACING = [1, 2, 3, 4, 6, 8, 12, 16];
const SPACING_CLASS: Record<number, string> = {
  1: "w-1",
  2: "w-2",
  3: "w-3",
  4: "w-4",
  6: "w-6",
  8: "w-8",
  12: "w-12",
  16: "w-16",
};
const RADII = ["rounded-sm", "rounded-md", "rounded-lg", "rounded-full"];
const SHADOWS = ["shadow-xs", "shadow-sm", "shadow-md", "shadow-lg"];

type Row = { id: string; name: string; className: string; status: "present" | "absent" };
const ROWS: Row[] = [
  { id: "KG-2018-0001", name: "ሀና ተስፋዬ", className: "KG", status: "present" },
  { id: "G1-2018-0002", name: "ዮናስ አበበ", className: "G1", status: "absent" },
  { id: "G3-2017-0014", name: "ማርታ ገብሬ", className: "G3", status: "present" },
];

/** Reads resolved custom properties for one surface from a hidden probe element. */
function useSurfaceTokens(surface: Surface) {
  const probe = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  useEffect(() => {
    if (!probe.current) return;
    const style = getComputedStyle(probe.current);
    const next: Record<string, string> = {};
    for (const token of SEMANTIC_COLOR_TOKENS) next[token] = style.getPropertyValue(token).trim();
    setValues(next);
  }, [surface]);
  const probeEl = (
    <div ref={probe} data-surface={surface === "public" ? undefined : surface} hidden />
  );
  return { values, probeEl };
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="space-y-4 border-t border-border pt-8">
      <h2 id={`${id}-h`} className="font-serif text-2xl font-bold text-heading">
        {title}
      </h2>
      {children}
    </section>
  );
}

function ColorSection({ surface }: { surface: Surface }) {
  const { values, probeEl } = useSurfaceTokens(surface);
  const ready = Object.keys(values).length > 0;
  return (
    <div className="space-y-4">
      {probeEl}
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
        {SEMANTIC_COLOR_TOKENS.map((token) => (
          <li
            key={token}
            className="overflow-hidden rounded-md border border-border bg-surface text-xs"
          >
            <div className="h-12" style={{ background: `var(${token})` }} />
            <div className="p-2">
              <code className="block break-all">{token.replace("--color-", "")}</code>
              <span className="text-text-muted">{values[token]}</span>
            </div>
          </li>
        ))}
      </ul>
      <Table<(typeof CONTRAST_PAIRS)[number]>
        caption={`Contrast pairs on the ${surface} surface`}
        rowKey={([fg, bg]) => `${fg}|${bg}`}
        rows={[...CONTRAST_PAIRS]}
        loading={!ready}
        columns={[
          {
            key: "sample",
            header: "Sample",
            cell: ([fg, bg]) => (
              <span
                className="rounded-sm px-2 py-1 font-semibold"
                style={{ color: `var(${fg})`, background: `var(${bg})` }}
              >
                ሰላም Aa
              </span>
            ),
          },
          {
            key: "pair",
            header: "Pair",
            cell: ([fg, bg]) => <code className="text-xs">{`${fg} on ${bg}`}</code>,
          },
          {
            key: "ratio",
            header: "Ratio",
            align: "end",
            cell: ([fg, bg, min]) => {
              const f = values[fg];
              const b = values[bg];
              if (!f || !b) return "—";
              const ratio = contrastRatio(f, b);
              const level = wcagLevel(ratio);
              return (
                <Badge tone={ratio >= min ? "success" : "danger"}>
                  {ratio.toFixed(2)}:1 · {ratio >= min ? level : `needs ${min}`}
                </Badge>
              );
            },
          },
        ]}
      />
    </div>
  );
}

function PrimitivesDemo() {
  const toast = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<SortState>({ key: "name", direction: "asc" });

  return (
    <>
      <Section id="buttons" title="Button">
        {(["sm", "md", "lg"] as const).map((size) => (
          <div key={size} className="flex flex-wrap items-center gap-3">
            {BUTTON_VARIANTS.map((variant) => (
              <div
                key={variant}
                className={variant === "inverse" ? "rounded-md bg-chrome p-2" : undefined}
              >
                <Button variant={variant} size={size}>
                  {variant} {size}
                </Button>
              </div>
            ))}
          </div>
        ))}
        <div className="flex flex-wrap items-center gap-3">
          <Button loading>Loading</Button>
          <Button disabled>Disabled</Button>
          <Button variant="secondary">
            <Icon name="personAdd" size={16} /> With icon
          </Button>
          <IconButton icon="search" label="Search" />
          <IconButton icon="close" label="Close" variant="ghost" />
        </div>
      </Section>

      <Section id="forms" title="Form controls">
        <div className="grid gap-4 md:grid-cols-2">
          <FormField label="Student name" help="As written on the baptism certificate." required>
            <Input placeholder="ሀና ተስፋዬ" />
          </FormField>
          <FormField label="Phone" error="Enter a valid Ethiopian phone number.">
            <Input defaultValue="09123" inputMode="tel" />
          </FormField>
          <FormField label="Class">
            <Select
              defaultValue=""
              placeholder="Select…"
              options={[
                { value: "KG", label: "KG" },
                { value: "G1", label: "G1" },
              ]}
            />
          </FormField>
          <FormField label="Disabled input">
            <Input disabled defaultValue="Read only" />
          </FormField>
          <FormField label="Notes" className="md:col-span-2">
            <Textarea rows={3} />
          </FormField>
        </div>
        <fieldset className="flex flex-wrap gap-6">
          <legend className="mb-2 font-semibold text-heading">Choices</legend>
          <Checkbox label="Checkbox" description="With description" defaultChecked />
          <Checkbox label="Disabled" disabled />
          <Radio name="sg-radio" label="Radio A" defaultChecked />
          <Radio name="sg-radio" label="Radio B" />
        </fieldset>
      </Section>

      <Section id="display" title="Card, Badge, Avatar">
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <h3 className="font-semibold text-heading">Card</h3>
            <p className="text-text-muted">Default padding md.</p>
          </Card>
          <Card featured>
            <h3 className="font-semibold text-heading">Featured card</h3>
            <p className="text-text-muted">Gold border, home hub.</p>
          </Card>
          <Card padding="sm" className="bg-callout">
            <h3 className="font-semibold text-heading">Callout</h3>
            <p className="text-text">bg-callout surface.</p>
          </Card>
        </div>
        <div className="flex flex-wrap gap-2">
          {BADGE_TONES.map((tone) => (
            <Badge key={tone} tone={tone}>
              {tone}
            </Badge>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <Avatar name="ሀና ተስፋዬ" size="sm" />
          <Avatar name="Yonas Abebe" />
          <Avatar name="Marta Gebre" size="lg" />
          <BrandMark />
        </div>
      </Section>

      <Section id="navigation" title="Tabs, Pagination">
        <Tabs
          label="Example tabs"
          items={[
            { id: "a", label: "ዝርዝር", content: <p>First panel</p> },
            { id: "b", label: "Attendance", content: <p>Second panel</p> },
            { id: "c", label: "Exams", content: <p>Third panel</p> },
          ]}
        />
        <Pagination page={page} pageSize={20} total={137} onPageChange={setPage} />
      </Section>

      <Section id="table" title="Table">
        <Table<Row>
          caption="Students (example)"
          rows={ROWS}
          rowKey={(row) => row.id}
          sort={sort}
          onSortChange={setSort}
          columns={[
            {
              key: "id",
              header: "Student ID",
              sortable: true,
              cell: (row) => <code>{row.id}</code>,
            },
            { key: "name", header: "Name", sortable: true, cell: (row) => row.name },
            { key: "class", header: "Class", cell: (row) => row.className },
            {
              key: "status",
              header: "Status",
              align: "end",
              cell: (row) => (
                <Badge tone={row.status === "present" ? "success" : "danger"}>{row.status}</Badge>
              ),
            },
          ]}
        />
        <Table<Row>
          caption="Loading table"
          rows={[]}
          rowKey={(row) => row.id}
          loading
          columns={[{ key: "name", header: "Name", cell: (r) => r.name }]}
        />
      </Section>

      <Section id="feedback" title="Feedback & states">
        <div className="flex flex-wrap items-center gap-3">
          <Spinner label="Loading" />
          <Button
            variant="secondary"
            onClick={() => toast({ message: "Saved successfully", tone: "success" })}
          >
            Success toast
          </Button>
          <Button
            variant="secondary"
            onClick={() => toast({ message: "Could not save", tone: "danger" })}
          >
            Error toast
          </Button>
          <Button onClick={() => setModalOpen(true)}>Open modal</Button>
        </div>
        <div className="space-y-2">
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-24 w-full" />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <EmptyState
            title="No students yet"
            body="Students appear here after registration."
            icon="students"
          />
          <ErrorState error={new AppError({ kind: "network" })} onRetry={() => undefined} />
        </div>
        <Modal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Confirm attendance"
          description="Mark 24 students present for today?"
          footer={
            <>
              <Button variant="ghost" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setModalOpen(false)}>Confirm</Button>
            </>
          }
        >
          <p>Modal body content.</p>
        </Modal>
      </Section>

      <Section id="icons" title={`Icons (${ICON_NAMES.length})`}>
        <ul className="grid grid-cols-4 gap-3 md:grid-cols-8">
          {ICON_NAMES.map((name) => (
            <li
              key={name}
              className="flex flex-col items-center gap-1 rounded-md border border-border p-2 text-xs"
            >
              <Icon name={name} size={24} />
              <code>{name}</code>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

export function Styleguide() {
  const [surface, setSurface] = useState<Surface>("public");
  const { resolved } = useTheme();
  return (
    <div
      data-surface={surface === "public" ? undefined : surface}
      className="min-h-dvh bg-bg text-text"
    >
      <main className="container-page space-y-10 py-10">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-eyebrow uppercase">Fenote Loza v2 · dev only</p>
          <h1 className="font-serif text-4xl font-bold text-heading">Styleguide</h1>
          <p className="max-w-prose text-text-muted">
            Tokens live in <code>src/styles/tokens.css</code>; surfaces in{" "}
            <code>src/styles/themes/light.css</code>. Switch the surface to preview every primitive
            in the public, family portal, staff and hymns palettes, in light and dark.
          </p>
          <ThemeSwitch variant="surface" />
          <FormField label="Surface" className="max-w-xs">
            <Select
              value={surface}
              onChange={(e) => setSurface(e.target.value as Surface)}
              options={SURFACES.map((s) => ({ value: s, label: s }))}
            />
          </FormField>
        </header>

        <Section id="colors" title="Semantic colours & WCAG contrast">
          <ColorSection key={`${surface}-${resolved}`} surface={surface} />
        </Section>

        <Section id="type" title="Typography">
          {TEXT_SIZES.map((size) => (
            <p key={size} className={TEXT_CLASS[size]}>
              <code className="mr-3 text-xs text-text-muted">{size}</code>
              ፍኖተ ሎዛ ሰንበት ትምህርት ቤት · Sunday school
            </p>
          ))}
          <p className="font-serif text-2xl font-bold text-heading">Serif heading · ርዕስ</p>
          <p className="font-mono text-sm">Mono · KG-2018-0001</p>
        </Section>

        <Section id="spacing" title="Spacing, radius, shadow">
          <div className="space-y-2">
            {SPACING.map((n) => (
              <div key={n} className="flex items-center gap-3 text-xs">
                <code className="w-10">{n}</code>
                <div className={`${SPACING_CLASS[n]} h-4 rounded-sm bg-action`} />
                <span className="text-text-muted">{n * 4}px</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-4">
            {RADII.map((r) => (
              <div
                key={r}
                className={`flex h-20 w-28 items-center justify-center border border-border-strong bg-surface text-xs ${r}`}
              >
                {r}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-4">
            {SHADOWS.map((s) => (
              <div
                key={s}
                className={`flex h-20 w-28 items-center justify-center rounded-md bg-surface text-xs ${s}`}
              >
                {s}
              </div>
            ))}
          </div>
        </Section>

        <PrimitivesDemo />
      </main>
    </div>
  );
}
