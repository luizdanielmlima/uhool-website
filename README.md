# Uhool website

Static website for Uhool, in Brazilian Portuguese. Plain HTML and CSS, with no
JavaScript, dependencies or build step.

## Pages

| File | Page |
|---|---|
| `index.html` | "Em breve..." (coming soon) page: the centered logo on a black background |
| `start.html` | Landing page |

The coming soon page links to the landing page through an invisible strip along
its bottom edge. The link is also hidden from keyboard and screen reader users.
It is not access control: anyone who reads the source or knows the address can
open `start.html`.

## Viewing locally

Open `index.html` or `start.html` in a browser. An internet connection is needed
to load the fonts from Google Fonts; without it, a fallback font is used.

## Structure

```
index.html              Coming soon page
start.html              Landing page
css/styles.css          Styles for both pages
images/logo.svg         White logo
images/hero-stage.svg   Landing page hero illustration
```

## Landing page blocks

| Block | Class | Anchor |
|---|---|---|
| Header | `.header` | |
| Hero | `.hero` | `#top` |
| Tagline strip | `.marquee` | |
| Features | `.features` | `#recursos` |
| How it works | `.how-it-works` | `#como` |
| Create account banner | `.create-account-banner` | |
| Footer | `.footer` | |

## Styles

`css/styles.css` is ordered as variables, base, shared components, one section
per block (including the coming soon page) and responsive rules.

- **Naming:** `block__element` for parts of a block (`.hero__title`) and
  `block--modifier` for variants (`.btn--pink`).
- **Shared classes:** `.container`, `.logo`, `.section-title` and `.btn`
  (`.btn--accent`, `.btn--pink`, `.btn--small`).
- **Design tokens:** colors, fonts, border and main spacing values are CSS
  variables in `:root`.
- **Breakpoint:** at 860px and below, the three-column grids become one column
  and the tagline strip wraps.

## Before launch

- [ ] Remove `<meta name="robots" content="noindex, nofollow">` from each page
      that search engines should list. Both pages currently have it.
- [ ] Decide which page is served as `index.html`, and remove the hidden link if
      it is no longer needed. If the landing page is renamed, update the link.
- [ ] Set the real sign-up and login URLs in `start.html`. The `#criar` links
      only point to the hero button, and `#entrar` has no target.
