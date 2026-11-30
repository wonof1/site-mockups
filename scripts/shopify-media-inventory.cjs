const {readFileSync,writeFileSync,statSync}=require('node:fs');
const {resolve}=require('node:path');
const {root,load,catalogue}=require('./shopify-catalogue.cjs');
const paths=new Set();
function visit(value){if(typeof value==='string'&&value.startsWith('/storefront/'))paths.add(value);else if(value&&typeof value==='object')Object.values(value).forEach(visit)}
visit(catalogue);
for(const name of ['assets.json','instagram.json'])visit(JSON.parse(readFileSync(resolve(root,'src/components/storefront',name),'utf8')));
visit(load(resolve(root,'src/components/storefront/hanger-clips.ts')).hangerClips);
for(const name of ['HeroIntro.tsx','Arrival.tsx'])for(const match of readFileSync(resolve(root,'src/components/storefront',name),'utf8').matchAll(/["'](\/storefront\/[^"']+)["']/g))paths.add(match[1]);
const result=[...paths].sort().map(path=>({path,filename:'wo1-store-'+path.slice('/storefront/'.length).replaceAll('/','-'),bytes:statSync(resolve(root,'public'+path)).size}));
writeFileSync(resolve(root,'shopify/media-inventory.json'),JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({files:result.length,bytes:result.reduce((s,p)=>s+p.bytes,0)}));
