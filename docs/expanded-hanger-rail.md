# Expanded local hanger rail

The local homepage now features eight garments: M01 White, W05 Heather Gray, W03 Pink, M05 Beige, M01 Navy Blue, W06 Brown, W07 Black and U01 Charcoal. Exactly two performance tees are included. The six added pieces use Higgsfield Seedance 2.5 videos, alongside the two existing Higgsfield tee videos.

This change is for local review at `http://127.0.0.1:3101/#on-the-rail`. It has not been published to Shopify.

## Generation and processing

Six eight-second 1080p source clips cost 128 credits each (768 total). Product references are the existing garment renders, with the existing navy hanger poster supplied only as a hanger/style reference. Prompts, source URLs, job IDs and results are recorded in `output/hanger-rotations/expanded-rail-jobs.json` and `expanded-rail-status.json`. Original generated MP4s are retained there.

Only inspected front-to-side intervals are served for the added products. Generated backs introduced unverified details such as pockets and jacket construction, so those frames are excluded from the exported files and the added pieces do not offer Show back. Existing performance tees retain their verified front/back controls.

Local Apple Vision foreground masks remove the generated studio backgrounds. Fine hooks are restored from source pixels, and the framing is aligned before export. `prepare-expanded-rail.cjs` records offsets, selected timestamps, hook restoration and export settings. New clips are 450×600, 24 fps, silent, all-intra H.264 with WebP poster fallbacks.

## Verification

- TypeScript check passed; all eight registered clips decode and all poster files exist.
- Local browser loads all eight clips without media errors.
- Product selection, keyboard End, selected product links and colour indices verified.
- Pause displays still posters for all eight items; resume restores animation.
- Front and side frames inspected for all six additions. No new unverified back views are exposed.
- Hover-triggered selection was briefly removed because scrolling moved another item under the pointer and changed the selection unexpectedly. It is back, but a hanger is only selected when the mouse itself moves, so scrolling under a still pointer leaves the selection alone.

## Final hanger treatment

The rejected drawn-hook overlay has been removed. The rail uses the natural metal hooks and wooden hangers from the Higgsfield clips. `normalize-rail-hangers.cjs` shortens only the upper metal-hook band to a common 40px in the 450px-wide video; garment frames below the cut remain intact. Normalised clips and matching posters are exported under `public/storefront/hanger-rotations/rail/`. No new generations or credits were used for this pass.

Hook tops sit on the bar at a common image coordinate. Garments are larger and closer together, the bar is thinner, and performance tees use an oblique resting view at 0.9s instead of their edge-on 2s frame. The tank scale is 82% to keep its exposed wooden hanger proportionate. The player renders each complete clip with no separate hook overlay or collar-cutting mask.

Checked desktop and 390px mobile layouts, front/side selection, white tee back, and paused poster fallback. All eight normalised clips load without media errors. TypeScript and full clip decoding pass. This correction remains local only.
