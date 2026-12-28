import { PhotoBackdrop } from "@/components/ui/photo-backdrop";

/** Title band of the inner public pages: the church photo, with the title on a transparent panel. */
export function PageBanner({
  eyebrow,
  title,
  lead,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
}) {
  return (
    <header className="photo-frame border-b-4 border-highlight">
      <PhotoBackdrop src="/images/home-church.png" position="center 24%" sizes="100vw" preload />
      <div className="container-page flex min-h-96 items-end py-8">
        <div className="space-y-2 photo-panel">
          {eyebrow ? <p className="text-sm font-semibold text-eyebrow">{eyebrow}</p> : null}
          <h1 className="font-serif text-3xl font-bold text-heading md:text-4xl">{title}</h1>
          {lead ? <p className="max-w-prose">{lead}</p> : null}
        </div>
      </div>
    </header>
  );
}
