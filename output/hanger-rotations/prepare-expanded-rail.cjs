const fs = require('node:fs');
const { execFileSync } = require('node:child_process');
const sharp = require('sharp');

// Inspected front-to-side intervals; unverified generated backs are excluded.
const clips = [
  ['w05-heather-gray', 0, 1.0],
  ['w03-pink', 27, 1.2],
  ['m05-beige', 28, 1.5],
  ['w06-brown', 11, 1.6],
  ['w07-black', 9, 1.8],
  ['u01-charcoal', 43, 1.5],
];

(async () => {
  for (const [sku, offset, side] of clips) {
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
    for (const [view, time] of [['front', 0], ['side', side]]) {
      const frame = execFileSync('ffmpeg', ['-v', 'error', '-ss', String(time), '-i', `${destination}.mp4`, '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-']);
      await sharp(frame).webp({ quality: 90 }).toFile(`${destination}-${view}.webp`);
    }
    console.log(`Prepared ${sku}: front 0s, side ${side}s`);
  }
})();
