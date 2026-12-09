# Google Maps in Uhool: options

Uhool shows a map in two places:

- **Manager app** (uhool-client): step 3 of "Criar evento" (Localização), as a
  preview of the typed address.
- **Public event page** (this website): the "Local" card on `/evento/[slug]`
  and `/previa`.

There are three ways to do it. We use option 1 today, the code is ready for
option 2, and option 3 is planned for when the server API exists.

## Summary

| | 1. Keyless embed | 2. Maps Embed API | 3. Places Autocomplete |
|---|---|---|---|
| Status | **In use** | Ready: set a key | Not started |
| What it gives | A map of a text search | A map of a text search | Suggestions while typing, plus structured address and coordinates |
| API key | No | Yes | Yes |
| Cost | Free | Free, unlimited | Paid per use after a free monthly allowance |
| Official product | No | Yes | Yes |
| Work needed | None | Create a key, set two variables | Client field, server columns and API |

## 1. Keyless embed (in use)

An iframe pointing at:

```
https://maps.google.com/maps?q=<address>&z=15&hl=pt-BR&output=embed
```

- **Pros:** works with no Google account, key or setup, and costs nothing.
  Buyers see the same map the organizer saw.
- **Cons:** it is an undocumented address, not an official Google product.
  Google could change or block it at any time, with no notice.
- **Use it for:** development and testing. Replace it before launch.

## 2. Maps Embed API (recommended before launch)

The same kind of iframe, from Google's official
[Maps Embed API](https://developers.google.com/maps/documentation/embed/get-started):

```
https://www.google.com/maps/embed/v1/place?key=<KEY>&q=<address>&language=pt-BR
```

- **Pros:** documented and stable. Google offers it at no charge with unlimited
  use. It looks the same as option 1.
- **Cons:** needs a Google Cloud project and an API key. The key is visible in
  the page source, which is expected for this API: restricting it to our domains
  is what stops others from using it.

### How to switch

Both apps already build the map URL in one place, and use the official API as
soon as a key is set. No code change is needed.

1. In [Google Cloud Console](https://console.cloud.google.com/), create or pick
   a project and enable **Maps Embed API**. A billing account may be required to
   create the key, even though this API is free.
2. Create an API key and restrict it:
   - **Application restrictions:** websites ("Sites"). The creation dialog takes
     only one entry; add the rest afterwards in the key's page, under
     "Restrições de sites":

     ```
     https://*.uhool.com.br/*
     https://uhool.com.br/*
     https://uhool-website.onrender.com/*
     https://uhool-client.onrender.com/*
     http://localhost:3000/*
     http://localhost:5173/*
     ```

     `*.uhool.com.br` covers `www` and `app` but not the bare domain, hence the
     second line. Wildcard ports are not accepted, so each local port is listed.
     Remove the `onrender.com` lines once the apps move to `uhool.com.br`.
   - **API restrictions:** Maps Embed API only.
3. Set the key in both apps:

   | App | Variable | Where it is read |
   |---|---|---|
   | uhool-client | `VITE_GOOGLE_MAPS_EMBED_KEY` | `src/features/create-event/map-embed.ts` |
   | uhool-website | `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY` | `lib/maps.ts` |

   Locally, put them in each project's `.env.local`. On Render, add them to each
   service's environment.
4. Redeploy both apps with a fresh build. Both variables are fixed when the app
   is built, so restarting is not enough.

## 3. Places Autocomplete (planned)

Google's [Places Autocomplete](https://developers.google.com/maps/documentation/javascript/place-autocomplete-overview)
turns the "Onde o seu evento vai acontecer?" field into a search with
suggestions. The field's placeholder ("Busque pelo nome do local ou endereço")
already invites that.

- **Pros:**
  - The organizer picks a real place, so there are no typos or ambiguous
    addresses.
  - We get structured data instead of one line of free text: venue name,
    street address, city, state and coordinates. These fill the server's
    `venue_name`, `address`, `city`, `state`, `latitude` and `longitude`
    columns. It also replaces the guesswork in the client's `splitPlace`, which
    splits the typed text on " - ".
  - The public page's map can then use exact coordinates.
- **Cons:**
  - Paid per use after a free monthly allowance. Check
    [current pricing](https://mapsplatform.google.com/pricing/) before enabling
    it, and set a budget alert and quotas in Google Cloud.
  - Needs the Maps JavaScript API and Places API enabled, and a key restricted
    to the manager app's domains.
  - A bigger change: a new autocomplete field in the client, new fields in the
    draft, and a server API to store them.
- **When:** together with the server's event API, since the structured fields
  only pay off once they are stored.

## Privacy

Any of the three options loads content from Google, which may set cookies or
collect usage data in the visitor's browser. Mention Google Maps in the privacy
policy (Política de privacidade) before launch, as LGPD requires telling
visitors about third parties that receive their data.
