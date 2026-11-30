# Studio backdrop cleanup

Five existing catalogue images were edited using the built-in image generation tool to remove taped backdrop edges. The four images with floors now have a light neutral floor and a visible wall-floor boundary. The close-cropped boxy tee back image only needed the right backdrop border removed. Prompts explicitly locked the model, garments, props and studio equipment and requested the original lighting; generated edits are visually checked, not guaranteed pixel-identical outside the requested area.

- Final WebP assets: `public/storefront/shoot/` (same five filenames listed in `studio-backdrop-cleanup.json`).
- PNG deliverables: `output/studio-backdrops/`.
- Original WebP backups: `output/studio-backdrops/originals/`; originals also remain in Git history and Shopify Files.
- Full prompt set and input/output provenance: `studio-backdrop-cleanup.json`.
- Shopify uploaded image URLs: `studio-backdrop-uploads.json`.

Published to the existing Horizon theme on 2026-11-29 (America/Vancouver), theme commit `28a2f0395eb37137c748589dd57f82bd88b70ee2`. Only the five image URL references were replaced in the live bundle and eight rendered snippets; no layout, inventory or checkout behavior was changed. Local generated theme assets also record the new intrinsic dimensions (all five maintain the original 3:4 aspect ratio).

Validation: catalogue image audit passed (15 styles, 60 colour variants); Shopify build passed; JavaScript syntax and Git whitespace checks passed. Liquid validation passed using the cached schema with existing preload/root-link warnings. Desktop/mobile product screenshots were checked; the edited action image loaded in the desktop gallery thumbnail. Shopify confirmed successful publishing with no pending edits.
