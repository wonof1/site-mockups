const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const root = path.resolve(__dirname, '../..');
const jobs = JSON.parse(fs.readFileSync(path.join(__dirname, 'prompts.json'), 'utf8'));
(async () => {
  const manifest = {};
  for (const job of jobs) {
    // Real black sample photographs are preferable to generated alternatives.
    if (['M03-BLACK', 'U01-BLACK', 'U02-BLACK'].includes(job.sku)) continue;
    const slug = job.sku.toLowerCase();
    const corrected = path.join(__dirname, `${slug}-corrected.png`);
    const source = fs.existsSync(corrected) ? corrected : path.join(__dirname, `${slug}.png`);
    if (!fs.existsSync(source)) continue;
    const target = `/storefront/products/${slug}.webp`;
    await sharp(source).resize({ width: 1400, height: 1400, fit: 'inside', withoutEnlargement: true }).webp({ quality: 90 }).toFile(path.join(root, 'public', target));
    manifest[job.sku] = target;
  }
  fs.writeFileSync(path.join(root, 'src/components/storefront/product-media.json'), JSON.stringify(manifest, null, 2) + '\n');
  console.log(`Exported ${Object.keys(manifest).length} product images`);
})();
