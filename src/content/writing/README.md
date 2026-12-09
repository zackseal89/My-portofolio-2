# Adding a piece to the Writing page

There is no upload button, no admin panel, and no database. That is
deliberate: this whole site is static. To publish a new essay, article,
or book, add a `.md` file to this folder and redeploy.

This file (`README.md`) is ignored by the loader. Every other `.md` file
here becomes a card on `/writing` automatically.

## Format

Create a new file, e.g. `src/content/writing/nairobi-in-november.md`:

```
---
title: Nairobi in November
type: Essay
venue: Minor Testimonies
date: 2026-11-03
url: https://example.com/nairobi-in-november
---
One or two sentences on what the piece is actually about. This becomes
the blurb shown on the card. Keep it short.
```

## Field reference

- `title` (required): the piece's title. Files without a `title` are skipped.
- `type`: `Essay`, `Article`, or `Book`. Defaults to `Essay` if omitted or invalid.
- `venue`: where it was published (e.g. `Minor Testimonies`, a publisher name).
- `date`: `YYYY-MM-DD`. Pieces are sorted newest first.
- `url`: link to the piece. Leave it out if it isn't published anywhere yet;
  the card will render without a link.

The body of the file (everything after the second `---`) is the blurb.
No markdown rendering happens beyond plain text, keep it to a sentence or two.

## What happens at build time

`npm run build` prerenders every article to static HTML with its own title,
description, canonical URL, Open Graph tags and `BlogPosting` structured data,
and adds it to `sitemap.xml`, `rss.xml`, `llms.txt` and a Markdown twin at
`/writing/<slug>.md`. Nothing to configure per article, but two fields matter:

- `summary` becomes the search snippet and share text. Aim for 140 to 160 characters.
- `date` must be `YYYY-MM-DD`. It feeds the sitemap, the feed and the schema.

After adding or retitling an article, run `npm run og` once (needs ImageMagick)
to draw its share card into `public/og/`, then commit the image. Link to other
articles with site relative links such as `[text](/writing/other-slug)`.
