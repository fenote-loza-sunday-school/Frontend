import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { buttonClasses } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default async function UnauthorizedPage() {
  const t = await getTranslations("states");
  return (
    <Card padding="lg" className="mx-auto flex max-w-lg flex-col items-start gap-3">
      <h1 className="text-2xl">{t("unauthorizedTitle")}</h1>
      <p className="text-text-muted">{t("unauthorizedBody")}</p>
      <Link href="/login" className={buttonClasses()}>
        {t("backHome")}
      </Link>
    </Card>
  );
}
