# Leggings on-model and shaped product shots (2026-12-02)

Generated with Codex's built-in image generation (`run.sh` for on-model, `run-product.sh` for the invisible-mannequin product shots; `jobs.txt` holds the per-colour arguments).

- Model identity references: `output/catalogue-photo-audit/IMG_0010` (front) and `IMG_0008` (back), with `public/storefront/womens/w06-black-front.webp` as the studio/framing reference.
- Garment references: the Tapstitch design mockups (Flared design 1571185730951294976, High-Waisted design 1570996409526890496). Plain front; WO1 logo centred on the back waistband in white ink on every colour.
- The first on-model batch printed the logo in dark ink on khaki, light purple, pink (both styles) and gray apricot. `fixlogo2.py` recoloured only those logo pixels to white; the untouched generations are not kept here.
- `split.py` cuts each diptych into `public/storefront/womens/<style>-<colour>-{front,back}.webp` (724x1086) and `public/storefront/products/<style>-<colour>-{front,back}.webp` (1254 square, white background for the multiply blend).

These are AI styling previews, not photos of manufactured samples.
