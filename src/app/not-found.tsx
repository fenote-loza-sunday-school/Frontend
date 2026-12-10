import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { buttonClasses } from "@/components/ui/button";

export default async function NotFound() {
  const t = await getTranslations("states");
  return (
    <main
      id="main"
      className="container-page flex min-h-dvh flex-col items-start justify-center gap-4 py-16"
    >
      <p className="text-4xl font-bold text-eyebrow">404</p>
      <h1 className="text-3xl">{t("notFoundTitle")}</h1>
      <p className="text-text-muted">{t("notFoundBody")}</p>
      <Link href="/" className={buttonClasses()}>
        {t("backHome")}
      </Link>
    </main>
  );
}
