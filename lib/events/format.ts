import type { PublicEvent } from "./types";

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatPrice(priceCents: number): string {
  return priceCents === 0 ? "Grátis" : currency.format(priceCents / 100);
}

/** e.g. "sábado, 16 de janeiro de 2027". */
export function formatDate(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone,
  }).format(new Date(iso));
}

/** e.g. "16:00". */
export function formatTime(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  }).format(new Date(iso));
}

/** e.g. "16 jan., 12:00". */
export function formatShortDateTime(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  }).format(new Date(iso));
}

/** "Praia do Forte, Florianópolis/SC" or "Evento online". */
export function formatPlace(event: PublicEvent): string {
  if (event.isOnline) return "Evento online";
  const cityState = [event.city, event.state].filter(Boolean).join("/");
  return [event.venueName, cityState].filter(Boolean).join(", ");
}

/** Plain-text summary for meta descriptions and link previews. */
export function summarize(event: PublicEvent): string {
  const parts = [
    event.startsAt ? formatDate(event.startsAt, event.timeZone) : null,
    formatPlace(event) || null,
  ].filter(Boolean);
  const text = (event.description ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const summary = [parts.join(" · "), text].filter(Boolean).join(". ");
  return summary.length > 160 ? `${summary.slice(0, 157)}...` : summary;
}

const shortDate = (iso: string, timeZone: string) =>
  new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone,
  }).format(new Date(iso));

/**
 * e.g. "31 de dez. de 2026 · 22:00 até 01 de jan. de 2027 · 04:00", or
 * "16 de jan. de 2027 · 16:00 até 23:00" when it ends on the same day.
 */
export function formatDateRange(event: PublicEvent): string | null {
  const { startsAt, endsAt, timeZone } = event;
  if (!startsAt) return null;
  const start = `${shortDate(startsAt, timeZone)} · ${formatTime(startsAt, timeZone)}`;
  if (!endsAt) return start;
  const sameDay = shortDate(startsAt, timeZone) === shortDate(endsAt, timeZone);
  const end = sameDay
    ? formatTime(endsAt, timeZone)
    : `${shortDate(endsAt, timeZone)} · ${formatTime(endsAt, timeZone)}`;
  return `${start} até ${end}`;
}

/** "Praia do Forte - Av. Beira Mar, 1000 - Florianópolis/SC". */
export function formatFullAddress(event: PublicEvent): string {
  const cityState = [event.city, event.state].filter(Boolean).join("/");
  return [event.venueName, event.address, cityState].filter(Boolean).join(" - ");
}
