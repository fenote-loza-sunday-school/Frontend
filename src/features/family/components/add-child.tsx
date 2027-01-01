import Link from "next/link";
import { useTranslations } from "next-intl";
import { Badge, Card, Icon } from "@/components/ui";
import { ChildRegistrationForm } from "./child-registration-form";

/**
 * /family/children/new (Figma 12:2474): a signed-in parent adds another child.
 * The session has no phone number, so the parent card shows the name only.
 */
export function AddChild({ parentName }: { parentName: string }) {
  const t = useTranslations("addChild");
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        href="/family"
        className="inline-flex min-touch items-center gap-2 font-semibold text-link underline-offset-4 hover:underline"
      >
        <Icon name="chevronLeft" size={20} />
        {t("back")}
      </Link>

      <Card as="section" aria-labelledby="add-child-parent" className="bg-surface-muted">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 id="add-child-parent" className="text-sm font-bold text-link">
              {t("parentLabel")}
            </h2>
            <p className="font-bold text-text">{parentName}</p>
          </div>
          <Badge tone="success" className="px-3 py-1 text-sm">
            <Icon name="checkCircle" size={16} />
            {t("registered")}
          </Badge>
        </div>
      </Card>

      <header className="space-y-1">
        <h1 className="font-serif text-3xl font-bold text-heading">{t("title")}</h1>
        <p className="text-text-muted">{t("subtitle")}</p>
      </header>

      <ChildRegistrationForm parentName={parentName} childTitle={t("childTitle")} />
    </div>
  );
}
