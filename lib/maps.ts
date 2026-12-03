/**
 * Optional key for Google's official Maps Embed API. Without it, the map uses
 * the keyless embed address, which works today but is not a documented
 * product. Restrict the key to this site's domains in Google Cloud. The
 * manager app has the same switch (uhool-client/src/features/create-event/
 * map-embed.ts).
 */
const EMBED_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY;

/** Address of an embeddable Google map centred on a place or address. */
export function mapEmbedUrl(query: string): string {
  const q = encodeURIComponent(query);
  return EMBED_KEY
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(EMBED_KEY)}&q=${q}&language=pt-BR`
    : `https://maps.google.com/maps?q=${q}&z=15&hl=pt-BR&output=embed`;
}
