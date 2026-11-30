import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/components/storefront/size-guides.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
const { sizeGuides, matchSize, toCm, fromCm } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`);
assert.equal(Object.keys(sizeGuides).length, 15);
let rows = 0;
for (const [style, guide] of Object.entries(sizeGuides)) {
  for (const values of Object.values(guide.measurements)) {
    assert.equal(values.length, guide.sizes.length, `${style}: complete columns`);
    assert(values.every(value => Number.isFinite(value) && value > 0));
  }
  guide.sizes.forEach((size, index) => {
    const input = Object.fromEntries(guide.compare.map(key => [key, guide.measurements[key][index]]));
    assert.equal(matchSize(guide, input, 'same').size, size, `${style}: exact ${size}`);
    const inches = Object.fromEntries(Object.entries(input).map(([key, value]) => [key, toCm(fromCm(value, 'in'), 'in')]));
    assert.equal(matchSize(guide, inches, 'same').size, size, `${style}: imperial ${size}`);
    assert.equal(matchSize(guide, input, 'closer')?.size ?? null, guide.sizes[index - 1] ?? null);
    assert.equal(matchSize(guide, input, 'roomier')?.size ?? null, guide.sizes[index + 1] ?? null);
    rows++;
  });
}
const tee = sizeGuides.m01;
assert.equal(matchSize(tee, {}, 'same'), null);
assert.equal(matchSize(tee, { Chest: NaN, Length: 70 }, 'same'), null);
assert.equal(matchSize(tee, { Chest: 100, Length: 70 }, 'same'), null);
assert.equal(matchSize(tee, { Chest: 49.5, Length: 78 }, 'same'), null, 'Conflicting dimensions must not produce an unsupported match');
assert.equal(matchSize(tee, { Chest: 52.5, Length: 69 }, 'same').between, true);
assert.deepEqual(sizeGuides.w03.sizes, ['4', '6', '8', '10', '12']);
assert.strictEqual(sizeGuides.w03, sizeGuides.w04);
assert.notDeepEqual(sizeGuides.u01.measurements.Shoulder, sizeGuides.u02.measurements.Shoulder);
console.log(`Passed: ${rows} supplier rows across 15 styles, unit conversion, fit shifts, bounds, ties, and invalid inputs.`);
