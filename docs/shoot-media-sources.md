# Shoot imagery and hanging rail

The local storefront uses the M01 athletic tee in Black, White, Navy Blue and Light Gray, plus the shoot's black M02 wordmark shorts, M03 WO1 shorts and M04 compression shorts. The hanging-video rail still features M01. The user confirmed U01 is the WO1 chest-logo boxy tee and U02 is the large wordmark boxy tee.

## Gallery sources

All web assets are in `public/storefront/shoot/`, oriented and exported as WebP. Original shoot files remain untouched.

| Asset | Source | Treatment |
| --- | --- | --- |
| m01-black-front | DSF6723 edited full-body photo | Existing cleaned-background composite; original model preserved |
| m01-black-back | DSF6733 edited upper-body back | Original shoot photo |
| m01-black-detail | DSF6727 edited upper-body three-quarter | Original shoot photo |
| m01-navy-blue-front | DSF6818 edited upper-body three-quarter | Original shoot photo |
| m01-navy-blue-back | DSF6813 edited upper-body back | Original shoot photo |
| m01-white-front-colour-preview | DSF6723 white colour mockup | Existing masked recolour; visibly labelled Colour preview |
| m01-light-gray-front-colour-preview | DSF6723 light-gray colour mockup | Existing masked recolour; visibly labelled Colour preview |
| m01-{colour}-product-{front,back} | Existing Shopify image URLs in launch-styles.ts | Local optimised copies of the approved product views for all four colours |

White and Light Gray galleries have an on-model front colour preview plus supplier product front and back views. The recoloured sample retains the photographed white print; shoppers are directed to the product views for the actual print contrast and colour. Black and Navy Blue also have real on-model backs.

AI back-view drafts were inspected but excluded because their print detail did not match the approved product views. No generated on-model back image is served in the product gallery.

## Additional men's shoot coverage

The shoot and its review folder are now under `/Users/kepler/Desktop/wo1 photoshoot/`. Original files have not been edited or deleted. The additions below use the existing edited JPEGs with orientation, downscaling and WebP encoding only; further studio-background cleanup remains outstanding.

| Asset | Source | Catalogue use |
| --- | --- | --- |
| m03-black-front | DSF6725 | M03 black WO1 shorts, front |
| m03-black-back-outfit | DSF6732 | M03 black shorts, back in full outfit |
| m02-m04-black-layered-front | DSF6825 | M02 outer wordmark shorts and M04 fitted compression layer |
| m02-m04-black-layered-outfit | DSF6821 | Second view of the same layered outfit |
| m01-black-action | DSF6773 | Additional black athletic tee action photo |
| m01-navy-blue-full-body | DSF6806 | Additional navy athletic tee full outfit |

M02’s photographed wordmark and hem treatment match its existing approved product view. M03 is the separate WO1-logo athletic short in the brief. The layered M02/M04 photos were initially used in both galleries, but have now been removed because they obscured which garment was sold. M02 uses the clean product-only images, and M04 uses a standalone compression-short render. No standalone compression back view was identified in the reviewed shoot.

Gallery back views are explicitly identified, rather than treating the second photo as a back. Placeholder product images are omitted when real shoot photographs exist for that colour; other colours retain their existing status labels.

### Confirmed boxy tee sample mapping

The user confirmed on 29 November 2026: **WO1 = U01; wordmark = U02**. DSF6537 / DSF6603 now directly populate the U01 black product card and gallery; DSF6685 / DSF6691 populate U02 black. The separate lookbook above the cards was removed. Customer-facing names distinguish the logo treatments; supplier IDs, prices and colour variants remain separate as required by the brief. The edited JPEGs from the main shoot folder take priority over RAWs.

The blue-gray WO1 sample (DSF6668 / DSF6660) is not assigned to a supplier colour without confirmation.

## Women's catalogue model

The user selected the model in `womens/` inside the shoot folder. The source references are IMG_0010.JPG.jpeg (front), IMG_0009.JPG.jpeg (side), and IMG_0008.JPG.jpeg (back). Their paths and SHA-256 hashes are recorded locally in `output/catalogue-photo-audit/womens-model-references.json`.

