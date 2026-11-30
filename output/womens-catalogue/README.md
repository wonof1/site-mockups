# Women's catalogue model previews

The final selection follows the user's correction: a few modelled looks, with completed garment-only renders for other colours. No additional model generations are queued.

## Served selection

- W01 Royal Blue: athletic tee, front/back in the product gallery.
- W04 Black: WO1 cross-back tank, front/back in the product gallery.
- W06 Black: full-zip jacket, front/back in the product gallery.
- Black WO1 boxy tee: front/back preview in the confirmed U01 product gallery. The user confirmed U01 = WO1 and U02 = wordmark.

Only these eight optimised WebP views are exported to `public/storefront/womens/`. `src/components/storefront/womens-media.json` deliberately contains three colour variants, not every colour. All women’s colours now have finished garment-only renders from `output/catalogue-final/`; these replace the old Shopify placeholder graphics. Only the selected variants also include model views.

## Sources and generation

Built-in image generation was used. `prompts.json` records the women's prompts; `boxy-prompts.json` records the boxy variants. The source model references are IMG_0010.JPG.jpeg (front), IMG_0008.JPG.jpeg (back), and IMG_0009.JPG.jpeg (side) in `/Users/kepler/Desktop/wo1 photoshoot/womens/`. Original photographs were not changed or deleted.

The boxy references prioritise the main shoot folder's edited JPEGs: DSF6537/DSF6603 for the WO1 tee and DSF6685/DSF6691 for the wordmark tee. No RAW files were used. The women's garment references came from the existing Shopify snapshot and were checked against the Tapstitch product links in the merchandising brief.

The full colour batch had largely rendered before the user narrowed the scope. Unselected pairs remain here as working outputs, not public storefront assets. The initial draft and any `v2` files are iterations, not additional products. The extra crop corrections were stopped when the user changed the scope.

## Limits

These are AI-generated styling previews, not photographs of manufactured samples or exact fit simulations. Identity was guided by the real model's references; exact pixel preservation is not claimed. Women's logo placements are proposed because the supplied garment references do not establish final placement. The storefront labels every served generated view as an outfit preview.

The brief's W03/W04 tanks share a blank but have different logo treatments. They were not merged. The user confirmed the boxy sample mapping: U01 is WO1 and U02 is the large wordmark. Their actual black shoot photos now lead the respective product galleries.
