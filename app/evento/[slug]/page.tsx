import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventPageView } from "@/components/event-page";
import { getPublicEvent } from "@/lib/events/api";
import { summarize } from "@/lib/events/format";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await getPublicEvent(slug);
  if (!event) return { title: "Evento não encontrado — Uhool" };

  const description = summarize(event);
  const path = `/evento/${event.slug}`;
  return {
    title: `${event.name} — Uhool`,
    description,
    alternates: { canonical: path },
    // Private events open by link but stay out of search results. Public
    // events inherit the site-wide setting from app/layout.tsx (the key must
    // be absent, not undefined, for that to happen).
    ...(event.visibility === "private" && {
      robots: { index: false, follow: false },
    }),
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: "Uhool",
      url: path,
      title: event.name,
      description,
      images: event.photoUrl ? [{ url: event.photoUrl }] : undefined,
    },
  };
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const event = await getPublicEvent(slug);
  if (!event) notFound();
  return <EventPageView event={event} />;
}
