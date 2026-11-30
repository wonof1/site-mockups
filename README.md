# Won of One storefront

Use Node.js 22 or newer. Run `npm ci` and `npm run dev`, then open [the storefront](http://127.0.0.1:3101/). Use `npm run build` followed by `npm start` for a production preview.

The active Next.js pages render `src/components/storefront/Storefront.tsx`. The [men’s](http://127.0.0.1:3101/men) and [women’s](http://127.0.0.1:3101/women) departments share the two unisex styles. The approved CAD prices and Shopify product snapshot are in `src/components/storefront/launch-styles.ts`. The homepage rail, department pages, and product routes all use the same launch assortment.

## Tapstitch image cross-reference

Use the SKU and retail name from the merchandising brief for product pages. The Drive folders use production names. Front and back PNGs with the same colour name form a pair.

| Tapstitch folder | Product in the retail brief | Image mapping |
| --- | --- | --- |
| Mens / Tops / Athletic | M01 · Men’s Athletic T-Shirt | Black, White and Light Gray match directly. Blue is the dark Navy Blue tee. Light Blue is an optional colour in the brief. |
| Mens / Bottoms / Athletic / 1 | M02 · Men’s Athletic Shorts — WON OF ONE | Black, Army Green and Khaki carry the full wordmark on the front hem. Gray is optional. M03 has a separate WO1 logo treatment. |
| Mens / Tops / Casual | U01 · Boxy T-Shirt — WO1 | The user confirmed the WO1 chest-logo sample is U01 and the large-wordmark sample is U02. Drive labels the colours Black, Navy Blue, Dark Gray, Dull Red, Dark Green, Gray Blue and Brown. The brief lists both U01 (RT0070) and U02 (UT0001), each with Black, White, Dark Blue and Charcoal. |

## Shopify checkout

The preview works without credentials. To enable checkout for launch, configure the server environment variable `SHOPIFY_STOREFRONT_ACCESS_TOKEN` with a Storefront API public access token for the Won of One store. Publish the products to the appropriate sales channels, including the Online Store for cart permalinks. Keep product handles and colour option values in sync with the snapshot.

Product pages offer sizes returned by Shopify for the selected colour when the variant is available and its Canadian price matches the displayed price. Buy now opens Shopify Checkout with one unit of that size and colour. Draft styles display Coming soon.

Run `npm run typecheck` and `npm run build` to check changes. Motion attribution is in MOTION-LICENSE.txt and font licensing is in public/fonts/.

## Instagram section

The storefront displays six curated posts from @wo1_padel, saved on October 1, 2026. Post links and local thumbnail paths live in src/components/storefront/instagram.json; images live in public/storefront/instagram. These are real posts, not a live API feed. Automatic refresh requires an authorized Instagram integration. No access tokens or third-party widget scripts are included.

Photo labels combine the supplier snapshot in `launch-styles.ts` with per-image shoot metadata in `shoot-media.ts`. Galleries identify actual back views explicitly and label placeholders or colour previews per image. Layered shorts photos explain which garment is being sold. Sources and remaining photography gaps are recorded in `docs/shoot-media-sources.md`. The branding notes that tell the WON OF ONE and WO1 styles apart (M02/M03, W03/W04) live in `catalog.ts`.

Product-image transitions run in the browser and respect reduced-motion settings. Modified clicks retain normal link behavior, and scrolling or keyboard input cancels an active transition.

Catalogue media coverage: `node scripts/check-catalogue-media.mjs`. The storefront no longer serves captioned placeholders or text-only colour cards. Product-only AI renders remain labelled as digital previews. Boxy shoot photos are attached directly to their confirmed listings.
