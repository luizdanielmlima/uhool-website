# Uhool website

Public website for Uhool, in Brazilian Portuguese: the marketing pages and the
public page of each event. Built with Next.js (App Router) and TypeScript. The
styles are one global stylesheet, with no CSS framework.

The event manager app is a separate project (`../uhool-client`).

## Running

Requires Node 24 and pnpm.

```sh
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build
pnpm start      # serve the production build
pnpm typecheck
```

## Routes

| Route | File | Page |
|---|---|---|
| `/` | `app/page.tsx` | "Em breve..." (coming soon) page |
| `/start` | `app/start/page.tsx` | Landing page |
| `/evento/[slug]` | `app/evento/[slug]/page.tsx` | Public page of one event |

`/index.html` and `/start.html`, the old static addresses, redirect to `/` and
`/start`.

The coming soon page links to the landing page through an invisible strip along
its bottom edge. It is not access control: anyone who knows the address can
open `/start`.

## Event pages

`/evento/[slug]` is rendered on the server, so link previews (WhatsApp,
Instagram) and search engines see the event's title, description, Open Graph
tags and a schema.org `Event` (JSON-LD).

Event data comes from `getPublicEvent(slug)` in `lib/events/api.ts`:

- While `EVENTS_API_URL` is unset, it reads the sample events in
  `lib/events/mock.ts`: try `/evento/festival-sol-nascente`.
- When it is set, it calls `GET {EVENTS_API_URL}/public/events/{slug}` on
  uhool-server, which should return a `PublicEvent` (`lib/events/types.ts`) or
  404. Responses are cached for 60 seconds and tagged `event:{slug}`.

Private events (`visibility: "private"`) can be opened by link but are always
`noindex`. The event description is rendered as HTML, so the API must return it
sanitized.

### Preview (`/previa`)

The manager app's "Pré-visualizar" button opens `/previa?d=<payload>`: the
draft event, base64url-encoded JSON in the link, rendered with the same layout
as `/evento/[slug]` plus a "pré-visualização" banner. Nothing is saved. The
format and its checks are in `lib/events/preview.ts`. Anyone can write such a
link, so every field is validated and size-limited, the description is shown as
escaped text, and the page is always `noindex`. The event photo is not included,
because it only exists in the organizer's browser until there is an API.

### Hero background

The organizer chooses the event hero's background (`heroBackground`):

- `{ type: "image-blur" }`: the event photo, blurred and darkened (the default).
  Without a photo, it falls back to pink.
- `{ type: "color", color }`: a solid color from the curated palette.
- `{ type: "pattern", pattern, color }`: one of 12 CSS patterns over a palette
  color.

The palette and patterns are defined once, in `lib/events/hero-background.ts`.
Each color sets its own text tone (light or dark), so text stays readable. Only
known ids are applied; unknown values fall back to the default. Run `pnpm dev`
and open `/dev/fundos` to see every combination. That page returns 404 in
production.

## Environment variables

| Variable | Default | Use |
|---|---|---|
| `NEXT_PUBLIC_APP_URL` | `https://uhool-client.onrender.com` | Manager app, for the "Entrar" and "Criar conta" links |
| `NEXT_PUBLIC_SITE_URL` | `https://www.uhool.com.br` | Canonical and Open Graph URLs |
| `EVENTS_API_URL` | unset (mock data) | uhool-server base URL |
| `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY` | unset (keyless embed) | Google Maps Embed API key for the event map; restrict it to the site's domains. See [docs/google-maps.md](docs/google-maps.md) |

## Structure

```
app/layout.tsx          Root layout: fonts, default metadata, global CSS
app/globals.css         All styles
app/page.tsx            Coming soon page
app/start/page.tsx      Landing page
app/evento/[slug]/      Event page and its 404 page
components/             Site header and footer
lib/site.ts             Site and app URLs
lib/events/             Event types, API client, mock data, formatters
public/images/          Logo and hero illustration
```

## Styles

`app/globals.css` is ordered as variables, base, shared components, one section
per block, and responsive rules.

- **Naming:** `block__element` for parts of a block (`.hero__title`) and
  `block--modifier` for variants (`.btn--pink`).
- **Shared classes:** `.container`, `.logo`, `.section-title` and `.btn`
  (`.btn--accent`, `.btn--pink`, `.btn--small`).
- **Design tokens:** colors, fonts, border and main spacing values are CSS
  variables in `:root`.
- **Breakpoint:** 860px.

## Deployment

The site runs as a Render web service defined in `render.yaml`, deployed from
`main`. GitHub Pages cannot run it, because event pages are rendered on request.

`www.uhool.com.br` is the service's custom domain, and Render redirects
`uhool.com.br` to it. DNS is at Registro.br (no AAAA records, since Render is
IPv4 only):

| Name    | Type  | Value                        |
| ------- | ----- | ---------------------------- |
| `www`   | CNAME | `uhool-website.onrender.com` |
| (apex)  | A     | `216.24.57.1`                |

## Before launch

- [ ] Remove `robots: { index: false, follow: false }` from `app/layout.tsx` so
      search engines can list the site and public events.
- [ ] Decide which page is served at `/`, and remove the hidden link if it is no
      longer needed.
