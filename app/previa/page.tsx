import type { Metadata } from "next";
import { EventPageView } from "@/components/event-page";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { decodePreview } from "@/lib/events/preview";

type Props = { searchParams: Promise<{ d?: string | string[] }> };

const payloadOf = async (searchParams: Props["searchParams"]) => {
  const { d } = await searchParams;
  return Array.isArray(d) ? d[0] : d;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const event = decodePreview(await payloadOf(searchParams));
  return {
    title: event ? `Prévia: ${event.name} — Uhool` : "Prévia — Uhool",
    // A preview is never listed, whatever the site-wide setting
    robots: { index: false, follow: false },
  };
}

/**
 * Shows an unpublished event from the manager app's "Pré-visualizar" button.
 * The draft travels in the link (see lib/events/preview.ts).
 */
export default async function PreviewPage({ searchParams }: Props) {
  const event = decodePreview(await payloadOf(searchParams));
  if (event) return <EventPageView event={event} preview />;

  return (
    <>
      <SiteHeader />
      <main className="event-not-found container">
        <h1 className="section-title">Prévia indisponível</h1>
        <p className="event-card__text">
          Este link de pré-visualização está incompleto ou inválido. Volte ao
          Uhool e clique em &quot;Pré-visualizar&quot; de novo.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
