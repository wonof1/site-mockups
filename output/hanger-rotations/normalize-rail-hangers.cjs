const fs = require('node:fs');
const { execFileSync } = require('node:child_process');
const sharp = require('sharp');

// The natural metal hooks are retained. Only their empty vertical span is
// shortened; wooden hangers, garment pixels and motion below the cut stay intact.
const clips = [
  ['m01-white', 45, 105, 2.2, 4],
  ['w05-heather-gray', 13, 55, 1.55, null],
  ['w03-pink', 13, 110, 2.04, null],
  ['m05-beige', 13, 52, 2.42, null],
  ['m01-navy-blue', 47, 103, 2.22, 4],
  ['w06-brown', 13, 74, 2.54, null],
  ['w07-black', 13, 64, 2.9, null],
  ['u01-charcoal', 13, 68, 2.42, null],
];

(async () => {
  const root = 'public/storefront/hanger-rotations';
  fs.mkdirSync(`${root}/rail`, { recursive: true });
  for (const [sku, top, join, side, back] of clips) {
    const output = `${root}/rail/${sku}`;
    const filter = `[0:v]split=2[hook][garment];[hook]crop=450:${join - top}:0:${top},scale=450:40[shortHook];[garment]crop=450:${600 - join}:0:${join}[body];[shortHook][body]vstack=inputs=2,pad=450:600:0:10:white,setsar=1[out]`;
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `${root}/${sku}.mp4`, '-filter_complex', filter, '-map', '[out]', '-an', '-c:v', 'libx264', '-crf', '18', '-g', '1', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${output}.mp4`]);
    for (const [view, time] of [['front', 0], ['side', side], ...(back == null ? [] : [['back', back]])]) {
      const frame = execFileSync('ffmpeg', ['-v', 'error', '-ss', String(time), '-i', `${output}.mp4`, '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-']);
      await sharp(frame).webp({ quality: 92 }).toFile(`${output}-${view}.webp`);
    }
    console.log(`Normalised ${sku}`);
  }
})();
