# Women's catalogue model previews

The final selection follows the user's correction: a few modelled looks, with existing product-only imagery for other colours. No additional model generations are queued.

## Served selection

- W01 Royal Blue: athletic tee, front/back in the product gallery.
- W04 Black: WO1 cross-back tank, front/back in the product gallery.
- W06 Black: full-zip jacket, front/back in the product gallery.
- Black WO1 boxy tee: front/back editorial on the women's department and T-shirts pages. Not assigned to U01/U02 without identifying the sample's supplier blank.

Only these eight optimised WebP views are exported to `public/storefront/womens/`. `src/components/storefront/womens-media.json` deliberately contains three colour variants, not every colour. All other women's colours keep the existing Shopify product images.

## Sources and generation

Built-in image generation was used. `prompts.json` records the women's prompts; `boxy-prompts.json` records the boxy variants. The source model references are IMG_0010.JPG.jpeg (front), IMG_0008.JPG.jpeg (back), and IMG_0009.JPG.jpeg (side) in `/Users/kepler/Desktop/wo1 photoshoot/womens/`. Original photographs were not changed or deleted.

The boxy references prioritise the main shoot folder's edited JPEGs: DSF6537/DSF6603 for the WO1 tee and DSF6685/DSF6691 for the wordmark tee. No RAW files were used. The women's garment references came from the existing Shopify snapshot and were checked against the Tapstitch product links in the merchandising brief.

The full colour batch had largely rendered before the user narrowed the scope. Unselected pairs remain here as working outputs, not public storefront assets. The initial draft and any `v2` files are iterations, not additional products. The extra crop corrections were stopped when the user changed the scope.

## Limits

These are AI-generated styling previews, not photographs of manufactured samples or exact fit simulations. Identity was guided by the real model's references; exact pixel preservation is not claimed. Women's logo placements are proposed because the supplied garment references do not establish final placement. The storefront labels every served generated view as an outfit preview.

The brief's W03/W04 tanks share a blank but have different logo treatments. They were not merged. U01/U02 are different supplier references; no sample-to-SKU mapping was invented. The wordmark and WO1 boxy mockups are named by visible treatment, not guessed SKU.
