# Sanity Content Contract

This app can pull a single `siteContent` document from Sanity and merge it over the local fallback content in [lib/site-content.ts](/Users/mantra/global-power-tool/lib/site-content.ts).

## Environment variables

Set these in your runtime environment:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-01-01
SANITY_API_READ_TOKEN=optional-read-token
```

If the Sanity env vars are missing, the app uses the in-repo fallback content only.

## Document shape

Create a singleton document:

- `_type`: `siteContent`
- `_id`: `siteContent` (recommended)

The document can be partial. Any fields you omit will continue using the fallback content from the repo.

The easiest approach is to mirror the exported `fallbackSiteContent` object shape from `lib/site-content.ts`. Sanity image fields can be stored either as plain URLs or as standard Sanity image assets; the app resolves both.

## Suggested studio structure

Recommended top-level groups:

- `home`
- `products`
- `about`
- `makeInIndia`
- `contact`
- `dealers`
- `footer`

For Studio schema design, model arrays and objects to match the nested structure in `fallbackSiteContent`. That lets editors override only the sections they need without breaking the UI.
