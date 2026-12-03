import { parseHeroBackground } from "./hero-background";
import type { PublicEvent, PublicTicketType } from "./types";

/**
 * Preview links: the manager app (uhool-client) opens /previa?d=<payload> to
 * show an unpublished draft. The payload is base64url-encoded JSON, written by
 * uhool-client/src/features/create-event/preview-link.ts:
 *
 *   { v: 1, name, category?, startsAt?, endsAt?, online?, place?,
 *     description? (plain text), organizer?: { name?, description?, email? },
 *     tickets?: [{ name, priceCents }], heroBackground? }
 *
 * Anyone can write such a link, so every field is checked and size-limited
 * here, and the description is turned into escaped text, never HTML.
 */

/** Longer payloads are refused outright. */
const MAX_PAYLOAD_LENGTH = 16_000;
const MAX_TICKETS = 30;
const MAX_PRICE_CENTS = 100_000_000;

type Raw = Record<string, unknown>;

const isObject = (value: unknown): value is Raw =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** A trimmed string cut to `max` characters, or null. */
function text(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim().slice(0, max);
  return trimmed || null;
}

/** An ISO 8601 date-time that parses, or null. */
function dateTime(value: unknown): string | null {
  const candidate = text(value, 40);
  if (!candidate || Number.isNaN(Date.parse(candidate))) return null;
  return new Date(candidate).toISOString();
}

function email(value: unknown): string | null {
  const candidate = text(value, 254);
  return candidate && /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(candidate)
    ? candidate
    : null;
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** Plain text to safe HTML: one paragraph per line. */
function paragraphs(value: string): string {
  return value
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => `<p>${escapeHtml(line)}</p>`)
    .join("");
}

function tickets(value: unknown): PublicTicketType[] {
  if (!Array.isArray(value)) return [];
  return value.slice(0, MAX_TICKETS).flatMap((ticket, index) => {
    if (!isObject(ticket)) return [];
    const name = text(ticket.name, 120);
    const price = ticket.priceCents;
    if (
      !name ||
      !Number.isInteger(price) ||
      (price as number) < 0 ||
      (price as number) > MAX_PRICE_CENTS
    ) {
      return [];
    }
    return [
      {
        id: `previa-${index}`,
        name,
        priceCents: price as number,
        salesStartAt: null,
        availability: "on_sale" as const,
      },
    ];
  });
}

function decodeJson(encoded: string): unknown {
  if (encoded.length > MAX_PAYLOAD_LENGTH) return null;
  try {
    return JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
  } catch {
    return null;
  }
}

/** The draft in a preview link as an event, or null when it can't be read. */
export function decodePreview(encoded: string | undefined): PublicEvent | null {
  if (!encoded) return null;
  const payload = decodeJson(encoded);
  if (!isObject(payload) || payload.v !== 1) return null;

  const name = text(payload.name, 200);
  if (!name) return null;

  const online = payload.online === true;
  // "Parque da Cidade - Av. Brasil, 100, Campinas - SP": venue, then the rest
  const [venueName = null, ...rest] = online
    ? []
    : (text(payload.place, 300)?.split(" - ") ?? []);
  const description = text(payload.description, 5_000);
  const organizer = isObject(payload.organizer) ? payload.organizer : {};

  return {
    slug: "previa",
    name,
    category: text(payload.category, 60),
    visibility: "private",
    description: description ? paragraphs(description) : null,
    photoUrl: null,
    heroBackground: parseHeroBackground(payload.heroBackground),
    startsAt: dateTime(payload.startsAt),
    endsAt: dateTime(payload.endsAt),
    timeZone: "America/Sao_Paulo",
    isOnline: online,
    venueName,
    address: rest.join(" - ") || null,
    city: null,
    state: null,
    latitude: null,
    longitude: null,
    minimumAge: null,
    organizer: {
      name: text(organizer.name, 150) ?? "Organizador",
      description: text(organizer.description, 1_000),
      email: email(organizer.email),
    },
    ticketTypes: tickets(payload.tickets),
  };
}