These are model references in her existing clothes, not WO1 product photographs. The unmodified references are not served as product photos. Following the user's request for only a few modelled looks, generated front/back previews are served for W01 Royal Blue, W04 Black and W06 Black, plus the black WO1 boxy-tee preview in U01’s gallery. Other colours now use garment-only product renders. Generated views are labelled Outfit preview and disclose illustrative fit, colour and proposed logo placement.

Only eight selected WebP views are exported under `public/storefront/womens/`. The unselected colour renders remain outside public in `output/womens-catalogue/`, with prompts and provenance. Boxy references use the edited JPEGs in the main shoot folder, not `/raws`. The boxy sample-to-SKU mapping is now user-confirmed. Women's manufactured-sample photography and final logo placement remain outstanding.

## Hanger rotation videos

Reference: https://www.instagram.com/p/DeEPWhTiiY3/ — the caption describes Astra 6 coding and LTX-2.5 product rotation generation. LTX was not available in the connected Higgsfield catalogue. Four eight-second silent Seedance 2.5 clips were generated using each colour's approved front/back product images and DSF6488 as the wooden-hanger reference, at 128 credits each (512 total).

| Colour | Higgsfield job |
| --- | --- |
| Black | 41b7ddd9-ac11-4518-9dbe-295f48bc05ee |
| White | d811a29e-ffaa-4f21-bb41-9f98afebd93b |
| Navy Blue | 5bb51631-07e5-4da4-ab37-ab3b26934623 |
| Light Gray | f8edb7ec-44c5-4648-b6a1-893e2c0f0b4a |

The videos in `public/storefront/hanger-rotations/` are locally encoded at 450×600, 24 fps, all-intra H.264 for responsive forward/reverse seeking. Front, side and back posters are extracted from the same clips. Original renders are retained in `output/hanger-rotations/`. White/light-gray backgrounds were masked with Apple Vision and composited onto white; the fine metal hooks were restored from the source frames. Framing is normalised to align the hooks with the rail.

The interactive player seeks to inspected front (0 s), side (2 s), and back (4 s) frames. Hover, tap, arrow keys and front/back controls select the view. Off-screen videos do not animate. Reduced motion, pause and failed loading use still posters, while product links preserve the selected colour. The section is labelled Animated product preview: generated drape and rotation are illustrative, not a physical 3D scan. Product galleries keep the approved front/back views.

## Catalogue reconciliation — 29 November 2026

Re-read the original `Won_Of_One_Website_Merchandising_Brief_Kelvin_Retail_Prices.docx`. Its 15 unique listings remain the source of truth: five Men, eight Women, two Unisex. No extra products were inferred from generated images.

The two unisex products previously appeared in the same grid as department-specific products, making Women show ten undifferentiated styles. They now have their own Boxy tees category and section in Men and Women; the heading distinguishes the five/eight department styles from the two shared unisex styles. The same two product records are reused, not copied.

Similar-looking listings explicitly retained by the brief:
- W03 and W04: same cross-back tank blank, distinct WON OF ONE wordmark / WO1 logo treatments. Current blank placeholders are visually similar; that is an imagery limitation, not evidence of duplicate products.
- W07 and W08: flared and high-waisted leggings, separate supplier references and prices.
- U01 and U02: RT0070 and UT0001, separate blanks and retail prices. The user subsequently confirmed WO1 = U01 and wordmark = U02.

The ambiguous W01 “Black white” entry and optional men’s colours remain excluded, as the brief requires. No Shopify product records were merged, deleted or published.

## Placeholder removal and shorts correction

- All storefront colour variants now resolve to actual shoot/product photos or explicitly labelled digital product renders. The old captioned placeholders and text-only colour cards are excluded from every gallery.
- W03/W04 share one collection card with a persistent logo selector; each choice retains its own product route and SKU. W07 and W08 remain distinct flared and straight-leg garments.
- M02 uses its approved product-only front/back images. The edited and camera JPEG shorts review found no unlayered model shot of the wordmark style. M04 now uses a standalone compression-short render. Layered outfit shots no longer appear in either gallery.
- Product-only renders were created with the built-in image tool. All 37 women’s colour variants have a garment render; only the previously selected few have model previews. Men’s shorts logo placement and U02’s large wordmark were corrected against actual shoot photos. Prompts, references and image audit sheets are in `output/catalogue-final/`.
- `node scripts/check-catalogue-media.mjs` checks all 60 variants, every served local file, no old placeholders, no layered shorts, and the confirmed black boxy front/back mapping.
