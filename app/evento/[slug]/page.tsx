import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getPublicEvent } from "@/lib/events/api";
import { ShareButton } from "@/components/share-button";
import {
  formatDateRange,
  formatFullAddress,
  formatPrice,
  formatShortDateTime,
  summarize,
} from "@/lib/events/format";
import { resolveHeroBackground } from "@/lib/events/hero-background";
import { CANCELLATION_POLICY } from "@/lib/events/policy";
import type { PublicEvent, PublicTicketType } from "@/lib/events/types";
import { APP_URL, SITE_URL } from "@/lib/site";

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

/** schema.org Event, so search engines can show the event's date and prices. */
function eventJsonLd(event: PublicEvent) {
  const url = `${SITE_URL}/evento/${event.slug}`;
  const prices = event.ticketTypes.map((ticket) => ticket.priceCents / 100);
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.name,
    description: summarize(event),
    url,
    startDate: event.startsAt ?? undefined,
    endDate: event.endsAt ?? undefined,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: event.isOnline
      ? "https://schema.org/OnlineEventAttendanceMode"
      : "https://schema.org/OfflineEventAttendanceMode",
    image: event.photoUrl ? [event.photoUrl] : undefined,
    location: event.isOnline
      ? { "@type": "VirtualLocation", url }
      : {
          "@type": "Place",
          name: event.venueName ?? undefined,
          address: {
            "@type": "PostalAddress",
            streetAddress: event.address ?? undefined,
            addressLocality: event.city ?? undefined,
            addressRegion: event.state ?? undefined,
            addressCountry: "BR",
          },
        },
    organizer: { "@type": "Organization", name: event.organizer.name },
    offers:
      prices.length > 0
        ? {
            "@type": "AggregateOffer",
            priceCurrency: "BRL",
            lowPrice: Math.min(...prices),
            highPrice: Math.max(...prices),
            url,
            availability: event.ticketTypes.some(
              (ticket) => ticket.availability === "on_sale",
            )
              ? "https://schema.org/InStock"
              : "https://schema.org/SoldOut",
          }
        : undefined,
  };
}

function ticketStatus(ticket: PublicTicketType, timeZone: string): string {
  switch (ticket.availability) {
    case "on_sale":
      return "À venda";
    case "sold_out":
      return "Esgotado";
    case "upcoming":
      return ticket.salesStartAt
        ? `Vendas a partir de ${formatShortDateTime(ticket.salesStartAt, timeZone)}`
        : "Em breve";
  }
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const event = await getPublicEvent(slug);
  if (!event) notFound();

  const pageUrl = `${SITE_URL}/evento/${event.slug}`;
  const dateRange = formatDateRange(event);
  const fullAddress = event.isOnline ? "Evento online" : formatFullAddress(event);
  const mapQuery =
    event.latitude !== null && event.longitude !== null
      ? `${event.latitude},${event.longitude}`
      : fullAddress;
  const showMap = !event.isOnline && Boolean(mapQuery);
  const hero = resolveHeroBackground(event.heroBackground, Boolean(event.photoUrl));

  return (
    <>
      <SiteHeader />

      <main className="event">
        <script
          type="application/ld+json"
          // "<" is escaped so the event's text cannot close the script tag.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(eventJsonLd(event)).replace(/</g, "\\" + "u003c"),
          }}
        />

        <section
          className={`event-hero event-hero--text-${hero.textTone}${hero.lightOutline ? " event-hero--outline-light" : ""}`}
          style={hero.style}
        >
          {hero.blurredImage && event.photoUrl && (
            <div
              className="event-hero__backdrop"
              style={{ backgroundImage: `url("${event.photoUrl}")` }}
              aria-hidden="true"
            />
          )}
          <div className="event-hero__inner">
            <div className="event-hero__content">
              {event.category && (
                <p className="hero__eyebrow">{event.category}</p>
              )}
              <h1 className="event-hero__title">{event.name}</h1>
              <ul className="event-hero__facts">
                {dateRange && <li>{dateRange}</li>}
                {fullAddress && (
                  <li>
                    {fullAddress}
                    {showMap && (
                      <>
                        <br />
                        <a className="event-hero__map-link" href="#local">
                          Ver no mapa
                        </a>
                      </>
                    )}
                  </li>
                )}
                {event.minimumAge !== null && (
                  <li>Proibido para menores de {event.minimumAge} anos</li>
                )}
              </ul>
              <a className="btn btn--accent" href="#ingressos">
                COMPRAR INGRESSOS
              </a>
            </div>

            <div className="event-hero__media">
              <div className="event-hero__card">
                <img
                  className="event-hero__image"
                  src={event.photoUrl ?? "/images/hero-stage.svg"}
                  alt={
                    event.photoUrl
                      ? `Imagem de divulgação de ${event.name}`
                      : ""
                  }
                />
              </div>
              <ShareButton title={event.name} url={pageUrl} />
            </div>
          </div>
        </section>

        <div className="event__body">
          <section className="event-card" id="ingressos">
            <h2 className="event-card__title">Ingressos</h2>
            <ul className="event-tickets__list">
              {event.ticketTypes.map((ticket) => (
                <li
                  className={`event-tickets__item event-tickets__item--${ticket.availability}`}
                  key={ticket.id}
                >
                  <span className="event-tickets__name">{ticket.name}</span>
                  <span className="event-tickets__price">
                    {formatPrice(ticket.priceCents)}
                  </span>
                  <span className="event-tickets__status">
                    {ticketStatus(ticket, event.timeZone)}
                  </span>
                </li>
              ))}
            </ul>
            <p className="event-card__note">A compra online chega em breve.</p>
          </section>

          {event.description && (
            <section className="event-card">
              <h2 className="event-card__title">Sobre o evento</h2>
              <div
                className="event-card__rich-text"
                // Rich text from the manager app; the API must sanitize it.
                dangerouslySetInnerHTML={{ __html: event.description }}
              />
            </section>
          )}

          <section className="event-card">
            <h2 className="event-card__title">Política do evento</h2>
            <h3 className="event-card__subtitle">{CANCELLATION_POLICY.title}</h3>
            <p className="event-card__text">{CANCELLATION_POLICY.text}</p>
          </section>

          {showMap && (
            <section className="event-card" id="local">
              <h2 className="event-card__title">Local</h2>
              <p className="event-card__text">{fullAddress}</p>
              <iframe
                className="event-card__map"
                title={`Mapa: ${fullAddress}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=15&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </section>
          )}

          <section className="event-card">
            <h2 className="event-card__title">Organizador</h2>
            <p className="event-card__name">{event.organizer.name}</p>
            {event.organizer.description && (
              <p className="event-card__text">{event.organizer.description}</p>
            )}
            {event.organizer.email && (
              <a
                className="btn btn--pink"
                href={`mailto:${event.organizer.email}?subject=${encodeURIComponent(event.name)}`}
              >
                ENTRAR EM CONTATO
              </a>
            )}
          </section>

          <nav className="event__links" aria-label="Links do evento">
            <a href={`${APP_URL}/termos`}>Termos de uso da plataforma</a>
          </nav>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
