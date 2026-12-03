import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const cache = new Map();
function load(file) {
  if (cache.has(file)) return cache.get(file);
  const exports = {};
  cache.set(file, exports);
  const js = ts.transpileModule(readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  new Function('exports', 'require', js)(exports, name => {
    const path = resolve(dirname(file), name);
    return name.endsWith('.json') ? JSON.parse(readFileSync(path, 'utf8')) : load(path + '.ts');
  });
  return exports;
}
const { catalogue } = load(resolve(root, 'src/components/storefront/catalog.ts'));
assert.equal(catalogue.length, 15, 'Keep the brief’s 15 underlying styles');
const variants = catalogue.flatMap(p => p.variants);
assert.equal(variants.length, 38);
assert.equal(new Set(variants.map(v => v.sku)).size, 38);
for (const variant of variants) {
  assert(variant.photos.length, `${variant.sku}: gallery missing`);
  for (const photo of variant.photos) {
    assert.notEqual(photo.status, 'placeholder', `${variant.sku}: placeholder in gallery`);
    assert(!/placeholder|colour-preview\.png/.test(photo.src), `${variant.sku}: old placeholder/card URL`);
    assert(!photo.src.includes('layered'), `${variant.sku}: confusing layered shorts photo`);
    if (photo.src.startsWith('/')) assert(existsSync(resolve(root, 'public' + photo.src)), `${variant.sku}: missing ${photo.src}`);
  }
}
for (const [sku, mark] of [['U01-BLACK', 'wo1'], ['U02-BLACK', 'wordmark']]) {
  const variant = variants.find(v => v.sku === sku);
  assert(variant.image.includes(`boxy-black-${mark}-front`), `${sku}: use confirmed shoot photo`);
  assert(variant.backImage.includes(`boxy-black-${mark}-back`), `${sku}: matching back`);
}
const shorts = variants.find(v => v.sku === 'M02-BLACK');
assert(shorts.image.includes('m02-black-front-retouched'), 'Wordmark shorts should show the edited shoot photo without the compression layer');
console.log('Passed: 15 styles, 38 unique colour variants; all gallery files present; no placeholders or layered shorts; confirmed boxy photos.');
