// Swap the warm beige backdrop in Yasmine's photos for the cool grey of Gabe's studio shots.
// Usage: node regrey.mjs <originals-dir> <masks-dir> <out-dir> <name>...
// Background pixels keep their brightness (so floor shadows survive) but take on the grey's tint.
import sharp from "../../node_modules/sharp/dist/index.cjs";
const [src, masks, out, ...names] = process.argv.slice(2);
const target = [233, 232, 236];
const luma = (r, g, b) => .2126 * r + .7152 * g + .0722 * b;
for (const name of names) {
  const image = sharp(`${src}/${name}.webp`);
  const { data, info } = await image.removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const mask = await sharp(`${masks}/${name}.png`).resize(info.width, info.height, { fit: "fill" }).greyscale().blur(1.2).raw().toBuffer();
  const back = [];
  for (let i = 0; i < mask.length; i++) if (mask[i] < 8) back.push(luma(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]));
  back.sort((a, b) => a - b);
  const median = back[back.length >> 1], scale = luma(...target) / median;
  const result = Buffer.alloc(data.length);
  for (let i = 0; i < mask.length; i++) {
    const a = mask[i] / 255, y = luma(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]) * scale;
    for (let c = 0; c < 3; c++) {
      const grey = Math.min(255, target[c] * y / luma(...target));
      result[i * 3 + c] = Math.round(a * data[i * 3 + c] + (1 - a) * grey);
    }
  }
  await sharp(result, { raw: { width: info.width, height: info.height, channels: 3 } }).webp({ quality: 88 }).toFile(`${out}/${name}.webp`);
  console.log(name, info.width, info.height, "median", median.toFixed(1));
}
