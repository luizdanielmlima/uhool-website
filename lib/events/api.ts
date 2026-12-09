import { cache } from "react";
import { mockEvents } from "./mock";
import type { PublicEvent } from "./types";

/**
 * Base URL of uhool-server. While it is unset, events come from the mock
 * data in ./mock.ts. This is the single switch point between the two.
 */
const API_URL = process.env.EVENTS_API_URL?.replace(/\/$/, "");

/** Seconds a cached event page stays fresh before it is fetched again. */
const REVALIDATE_SECONDS = 60;

async function fetchPublicEvent(slug: string): Promise<PublicEvent | null> {
  if (!API_URL) {
    return mockEvents.find((event) => event.slug === slug) ?? null;
  }

  const response = await fetch(
    `${API_URL}/public/events/${encodeURIComponent(slug)}`,
    { next: { revalidate: REVALIDATE_SECONDS, tags: [`event:${slug}`] } },
  );
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`Events API answered ${response.status} for "${slug}"`);
  }
  return (await response.json()) as PublicEvent;
}

/**
 * The published event with this slug, or null when there is none.
 * Wrapped in React's cache so the page and its metadata share one request.
 */
export const getPublicEvent = cache(fetchPublicEvent);
