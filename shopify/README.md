# Shopify storefront

The live store is https://wonof1.com, hosted by Shopify. The existing React design is bundled into Shopify theme assets; it has no Next.js or Vercel server dependency in production.

## Build and maintain

- Run `npm run build:shopify` after changing the storefront source. This creates the browser bundle, CSS, and 19 pre-rendered route snippets under `theme/`.
- `runtime/router.tsx` adapts the original routes to native Shopify pages. The 18 catalogue pages are listed in `pages.json`; each uses the `wo1` template suffix.
- `media-inventory.json` lists the local media used by the storefront. `media-map.json` records their uploaded Shopify CDN URLs. Add new uploads to the map before rebuilding. Original Shopify product images remain on their existing CDN URLs.
- The image JSX adapter adds intrinsic dimensions from the media metadata in both server and browser rendering.
- `password/` is the source for the native Shopify password page. Shopify validates the password server-side; there is no password embedded in the bundle. Newsletter submissions use Shopify's native customer form. Earlier Kit subscribers remain in Kit; no subscriber migration or email campaign was performed.
- `legal-pages.json` contains the existing policies ported to Shopify pages, with the hosting and newsletter-provider descriptions updated for this deployment.

## Deployment

This is a partial theme overlay for the existing Horizon theme, ID `196341006658`. Update only these files; do not replace or delete unrelated theme files. In particular, the locale JSON files are **fragments** and must be merged with the existing theme locale objects. The existing password layout dependencies remain in Horizon. The native footer group has `show_powered_by` set to false.

Use the Shopify connected theme tools to stage the files, preview desktop/mobile, commit, and publish. The theme shell accepts at most 65,536 characters per call. For larger assets, append newline-aligned chunks with quoted heredocs; do not insert newlines inside JavaScript strings. Publishing the GitHub branch alone does not deploy Shopify.

The November 29, 2026 release was published from theme version `595fb1e085369e97be1e51aa835ebbec6c2178b7`. Password rejection and successful entry were checked on the live domain, together with product colours, gallery views, category navigation, and the size chart. Desktop homepage and shorts detail plus mobile women's collection were visually checked. No image-origin labels or explanatory image captions are shown to customers; provenance remains in source metadata.

## Buying is not enabled yet

The current 15 Shopify products are drafts with colour-only variants. Their supplier size and fulfillment mapping still needs completing. The storefront therefore displays “Coming soon.” It enables a purchase only when Shopify returns an available variant with both colour and size, in CAD, at the catalogue's expected price. Complete and verify Tapstitch mapping, product availability, and an end-to-end checkout before opening sales. The catalogue pages are not a substitute for publishing correctly configured Shopify product records.

## Validation

- `npm run typecheck`
- `node scripts/check-catalogue-media.mjs`
- `npm run build:shopify`
- Shopify Liquid validation against the full theme, merging its actual locales and retaining its existing dependency snippets. The recorded run passed all 28 authored Liquid/template files with performance warnings about externally hosted Google Fonts and static CDN image markup.
