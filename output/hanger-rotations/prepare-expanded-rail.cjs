const fs = require('node:fs');
const { execFileSync } = require('node:child_process');
const sharp = require('sharp');

// Inspected front-to-side intervals; unverified generated backs are excluded.
// [sku, vertical offset, edge-on time, resting rail pose]. Each clip ends at
// its edge-on frame, before any of the generated back is visible.
const clips = [
  ['w05-heather-gray', 0, 1.625, 1.55],
  ['w03-pink', 27, 2.125, 2.04],
  ['m05-beige', 28, 2.5, 2.42],
  ['w06-brown', 11, 2.625, 2.54],
  ['w07-black', 9, 3.0, 2.9],
  ['u01-charcoal', 43, 2.5, 2.42],
];

(async () => {
  for (const [sku, offset, side, rest] of clips) {
    const root = `output/hanger-rotations/${sku}`;
    fs.mkdirSync(`${root}/aligned`, { recursive: true });
    for (const file of fs.readdirSync(`${root}/frames`).filter(f => f.endsWith('.png'))) {
      const { data: source, info } = await sharp(`${root}/frames/${file}`).removeAlpha().raw().toBuffer({ resolveWithObject: true });
      const clean = await sharp(`${root}/clean/${file}`).removeAlpha().raw().toBuffer();
      // Vision sometimes removes the fine hook. Restore only source foreground
      // in its small bounding region, never the source studio background.
      for (let y = 0; y < 110; y++) for (let x = 170; x < 280; x++) {
        const p = (y * info.width + x) * 3;
        const alpha = Math.max(0, Math.min(1, (225 - Math.min(source[p], source[p + 1], source[p + 2])) / 30));
        for (let c = 0; c < 3; c++) clean[p + c] = Math.round(source[p + c] * alpha + clean[p + c] * (1 - alpha));
      }
      await sharp(clean, { raw: info }).extract({ left: 0, top: offset, width: 450, height: 600 - offset })
        .extend({ bottom: offset, background: '#fff' }).png().toFile(`${root}/aligned/${file}`);
    }
    const destination = `public/storefront/hanger-rotations/${sku}`;
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', '24', '-i', `${root}/aligned/%04d.png`,
      '-t', String(side + .08), '-an', '-c:v', 'libx264', '-crf', '20', '-g', '1', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${destination}.mp4`]);
    for (const [view, time] of [['front', 0], ['side', rest]]) {
      const frame = execFileSync('ffmpeg', ['-v', 'error', '-ss', String(time), '-i', `${destination}.mp4`, '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-']);
      await sharp(frame).webp({ quality: 90 }).toFile(`${destination}-${view}.webp`);
    }
    console.log(`Prepared ${sku}: front 0s, rail pose ${rest}s, edge-on ${side}s`);
  }
})();
