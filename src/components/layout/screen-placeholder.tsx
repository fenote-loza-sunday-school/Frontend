import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { type ScreenId, getScreen } from "@/config/routes";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const FIGMA_FILE = "https://www.figma.com/design/6QloY7o3ZsCOmgHuQtAf9t/Fenote-loza-new-designs";
const figmaUrl = (node: string) => `${FIGMA_FILE}?node-id=${node.replace(":", "-")}`;

/** Every not-yet-built screen renders this: title + Figma node(s). Replace when building the screen. */
export async function ScreenPlaceholder({ id }: { id: ScreenId }) {
  const t = await getTranslations();
  const screen = getScreen(id);
  return (
    <section className="container-page py-10" aria-labelledby="screen-title">
      <Card padding="lg" className="flex flex-col gap-4">
        <Badge tone="warning" className="self-start">
          {t("placeholder.badge")}
        </Badge>
        <h1 id="screen-title" className="text-3xl">
          {t(`screens.${id}`)}
        </h1>
        <p className="text-text-muted">{t("placeholder.body")}</p>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
          {screen.figma.desktop ? (
            <>
              <dt className="font-semibold">{t("placeholder.figmaNode")}</dt>
              <dd>
                <a
                  href={figmaUrl(screen.figma.desktop)}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                  data-testid="figma-node"
                >
                  {screen.figma.desktop}
                </a>
              </dd>
            </>
          ) : null}
          {screen.figma.mobile ? (
            <>
              <dt className="font-semibold">{t("placeholder.figmaMobile")}</dt>
              <dd>
                <a
                  href={figmaUrl(screen.figma.mobile)}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                  data-testid="figma-node-mobile"
                >
                  {screen.figma.mobile}
                </a>
              </dd>
            </>
          ) : null}
          <dt className="font-semibold">{t("placeholder.feature")}</dt>
          <dd>
            <code>{`src/features/${screen.feature}`}</code>
          </dd>
        </dl>
      </Card>
    </section>
  );
}

/** `export const generateMetadata = screenMetadata("admin.dashboard")` in a page file. */
export function screenMetadata(id: ScreenId) {
  return async (): Promise<Metadata> => {
    const t = await getTranslations();
    return { title: t(`screens.${id}`) };
  };
}
