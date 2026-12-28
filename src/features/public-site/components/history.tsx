import { getTranslations } from "next-intl/server";

/** Paragraphs of `about.history`, in order. */
const PARAGRAPHS = ["today", "pending"] as const;

/**
 * About: the school's history as running text (the school asked for paragraphs, not the cards of
 * Figma 12:338). TODO(content): replace `pending` with the history once the school sends it.
 */
export async function History() {
  const t = await getTranslations("about.history");
  return (
    <section aria-labelledby="history-title" className="container-page py-14">
      <p className="text-xs font-medium tracking-wide text-eyebrow">{t("eyebrow")}</p>
      <h2 id="history-title" className="mt-1 text-2xl md:text-3xl">
        {t("title")}
      </h2>
      <div className="mt-5 max-w-prose space-y-4 leading-relaxed md:text-lg">
        {PARAGRAPHS.map((key) => (
          <p key={key}>{t(key)}</p>
        ))}
      </div>
    </section>
  );
}
