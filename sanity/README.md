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

## Visit Store / digital business card

The business card is available at `/visit-card`; `/visit-store` redirects there.

Open `/studio` → **Site Content** → **Visit Store**. Edit the page copy, SEO,
company details, phone/WhatsApp/email/maps links, social links, department contacts,
logo, banner slides, gallery, PDF catalogue, registration and payment details.
The **Show payment section** switch controls payment visibility. Reorder images by
 dragging them in the Studio. The saved contact and UPI link use these same values.
When changing UPI details, upload the matching payment QR image as well.

Publish changes and allow about a minute for the website cache to refresh. Missing
fields retain the original content. Set image lists to `[]` to hide them; removing
an entire field restores its fallback. Enquiry delivery continues to use the site's
server-configured business recipients; the public contact email is separate.

To populate only missing Visit Store fields (including uploading existing local
images and catalogue), run `node scripts/seed-visit-store.mjs` with Node 22.18+ and
`SANITY_API_WRITE_TOKEN`. This preserves other page content and existing Visit Store
values, and also fills an existing draft so publishing it will retain the new section.
