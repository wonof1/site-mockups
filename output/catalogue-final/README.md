# Final catalogue media replacement

Product-only mockups replace the old captioned placeholder graphics. Garment construction references come from the existing supplier snapshot; colour-only cards use the same style's black garment reference. The built-in image tool adds the current brand treatment and renders each approved colour separately. These are digital mockups, not verified photographs of manufactured samples. Original shoot photographs remain unchanged.

The men's wordmark shorts use their existing clean product views instead of the layered compression outfit. The user confirmed WO1 = U01 and wordmark = U02. Their actual black shoot photos now appear directly on the product cards and in the galleries.

`prompts.json` records each SKU, construction reference and exact prompt. Selected exports live in `public/storefront/products/`.

`correction-prompts.json` records corrections made against the real samples: hem-positioned logos for men’s shorts and the large chest wordmark on U02. The export script prefers corrected images, and excludes black M03/U01/U02 renders where actual photos are available.

Validation: all 60 catalogue variants have complete served galleries with no placeholder or layered-short assets. Fifty garment-only WebP renders are served; real photographs lead the black M03/U01/U02 listings instead. The two tank logo treatments share one collection card but retain separate SKUs and product pages. Category active/hover states use bold text and no underline.
