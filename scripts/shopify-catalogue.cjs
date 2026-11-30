const { readFileSync } = require('node:fs');
const { resolve, dirname } = require('node:path');
const ts = require('typescript');
const root = resolve(__dirname, '..');
const cache = new Map();
function load(file) {
  if (cache.has(file)) return cache.get(file);
  const exports = {};
  cache.set(file, exports);
  const js = ts.transpileModule(readFileSync(file, 'utf8'), {compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true,target:ts.ScriptTarget.ES2022}}).outputText;
  new Function('exports','require',js)(exports,name=>{const path=resolve(dirname(file),name);return name.endsWith('.json')?JSON.parse(readFileSync(path,'utf8')):load(path+'.ts')});
  return exports;
}
module.exports={root,load,catalogue:load(resolve(root,'src/components/storefront/catalog.ts')).catalogue};
