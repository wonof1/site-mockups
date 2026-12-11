# Shopify storefront

The live store is https://wonof1.com, hosted by Shopify. The existing React design is bundled into Shopify theme assets; it has no Next.js or Vercel server dependency in production.

## Build and maintain

- Run `npm run build:shopify` after changing the storefront source. This creates the browser bundle, CSS, and 19 pre-rendered route snippets under `theme/`.
- `runtime/router.tsx` adapts the original routes to native Shopify pages. The 18 catalogue pages are listed in `pages.json`; each uses the `wo1` template suffix.
- `media-inventory.json` lists the local media used by the storefront. `media-map.json` records their uploaded Shopify CDN URLs. Add new uploads to the map before rebuilding. Original Shopify product images remain on their existing CDN URLs.
- The image JSX adapter adds intrinsic dimensions from the media metadata in both server and browser rendering.
- `password/` is the source for the native Shopify password page. Shopify validates the password server-side; there is no password embedded in the bundle. The page leads with Shopify's native password form as an always-visible early access code field. Below it, a secondary email form submits to the existing Kit form (9810222) for visitors without a code. No subscriber migration or email campaign was performed.
- `legal-pages.json` is the source for the Privacy Policy and Terms pages on Shopify (`/pages/privacy` and `/pages/terms`). They cover the storefront, early access, the email list and its first-order offer, orders, shipping, and refunds for faulty, damaged or wrong items. Updating this file does not change the live pages; copy the body into the matching Shopify page.

## Deployment

This is a partial theme overlay for the Horizon theme. The live copy is "Horizon (side-on rail)", ID `196768497986`, published on 2026-12-02. Earlier live themes, "Horizon (wide popup)" (`196767220034`), "Horizon (signup popup)" (`196690018626`), "Horizon (cart drawer)" (`196713709890`), "Horizon (Christmas banner)" (`196689887554`), "Horizon (rail + cart)" (`196689199426`), "Horizon (fit guide)" (`196670619970`), "Horizon (product page)" (`196665540930`) and "Horizon (expanded rail)" (`196664131906`), and the original Horizon theme (`196341006658`) are kept unpublished as fallbacks. Update only these files; do not replace or delete unrelated theme files. In particular, the locale JSON files are **fragments** and must be merged with the existing theme locale objects. The existing password layout dependencies remain in Horizon. The native footer group has `show_powered_by` set to false.

Use the Shopify connected theme tools to stage the files, preview desktop/mobile, commit, and publish. The theme shell accepts at most 65,536 characters per call. For larger assets, append newline-aligned chunks with quoted heredocs; do not insert newlines inside JavaScript strings. Publishing the GitHub branch alone does not deploy Shopify.

Large files can also be deployed without chunking: push the build to GitHub (the repo is public), duplicate the live theme, then call `themeFilesUpsert` on the unpublished copy with `body: {type: URL}` pointing at the pinned `raw.githubusercontent.com` commit URLs. Check the files with `md5sum` in the theme shell before publishing. The connector can only publish themes it created with its own tools, so a duplicated theme has to be published from Shopify admin.

Media comes in the same way: `fileCreate` accepts public URLs for images. Videos uploaded as `VIDEO` must go through staged uploads and are transcoded; the rail clips are uploaded as `FILE` instead, so Shopify serves the original all-intra encoding with range requests, which keeps scrubbing responsive.

The latest commerce release uses native `/products/<handle>` URLs with the `product.wo1` template. Existing `/pages/shop-*` URLs still render. The product name and category presentation is shared between the rendered pages and browser bundle. Customer imagery has no provenance or retouching labels.

## Buying and fulfillment

The 15 products are active on Online Store, with 297 supplier-size/colour variants. Each was initialized to 50 available units at the merchant's existing stock location, as requested. This is a merchant-set selling allowance, not a verified Tapstitch warehouse count. Variant prices, SKUs and colour media are stored in Shopify Admin; do not regenerate them from the theme.

The Shopify runtime fetches current availability and enables Add to cart only for matching CAD-priced colour/size variants. The branded native Liquid cart supports quantity changes, removal, discount totals and Shopify checkout. Checkout keeps Shopify's standard interface. The password gate remains enabled.

Live checks covered adding a size M tee, updating its quantity from one to two, removing the test line, opening checkout, and percentage, BOGO and free-shipping discount calculations. No order was placed, payment submitted, or newsletter subscription created.

### Shipping status

Canada uses Shopify's market-based shipping (Markets → Canada → Shipping), priced from Tapstitch's own Canada rates plus 15%:

- **Standard** (Tapstitch Special Line): 1.15 × (C$5.44 + C$1.08 per 100 g of parcel weight), free from C$200, estimated 10–17 days.
- **Express** (Tapstitch International Express): 1.15 × (C$47.08 up to 0.5 kg, C$55.61 up to 1 kg, then +C$10.32 per extra 0.5 kg), estimated 6–12 days.

Both options ship from Shop location and ODMPOD. The rates are weight bands, so every variant carries a weight set just under its Tapstitch 100 g price step (for example tee 0.165 kg, compression shorts 0.095 kg, quarter-zip 0.695 kg). New products need a weight before they price correctly. When creating bands through the API, each band must start 0.0001 kg after the previous one ends.

The cart page shows no free-shipping message; the threshold only appears as a free Standard rate at checkout.

International checkout is **not enabled end to end**: those new shipping options have no stock origin attached. The supplier ships from China, while the current merchant and Tapstitch/ODMPOD locations report Canada. Automatic approval review blocked attaching the Canadian stock origin and blocked creating an unverified China fulfillment location. Resolve the supplier location/mapping before claiming international delivery is available. Shopify also warns that Tapstitch may not work with the newer Markets shipping configuration.

Supplier product pages and the shipping calculator show fabric GSM and first/additional-item shipping estimates, not verified garment shipping weights. Do not enter GSM as product mass or use Canadian carrier quotes for China fulfillment. Tapstitch order synchronization and warehouse weights remain unverified; flat customer-facing rates do not establish that connection.

## Validation

- `npm run typecheck`
- `node scripts/check-catalogue-media.mjs`
- `npm run build:shopify`
- Shopify Liquid validation against the full theme, merging its actual locales and retaining its existing dependency snippets. The recorded run passed all 28 authored Liquid/template files with performance warnings about externally hosted Google Fonts and static CDN image markup.

## PostHog analytics

The Shopify custom pixel sends page views, product views, confirmed cart additions, checkout starts and completed checkouts to the Won of One PostHog project (639134). Filter events by `source = shopify_storefront`. The pixel uses Shopify's anonymous client ID and analytics permission. Only public catalogue paths and selected commerce fields are sent. The public project token can ingest events and grants no read access.

1. In Shopify Admin, open **Settings → Customer events**. Add a custom pixel named **WO1 PostHog**, or update the existing pixel with that name. Paste the contents of [posthog.js](customer-events/posthog.js). Set **Customer privacy → Permission** to **Required** and select **Analytics**. Save and connect the pixel.
2. To capture links that change the catalogue without reloading, upload `assets/wo1-route-events.js` from the theme overlay and add its script tag from `layout/wo1.liquid` to the corresponding live layout after `content_for_header`. Preserve the live JS and CSS filenames when applying this one-line change.
3. Use Shopify Pixel Helper in a fresh browser session. With analytics allowed, open a collection, visit a product through a catalogue link, add an available size and open checkout. In PostHog Live events, confirm the page paths, product handle, variant and checkout start. With analytics declined, verify that the pixel sends no requests. A completed checkout can be verified with a Shopify test order.
