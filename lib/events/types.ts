import type { HeroBackground } from "./hero-background";

/**
 * The public view of an event, as the website receives it.
 *
 * Mirrors the server's `events`, `ticket_types` and `organizer_profiles`
 * tables (uhool-server/src/database/entities), minus private fields
 * (owner, capacity, sales figures). Dates are ISO 8601 strings.
 */
export type TicketAvailability = "on_sale" | "upcoming" | "sold_out";

export type PublicTicketType = {
  id: string;
  name: string;
  priceCents: number;
  /** When sales open, for tickets that are not on sale yet. */
  salesStartAt: string | null;
  availability: TicketAvailability;
};

export type PublicOrganizer = {
  name: string;
  description: string | null;
  /** Contact address for the "Entrar em contato" button. */
  email: string | null;
};

export type PublicEvent = {
  slug: string;
  name: string;
  category: string | null;
  visibility: "public" | "private";
  /** HTML from the manager app's rich text editor. Must arrive sanitized. */
  description: string | null;
  photoUrl: string | null;
  /** Hero background chosen by the organizer; null means the default. */
  heroBackground: HeroBackground | null;
  startsAt: string | null;
  endsAt: string | null;
  timeZone: string;
  isOnline: boolean;
  venueName: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  latitude: number | null;
  longitude: number | null;
  minimumAge: number | null;
  organizer: PublicOrganizer;
  ticketTypes: PublicTicketType[];
};
