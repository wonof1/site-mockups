# Collection 001 sizing sources

Retrieved on 29 November 2026 from the Size Guide → Centimeters panel on the exact Tapstitch references linked in `Won_Of_One_Website_Merchandising_Brief_Kelvin_Retail_Prices.docx`. The brief identifies the blanks; it does not contain measurement tables itself.

| Style | Source |
| --- | --- |
| M01 | https://www.tapstitch.com/custom/1558069273950404608 |
| M02 | https://www.tapstitch.com/custom/1504156016789622784 |
| M03 | https://www.tapstitch.com/custom/1501596910438473728 |
| M04 | https://www.tapstitch.com/custom/1486718768146178048 |
| M05 | https://www.tapstitch.com/custom/rw0063-quarter-zip-drop-shoulder-sweatshirt?bsId=1516856239341150208 |
| W01 | https://www.tapstitch.com/custom/1507448671137075200 |
| W02 | https://www.tapstitch.com/custom/1514336238457520128 |
| W03 / W04 | https://www.tapstitch.com/custom/1550069399044653056 |
| W05 | https://www.tapstitch.com/custom/1558114645942976512 |
| W06 | https://www.tapstitch.com/custom/1557809646989983744 |
| W07 | https://www.tapstitch.com/custom/1544063549687676928 |
| W08 | https://www.tapstitch.com/custom/1544404697425805312 |
| U01 | https://www.tapstitch.com/custom/rt0070-essential-sorona-boxy-t-shirt?bsId=1562775075244171264 |
| U02 | https://www.tapstitch.com/custom/ut0001-unisex-sorona-boxy-t-shirt |

Measurements live in `src/components/storefront/size-guides.ts`, in centimetres. Chest, bust, underbust, waist and hip are flat widths, not circumferences. Bottoms use full outer length, not inseam. The supplier states a manufacturing variation of 1–3 cm. W03 and W04 share one blank. Numeric tank sizes (4, 6, 8, 10, 12) remain literal supplier labels, without inferring a national sizing system.

The finder compares a similar garment's measurements. It does not predict body dimensions from height or weight. The closest size minimizes squared measurement differences normalized by the average size increment for each dimension. Inputs outside the chart plus its stated 3 cm tolerance, or without a candidate within 3 cm in every compared dimension, receive no match. Closer/roomier explicitly moves one labelled size down/up from that baseline, without silently clamping at either end. Exact ties prompt comparison of the adjacent row.

This is a measurement comparison, not a validated body-fit model. Stretch garments must be compared with a similar cut and stretch. The drawer shows the garment-to-chart differences and the manufacturing tolerance. The supplier's tolerance is used as a conservative comparison cutoff, not as a claimed fit-accuracy bound.

Remembering measurements is optional, local to the browser, and scoped to the style. Unchecking deletes that style's saved values. No measurements are transmitted. Chart sizes are independent of stock: applying a match requires a matching size in the existing Shopify buy options for the selected colour. The fit finder cannot enable checkout or publish products.
